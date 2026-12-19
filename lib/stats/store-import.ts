/**
 * Nightly import of store numbers into store_daily / store_reviews
 * (migration 0022) for /admin/stats. Each feed runs independently and writes
 * its outcome to store_import_status, so the dashboard shows exactly which
 * feeds are connected and why one is not.
 *
 *   iOS  ratings      public iTunes lookup per storefront     (no credentials)
 *   iOS  reviews      ASC API customerReviews                 ASC_ISSUER_ID, ASC_KEY_ID, ASC_PRIVATE_KEY
 *   iOS  downloads    ASC API salesReports (daily SUMMARY)    + ASC_VENDOR_NUMBER
 *   iOS  sources      ASC Analytics Reports (App Downloads)   ASC key with Admin role
 *   Android listing   public Play listing (total, avg, 1–5★)   (no credentials)
 *   Android reviews   Play Developer API reviews.list          PLAY_SERVICE_ACCOUNT_JSON
 *   Android installs, ratings, reviews history, acquisition
 *                     Play bulk reports in Cloud Storage       + PLAY_REPORTS_BUCKET
 *   Web search        Search Console (performance + index)    PLAY_SERVICE_ACCOUNT_JSON, granted
 *                                                              Restricted access to the property
 *
 * Runs daily at 04:30 UTC under a Postgres advisory lock so only one replica
 * imports; POST /api/admin/usage-stats {action:"import"} runs it on demand.
 */
import crypto from 'node:crypto'
import zlib from 'node:zlib'
import { pool } from '@/lib/db/client'
import { PRODUCTION_URL } from '@/lib/site'
import { trackedPageUrls } from '@/lib/stats/search-console'
import { SEARCH_TYPES, rebuildWorklist } from '@/lib/stats/search-terms'

const IOS_APP_ID = process.env.APP_STORE_APPLE_ID || '6745130824'
const ANDROID_PACKAGE = 'com.bonifatus.app'
const ASC_API = 'https://api.appstoreconnect.apple.com/v1'
const LOCK_ID = 7_300_311 // pg advisory lock key for the importer

// Every App Store storefront (ISO 3166-1 alpha-2). The iTunes lookup API is
// per-storefront, so the worldwide rating total is the sum over all of them.
export const STOREFRONTS = (
  'ae ag ai al am ao ar at au az bb be bf bg bh bj bm bn bo br bs bt bw by bz ca cg ch ci cl cm cn co cr cv cy cz ' +
  'de dk dm do dz ec ee eg es fi fj fm fr ga gb gd ge gh gm gr gt gw gy hk hn hr hu id ie il in iq is it jm jo jp ' +
  'ke kg kh kn kr kw ky kz la lb lc lk lr lt lu lv ly ma md me mg mk ml mm mn mo mr ms mt mu mv mw mx my mz na ne ' +
  'ng ni nl no np nr nz om pa pe pg ph pk pl pt pw py qa ro rs ru rw sa sb sc se sg si sk sl sn sr st sv sz tc td ' +
  'th tj tm tn to tr tt tw tz ua ug us uy uz vc ve vg vn vu ws xk ye za zm zw'
).split(' ')

// ── helpers ───────────────────────────────────────────────────────────────────
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const isoDay = (d: Date) => d.toISOString().slice(0, 10)
const daysAgo = (n: number) => isoDay(new Date(Date.now() - n * 86_400_000))

async function setStatus(source: string, ok: boolean, detail: string) {
  await pool.query(
    `INSERT INTO store_import_status (source, ran_at, ok, detail) VALUES ($1, NOW(), $2, $3)
     ON CONFLICT (source) DO UPDATE SET ran_at = NOW(), ok = EXCLUDED.ok, detail = EXCLUDED.detail`,
    [source, ok, String(detail || '').slice(0, 500)]
  )
}

async function putMetric(day: string, platform: string, metric: string, value: number | string) {
  if (!Number.isFinite(Number(value))) return
  await pool.query(
    `INSERT INTO store_daily (day, platform, metric, value) VALUES ($1, $2, $3, $4)
     ON CONFLICT (day, platform, metric) DO UPDATE SET value = EXCLUDED.value`,
    [day, platform, metric.slice(0, 80), Number(value)]
  )
}

interface Review {
  platform: 'ios' | 'android'
  id: string
  createdAt: Date | string
  rating: number
  territory?: string | null
  lang?: string | null
  title?: string | null
  body?: string | null
  version?: string | null
  replied?: boolean
}

async function upsertReview(r: Review) {
  await pool.query(
    `INSERT INTO store_reviews (platform, review_id, created_at, rating, territory, lang, title, body, app_version, replied)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
     ON CONFLICT (platform, review_id) DO UPDATE SET
       rating = EXCLUDED.rating, title = EXCLUDED.title, body = EXCLUDED.body,
       app_version = COALESCE(EXCLUDED.app_version, store_reviews.app_version),
       replied = COALESCE(EXCLUDED.replied, store_reviews.replied)`,
    [
      r.platform,
      String(r.id).slice(0, 200),
      r.createdAt,
      r.rating,
      r.territory || null,
      r.lang || null,
      r.title ? String(r.title).slice(0, 300) : null,
      r.body ? String(r.body).slice(0, 4000) : null,
      r.version || null,
      typeof r.replied === 'boolean' ? r.replied : null,
    ]
  )
}

async function getConfig(k: string, fallback: string) {
  const { rows } = await pool.query('SELECT value FROM stats_config WHERE key = $1', [k])
  return rows[0]?.value ?? fallback
}
async function setConfig(k: string, v: string) {
  await pool.query(
    `INSERT INTO stats_config (key, value) VALUES ($1, $2)
     ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
    [k, v]
  )
}

// Minimal RFC 4180 parser (quoted fields, embedded commas/newlines) → array of objects.
export function parseCsv(text: string, delimiter = ','): Record<string, string>[] {
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"'
          i++
        } else quoted = false
      } else field += c
    } else if (c === '"') quoted = true
    else if (c === delimiter) {
      row.push(field)
      field = ''
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++
      row.push(field)
      field = ''
      if (row.length > 1 || row[0] !== '') rows.push(row)
      row = []
    } else field += c
  }
  if (field !== '' || row.length) {
    row.push(field)
    rows.push(row)
  }
  if (!rows.length) return []
  const head = rows[0].map((h) => h.replace(/^﻿/, '').trim())
  return rows.slice(1).map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] ?? '').trim()])))
}

// Play bulk reports are UTF-16LE with BOM; ASC reports are gzip UTF-8 TSV.
export function decodeText(input: Buffer): string {
  let buf = input
  if (buf[0] === 0x1f && buf[1] === 0x8b) buf = zlib.gunzipSync(buf)
  if (buf[0] === 0xff && buf[1] === 0xfe) return buf.subarray(2).toString('utf16le')
  if (buf[0] === 0xfe && buf[1] === 0xff)
    return Buffer.from(buf.subarray(2)).swap16().toString('utf16le')
  return buf.toString('utf8')
}

async function fetchJson(url: string, opts: RequestInit = {}) {
  const res = await fetch(url, { ...opts, signal: AbortSignal.timeout(30_000) })
  const text = await res.text()
  let body: Record<string, unknown> | null = null
  try {
    body = text ? JSON.parse(text) : null
  } catch {
    /* non-JSON */
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return { status: res.status, body: body as any, text }
}

/** Compact JWS (RS256 / ES256) with node:crypto — no JWT dependency needed. */
function signJwt(
  header: Record<string, unknown>,
  payload: Record<string, unknown>,
  pem: string
): string {
  const b64 = (o: unknown) => Buffer.from(JSON.stringify(o)).toString('base64url')
  const input = `${b64(header)}.${b64(payload)}`
  const sig =
    header.alg === 'ES256'
      ? crypto.sign('sha256', Buffer.from(input), { key: pem, dsaEncoding: 'ieee-p1363' })
      : crypto.sign('sha256', Buffer.from(input), pem)
  return `${input}.${sig.toString('base64url')}`
}

// ── App Store Connect ─────────────────────────────────────────────────────────
const ascConfigured = () =>
  !!(process.env.ASC_ISSUER_ID && process.env.ASC_KEY_ID && process.env.ASC_PRIVATE_KEY)

// Accepts PEM with real or escaped newlines, or the bare base64 body.
function ascPem(): string {
  const raw = (process.env.ASC_PRIVATE_KEY || '').replace(/\\n/g, '\n').trim().replace(/^"|"$/g, '')
  const body = raw.replace(/-----(BEGIN|END)[A-Z ]*-----/g, '').replace(/\s+/g, '')
  return `-----BEGIN PRIVATE KEY-----\n${body.match(/.{1,64}/g)!.join('\n')}\n-----END PRIVATE KEY-----\n`
}

function ascToken(): string {
  const now = Math.floor(Date.now() / 1000)
  return signJwt(
    { alg: 'ES256', kid: process.env.ASC_KEY_ID, typ: 'JWT' },
    { iss: process.env.ASC_ISSUER_ID, iat: now, exp: now + 900, aud: 'appstoreconnect-v1' },
    ascPem()
  )
}

async function asc(pathOrUrl: string, opts: RequestInit = {}) {
  const url = pathOrUrl.startsWith('http') ? pathOrUrl : ASC_API + pathOrUrl
  return fetchJson(url, {
    ...opts,
    headers: {
      Authorization: `Bearer ${ascToken()}`,
      'Content-Type': 'application/json',
      ...((opts.headers as Record<string, string>) || {}),
    },
  })
}

async function ascRaw(path: string) {
  const res = await fetch(ASC_API + path, {
    headers: { Authorization: `Bearer ${ascToken()}`, Accept: 'application/a-gzip' },
    signal: AbortSignal.timeout(60_000),
  })
  return { status: res.status, buf: Buffer.from(await res.arrayBuffer()) }
}

const ascErr = (r: {
  status: number
  body: { errors?: { detail?: string }[] } | null
  text: string
}) => `HTTP ${r.status}: ${(r.body?.errors?.[0]?.detail || r.text || '').slice(0, 200)}`

// Public worldwide rating count + weighted average (stars-only ratings included —
// the ASC API only exposes written reviews). No credentials needed.
async function importIosRatings() {
  let count = 0
  let weighted = 0
  let failures = 0
  const day = daysAgo(0)
  for (const cc of STOREFRONTS) {
    try {
      const r = await fetchJson(`https://itunes.apple.com/lookup?id=${IOS_APP_ID}&country=${cc}`)
      const app = r.body?.results?.[0]
      const n = Number(app?.userRatingCount || 0)
      if (n > 0) {
        count += n
        weighted += n * Number(app.averageUserRating || 0)
        await putMetric(day, 'ios', `ratings_cc:${cc.toUpperCase()}`, n)
      }
    } catch {
      failures++
    }
    await sleep(3200) // the iTunes lookup API allows ~20 calls/min
  }
  if (failures > STOREFRONTS.length / 2)
    throw new Error(`${failures}/${STOREFRONTS.length} storefront lookups failed`)
  await putMetric(day, 'ios', 'rating_count_total', count)
  if (count) await putMetric(day, 'ios', 'rating_avg_total', (weighted / count).toFixed(3))
  return `${count} ratings across ${STOREFRONTS.length} storefronts${failures ? `, ${failures} lookups failed` : ''}`
}

async function importAscReviews() {
  let url: string | null =
    `/apps/${IOS_APP_ID}/customerReviews?limit=200&sort=-createdDate&include=response`
  let n = 0
  while (url) {
    const r = await asc(url)
    if (r.status !== 200) throw new Error(ascErr(r))
    for (const rev of r.body.data) {
      const a = rev.attributes
      await upsertReview({
        platform: 'ios',
        id: rev.id,
        createdAt: a.createdDate,
        rating: a.rating,
        territory: a.territory,
        title: a.title,
        body: a.body,
        replied: !!rev.relationships?.response?.data,
      })
      n++
    }
    url = r.body.links?.next || null
  }
  // The demo account App Review signs in with: its activity is review, not usage
  // (lib/stats/classify.ts). Only the account name is read, never the password.
  const versions = await asc(`/apps/${IOS_APP_ID}/appStoreVersions?limit=5`)
  const demo = new Set<string>()
  if (versions.status === 200) {
    for (const v of versions.body.data) {
      const d = await asc(
        `/appStoreVersions/${v.id}/appStoreReviewDetail?fields[appStoreReviewDetails]=demoAccountName`
      )
      const name = d.body?.data?.attributes?.demoAccountName
      if (d.status === 200 && typeof name === 'string' && name.includes('@'))
        demo.add(name.trim().toLowerCase())
    }
    await setConfig('review_accounts', JSON.stringify([...demo]))
  }
  return `${n} written reviews${demo.size ? ` · App Review account noted` : ''}`
}

// Product Type Identifiers (Apple "Sales and Trends" guide): first-time
// downloads, re-downloads and updates of a free iOS/universal app.
const PTI_DOWNLOAD = new Set(['1', '1F', '1T', 'F1', '1E', '1EP', '1EU'])
const PTI_REDOWNLOAD = new Set(['3', '3F', '3T', 'F3'])
const PTI_UPDATE = new Set(['7', '7F', '7T', 'F7'])

async function importAscSales() {
  const vendor = process.env.ASC_VENDOR_NUMBER
  if (!vendor) throw new Error('ASC_VENDOR_NUMBER not set')
  // Reports for day D are published on D+1; fill every missing day of the last 35.
  const { rows } = await pool.query(
    `SELECT day::text FROM store_daily WHERE platform = 'ios' AND metric = 'downloads' AND day >= $1`,
    [daysAgo(35)]
  )
  const have = new Set(rows.map((r) => r.day))
  let imported = 0
  for (let i = 35; i >= 1; i--) {
    const day = daysAgo(i)
    if (have.has(day) && i > 3) continue // re-pull the last 3 days: Apple restates late units
    const params = new URLSearchParams({
      'filter[frequency]': 'DAILY',
      'filter[reportType]': 'SALES',
      'filter[reportSubType]': 'SUMMARY',
      'filter[vendorNumber]': vendor,
      'filter[reportDate]': day,
      'filter[version]': '1_1',
    })
    const r = await ascRaw(`/salesReports?${params}`)
    if (r.status === 404) {
      // "There were no sales for the date specified" — a real zero, unless the
      // report simply isn't published yet (yesterday before ~noon PT).
      if (i > 1) await putMetric(day, 'ios', 'downloads', 0)
      continue
    }
    if (r.status !== 200)
      throw new Error(`salesReports ${day}: HTTP ${r.status} ${decodeText(r.buf).slice(0, 200)}`)
    const sums = { downloads: 0, redownloads: 0, updates: 0 }
    const byCc: Record<string, number> = {}
    for (const row of parseCsv(decodeText(r.buf), '\t')) {
      if (row['Apple Identifier'] !== IOS_APP_ID) continue
      const units = Number(row.Units) || 0
      const pti = row['Product Type Identifier']
      if (PTI_DOWNLOAD.has(pti)) {
        sums.downloads += units
        const cc = row['Country Code']
        if (cc) byCc[cc] = (byCc[cc] || 0) + units
      } else if (PTI_REDOWNLOAD.has(pti)) sums.redownloads += units
      else if (PTI_UPDATE.has(pti)) sums.updates += units
    }
    for (const [m, v] of Object.entries(sums)) await putMetric(day, 'ios', m, v)
    for (const [cc, v] of Object.entries(byCc)) await putMetric(day, 'ios', `dl_cc:${cc}`, v)
    imported++
  }
  return `${imported} daily reports`
}

// ASC Analytics Reports: one ONGOING request per app delivers daily
// "App Downloads" reports with Source Type and Campaign.
async function importAscAnalytics() {
  let r = await asc(`/apps/${IOS_APP_ID}/analyticsReportRequests?filter[accessType]=ONGOING`)
  if (r.status !== 200) throw new Error(ascErr(r))
  const reqId = r.body.data[0]?.id
  if (!reqId) {
    r = await asc('/analyticsReportRequests', {
      method: 'POST',
      body: JSON.stringify({
        data: {
          type: 'analyticsReportRequests',
          attributes: { accessType: 'ONGOING' },
          relationships: { app: { data: { type: 'apps', id: IOS_APP_ID } } },
        },
      }),
    })
    if (r.status !== 201) throw new Error(`create report request: ${ascErr(r)}`)
    return 'ONGOING report request created — Apple delivers the first reports within ~48h'
  }
  r = await asc(`/analyticsReportRequests/${reqId}/reports?filter[category]=COMMERCE&limit=200`)
  if (r.status !== 200) throw new Error(ascErr(r))
  const report = r.body.data.find(
    (x: { attributes: { name: string } }) =>
      /download/i.test(x.attributes.name) && /standard/i.test(x.attributes.name)
  )
  if (!report)
    return `no downloads report yet (have: ${r.body.data.map((x: { attributes: { name: string } }) => x.attributes.name).join(', ') || 'none'})`

  const done = new Set<string>(JSON.parse(await getConfig('asc_analytics_done', '[]')))
  r = await asc(`/analyticsReports/${report.id}/instances?filter[granularity]=DAILY&limit=40`)
  if (r.status !== 200) throw new Error(ascErr(r))
  let processed = 0
  for (const inst of r.body.data) {
    if (done.has(inst.id)) continue
    const seg = await asc(`/analyticsReportInstances/${inst.id}/segments`)
    if (seg.status !== 200) throw new Error(ascErr(seg))
    const agg: Record<string, number> = {}
    for (const s of seg.body.data) {
      const file = await fetch(s.attributes.url, { signal: AbortSignal.timeout(60_000) })
      const rows = parseCsv(decodeText(Buffer.from(await file.arrayBuffer())), '\t')
      for (const row of rows) {
        if (row['App Apple Identifier'] && row['App Apple Identifier'] !== IOS_APP_ID) continue
        if (row['Download Type'] && !/first/i.test(row['Download Type'])) continue
        const day = row.Date
        const n = Number(row.Counts || row.Count || 0)
        if (!day || !n) continue
        const add = (k: string) => {
          agg[`${day}|${k}`] = (agg[`${day}|${k}`] || 0) + n
        }
        if (row['Source Type']) add(`src:${row['Source Type']}`)
        if (row.Campaign && row.Campaign !== '-') add(`cmp:${row.Campaign}`)
        if (row['Source Info'] && /referrer/i.test(row['Source Type'] || ''))
          add(`ref:${row['Source Info']}`)
      }
    }
    for (const [k, v] of Object.entries(agg)) {
      const i = k.indexOf('|')
      await putMetric(k.slice(0, i), 'ios', k.slice(i + 1), v)
    }
    done.add(inst.id)
    processed++
  }
  await setConfig('asc_analytics_done', JSON.stringify([...done].slice(-200)))
  return `${processed} new daily instances of "${report.attributes.name}"`
}

// ── Google Play ───────────────────────────────────────────────────────────────
interface ServiceAccount {
  client_email: string
  private_key: string
}

function playSa(): ServiceAccount | null {
  const raw = process.env.PLAY_SERVICE_ACCOUNT_JSON
  if (!raw) return null
  // Stored base64-encoded (Swarm secrets mangle the key's \n escapes); raw JSON also works.
  const text = raw.trim().startsWith('{') ? raw : Buffer.from(raw.trim(), 'base64').toString('utf8')
  try {
    return JSON.parse(text)
  } catch {
    throw new Error('PLAY_SERVICE_ACCOUNT_JSON is not valid (base64) JSON')
  }
}

const PLAY_SCOPES =
  'https://www.googleapis.com/auth/androidpublisher https://www.googleapis.com/auth/devstorage.read_only https://www.googleapis.com/auth/playdeveloperreporting'
const GSC_SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly'

// One cached token per scope set: Search Console is asked for on its own, so a
// missing Search Console grant can never break the Play feeds.
const googleTokens = new Map<string, { value: string; exp: number }>()
async function googleAccessToken(sa: ServiceAccount, scope = PLAY_SCOPES) {
  const cached = googleTokens.get(scope)
  if (cached && cached.exp > Date.now() + 60_000) return cached.value
  const now = Math.floor(Date.now() / 1000)
  const assertion = signJwt(
    { alg: 'RS256', typ: 'JWT' },
    {
      iss: sa.client_email,
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
      scope,
    },
    sa.private_key
  )
  const r = await fetchJson('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  })
  if (r.status !== 200) throw new Error(`Google OAuth: HTTP ${r.status} ${r.text.slice(0, 200)}`)
  googleTokens.set(scope, {
    value: r.body.access_token,
    exp: Date.now() + r.body.expires_in * 1000,
  })
  return r.body.access_token as string
}

async function importPlayReviews() {
  const sa = playSa()
  if (!sa) throw new Error('PLAY_SERVICE_ACCOUNT_JSON not set')
  const token = await googleAccessToken(sa)
  let next = ''
  let n = 0
  do {
    const r = await fetchJson(
      `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${ANDROID_PACKAGE}/reviews?maxResults=100${next ? `&token=${encodeURIComponent(next)}` : ''}`,
      { headers: { Authorization: `Bearer ${token}` } }
    )
    if (r.status !== 200) throw new Error(`reviews.list: HTTP ${r.status} ${r.text.slice(0, 200)}`)
    for (const rev of r.body?.reviews || []) {
      const c = rev.comments?.find((x: { userComment?: unknown }) => x.userComment)?.userComment
      if (!c) continue
      await upsertReview({
        platform: 'android',
        id: rev.reviewId,
        createdAt: new Date(Number(c.lastModified.seconds) * 1000),
        rating: c.starRating,
        lang: c.reviewerLanguage,
        body: c.text,
        version: c.appVersionName,
        replied: !!rev.comments?.some((x: { developerComment?: unknown }) => x.developerComment),
      })
      n++
    }
    next = r.body?.tokenPagination?.nextPageToken || ''
  } while (next)
  return `${n} reviews from the last 7 days`
}

async function gcsList(token: string, bucket: string, prefix: string) {
  const out: string[] = []
  let pageToken = ''
  do {
    const r = await fetchJson(
      `https://storage.googleapis.com/storage/v1/b/${bucket}/o?prefix=${encodeURIComponent(prefix)}${pageToken ? `&pageToken=${pageToken}` : ''}`,
      { headers: { Authorization: `Bearer ${token}` } }
    )
    if (r.status !== 200)
      throw new Error(`GCS list ${prefix}: HTTP ${r.status} ${r.text.slice(0, 200)}`)
    out.push(...(r.body.items || []).map((i: { name: string }) => i.name))
    pageToken = r.body.nextPageToken || ''
  } while (pageToken)
  return out
}

async function gcsGet(token: string, bucket: string, name: string) {
  const res = await fetch(
    `https://storage.googleapis.com/storage/v1/b/${bucket}/o/${encodeURIComponent(name)}?alt=media`,
    { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(60_000) }
  )
  if (res.status !== 200) throw new Error(`GCS get ${name}: HTTP ${res.status}`)
  return decodeText(Buffer.from(await res.arrayBuffer()))
}

const num = (v: unknown) => {
  const n = Number(String(v || '').replace(/,/g, ''))
  return Number.isFinite(n) ? n : null
}

/**
 * Both review feeds must give a review the same key, or it is stored (and counted)
 * twice: the API has reviewId, the monthly file only a Console link that carries it
 * (…/review-details?reviewId=<id>&…). Star-only rows have no link.
 */
export function bulkReviewId(link: string | undefined, millis: number, rating: number) {
  const m = /[?&]reviewid=([^&#]+)/i.exec(link || '')
  return m ? decodeURIComponent(m[1]) : link || `bulk:${millis}:${rating}`
}

/**
 * Ratings + reviews reports: every month Play has written, every run, so a missed
 * week or a late connection loses nothing (the reviews API only reaches back 7 days;
 * store_reviews keeps rows for good). Play creates these files only with the first
 * rating / review, so "no file" is a fact about the app, not an error: the number of
 * files is stored (report_files:*) and the panel says so.
 */
export async function importPlayRatingReports(token: string, bucket: string) {
  const notes: string[] = []
  const found: string[] = []
  const reports = [
    ['ratings', `stats/ratings/ratings_${ANDROID_PACKAGE}_`, /_\d{6}_overview\.csv$/],
    ['reviews', `reviews/reviews_${ANDROID_PACKAGE}_`, /_\d{6}\.csv$/],
  ] as const
  for (const [kind, prefix, match] of reports) {
    let names: string[]
    try {
      names = (await gcsList(token, bucket, prefix)).filter((n) => match.test(n)).sort()
    } catch (e) {
      notes.push((e as Error).message) // unknown, so nothing is stored as "none"
      continue
    }
    found.push(`${kind}: ${names.length ? `${names.length} months` : 'no Play report yet'}`)
    await putMetric(daysAgo(0), 'android', `report_files:${kind}`, names.length)
    for (const name of names) {
      try {
        for (const row of parseCsv(await gcsGet(token, bucket, name))) {
          if (kind === 'ratings') {
            // Daily and cumulative average; Play exports no rating count.
            if (!row.Date) continue
            const total = num(row['Total Average Rating'])
            const daily = num(row['Daily Average Rating'])
            if (total) await putMetric(row.Date, 'android', 'rating_avg_total', total)
            if (daily) await putMetric(row.Date, 'android', 'rating_avg_day', daily)
            continue
          }
          const rating = num(row['Star Rating'])
          const millis = num(row['Review Submit Millis Since Epoch'])
          if (!rating || !millis) continue
          await upsertReview({
            platform: 'android',
            id: bulkReviewId(row['Review Link'], millis, rating),
            createdAt: new Date(millis),
            rating,
            lang: row['Reviewer Language'],
            title: row['Review Title'],
            body: row['Review Text'],
            version: row['App Version Name'],
            replied:
              row['Developer Reply Text'] !== undefined ? !!row['Developer Reply Text'] : undefined,
          })
        }
      } catch (e) {
        notes.push((e as Error).message)
      }
    }
  }
  return { notes, info: found.join(', ') }
}

/**
 * Store-listing acquisitions and visitors per traffic source / UTM campaign.
 * stats/store_performance replaced acquisition/retained_installers, which Play no
 * longer writes. With few installs Play reports every source as "Other".
 */
export async function importPlayStorePerformance(token: string, bucket: string) {
  const names = (
    await gcsList(token, bucket, `stats/store_performance/store_performance_${ANDROID_PACKAGE}_`)
  ).filter((n) => /_traffic_source\.csv$/.test(n))
  const agg: Record<string, number> = {}
  const add = (day: string, label: string, n: number | null) => {
    if (n) agg[`${day}|${label}`] = (agg[`${day}|${label}`] || 0) + n
  }
  for (const name of names) {
    for (const row of parseCsv(await gcsGet(token, bucket, name))) {
      if (!row.Date) continue
      const got = num(row['Store listing acquisitions'])
      add(row.Date, `src:${row['Traffic source'] || 'Other'}`, got)
      const utm = [row['UTM source'], row['UTM campaign']].filter((v) => v && v !== 'Other')
      if (utm.length) add(row.Date, `cmp:${utm.join('/')}`, got)
      add(row.Date, 'listing_visitors', num(row['Store listing visitors']))
    }
  }
  for (const [k, v] of Object.entries(agg)) {
    const i = k.indexOf('|')
    await putMetric(k.slice(0, i), 'android', k.slice(i + 1), v)
  }
}

async function importPlayReports() {
  const sa = playSa()
  if (!sa) throw new Error('PLAY_SERVICE_ACCOUNT_JSON not set')
  const bucket = (process.env.PLAY_REPORTS_BUCKET || '')
    .replace(/^gs:\/\//, '')
    .replace(/\/.*$/, '')
  if (!bucket) throw new Error('PLAY_REPORTS_BUCKET not set')
  const token = await googleAccessToken(sa)
  const months = [0, 1].map((k) => {
    const d = new Date()
    d.setUTCDate(1)
    d.setUTCMonth(d.getUTCMonth() - k)
    return d.toISOString().slice(0, 7).replace('-', '')
  })
  const notes: string[] = []

  for (const ym of months) {
    // Installs: daily user installs (= downloads), active devices, cumulative installs.
    try {
      const csv = await gcsGet(
        token,
        bucket,
        `stats/installs/installs_${ANDROID_PACKAGE}_${ym}_overview.csv`
      )
      for (const row of parseCsv(csv)) {
        if (!row.Date) continue
        const pairs: Record<string, string> = {
          downloads: row['Daily User Installs'],
          uninstalls: row['Daily User Uninstalls'],
          active_devices: row['Active Device Installs'],
          installs_total: row['Total User Installs'],
          updates: row['Daily Device Upgrades'],
        }
        for (const [m, v] of Object.entries(pairs)) {
          const n = num(v)
          if (n !== null) await putMetric(row.Date, 'android', m, n)
        }
      }
    } catch (e) {
      notes.push((e as Error).message)
    }
  }
  // The current month's installs file may not exist on the 1st.
  const noInstalls = notes.length >= months.length
  const ratings = await importPlayRatingReports(token, bucket)
  notes.push(...ratings.notes)
  let noListing = false
  try {
    await importPlayStorePerformance(token, bucket)
  } catch (e) {
    noListing = true
    notes.push((e as Error).message)
  }
  // Nothing worked at all: no access.
  if (noInstalls && noListing && !ratings.info) throw new Error(notes.slice(0, 3).join(' | '))
  const info = [`installs ${months.join(', ')}`, ratings.info].filter(Boolean).join(', ')
  return notes.length ? `partial: ${notes.slice(0, 2).join(' | ')} · ${info}` : info
}

/**
 * Public Google Play listing: the store's own rating total, average and 1–5★
 * histogram (the APIs expose neither the count nor the histogram). Parsed
 * strictly: the JSON-LD SoftwareApplication block must be present or the run
 * fails loudly instead of storing a wrong number. Play shows no aggregate
 * rating until an app has enough ratings: that is "unknown" (count null, nothing
 * stored), neither 0 nor an error.
 */
export function parsePlayListing(html: string) {
  const blocks = [
    ...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
  ]
    .map((m) => {
      try {
        return JSON.parse(m[1])
      } catch {
        return null
      }
    })
    .filter((j) => j && j['@type'] === 'SoftwareApplication')
  if (!blocks.length) throw new Error('Play listing format changed: no SoftwareApplication JSON-LD')
  const agg = blocks[0].aggregateRating
  const histogram: Record<string, number> = {}
  for (const m of html.matchAll(/aria-label="([\d,.]+) reviews? for star rating ([1-5])"/g)) {
    histogram[m[2]] = Number(m[1].replace(/[,.]/g, ''))
  }
  // Installs: the visible "10+ Downloads" bucket, and the page data's
  // ["10+",10,16] triple (bucket, bucket floor, exact install count). Only the
  // triple whose label matches the visible bucket is trusted.
  let installs: { bucket: string; exact: number | null } | null = null
  const shown = html.match(/>([\d,.]+[KMB]?\+)<\/div><div[^>]*>Downloads</)
  if (shown) {
    const label = shown[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const exact = html.match(new RegExp(`"${label}",(\\d+),(\\d+)`))
    installs = { bucket: shown[1], exact: exact ? Number(exact[2]) : null }
  }
  return {
    name: blocks[0].name as string,
    count: agg ? Number(agg.ratingCount) : null,
    avg: agg ? Number(agg.ratingValue) : null,
    histogram,
    installs,
  }
}

async function importPlayListing() {
  const res = await fetch(
    `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}&hl=en&gl=US`,
    {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0 Safari/537.36',
        'Accept-Language': 'en-US',
      },
      signal: AbortSignal.timeout(30_000),
    }
  )
  if (res.status !== 200) throw new Error(`Play listing HTTP ${res.status}`)
  const r = parsePlayListing(await res.text())
  const day = daysAgo(0)
  if (r.count !== null) await putMetric(day, 'android', 'rating_count_total', r.count)
  if (r.avg !== null) await putMetric(day, 'android', 'rating_avg_total', r.avg)
  for (const [star, n] of Object.entries(r.histogram))
    await putMetric(day, 'android', `hist:${star}`, n)
  let inst = 'no public install count'
  if (r.installs?.exact != null) {
    await putMetric(day, 'android', 'installs_public', r.installs.exact)
    // Without the bulk reports (exact daily installs) the public count is the
    // best source: its growth since the last snapshot is today's downloads.
    if (!process.env.PLAY_REPORTS_BUCKET) {
      const { rows } = await pool.query(
        `SELECT value FROM store_daily WHERE platform = 'android' AND metric = 'installs_public' AND day < $1
          ORDER BY day DESC LIMIT 1`,
        [day]
      )
      if (rows.length)
        await putMetric(
          day,
          'android',
          'downloads',
          Math.max(0, r.installs.exact - Number(rows[0].value))
        )
    }
    inst = `${r.installs.exact} installs (${r.installs.bucket})`
  } else if (r.installs) inst = `installs ${r.installs.bucket}`
  const rated = r.count
    ? `${r.count} ratings, ★${r.avg!.toFixed(2)}`
    : 'no public rating yet (Play shows it after enough ratings)'
  return `${rated} · ${inst}`
}

// ── Android vitals: Play Developer Reporting API ─────────────────────────────
// Daily crash + ANR rates (the Play Console "Android vitals" numbers), same
// service account as the reviews feed. Needs the API enabled once in the
// service account's Google Cloud project.
async function playVitalsQuery(token: string, set: string, metrics: string[]) {
  const base = `https://playdeveloperreporting.googleapis.com/v1beta1/apps/${ANDROID_PACKAGE}/${set}`
  const auth = { Authorization: `Bearer ${token}` }
  const meta = await fetchJson(base, { headers: auth })
  if (meta.status === 403 && /has not been used|is disabled/.test(meta.text)) {
    const m = meta.text.match(/project[= ](\d+)/)
    throw new Error(
      `Play Developer Reporting API is off — enable it: https://console.developers.google.com/apis/api/playdeveloperreporting.googleapis.com/overview${m ? `?project=${m[1]}` : ''}`
    )
  }
  if (meta.status !== 200) throw new Error(`${set}: HTTP ${meta.status} ${meta.text.slice(0, 160)}`)
  const fresh = (meta.body.freshnessInfo?.freshnesses ?? []).find(
    (f: { aggregationPeriod: string }) => f.aggregationPeriod === 'DAILY'
  )
  if (!fresh) return []
  const end = fresh.latestEndTime
  const start = new Date(Date.UTC(end.year, end.month - 1, end.day) - 30 * 86_400_000)
  const r = await fetchJson(`${base}:query`, {
    method: 'POST',
    headers: { ...auth, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      timelineSpec: {
        aggregationPeriod: 'DAILY',
        startTime: {
          year: start.getUTCFullYear(),
          month: start.getUTCMonth() + 1,
          day: start.getUTCDate(),
          timeZone: end.timeZone,
        },
        endTime: end,
      },
      metrics,
      pageSize: 100,
    }),
  })
  if (r.status !== 200) throw new Error(`${set}:query HTTP ${r.status} ${r.text.slice(0, 160)}`)
  return (r.body.rows ?? []) as {
    startTime: { year: number; month: number; day: number }
    metrics?: { metric: string; decimalValue?: { value?: string } }[]
  }[]
}

async function importPlayVitals() {
  const sa = playSa()
  if (!sa) throw new Error('PLAY_SERVICE_ACCOUNT_JSON is not valid')
  const token = await googleAccessToken(sa)
  const sets: [string, Record<string, string>][] = [
    [
      'crashRateMetricSet',
      {
        crashRate: 'crash_rate',
        userPerceivedCrashRate: 'crash_rate_user',
        distinctUsers: 'vitals_users',
      },
    ],
    ['anrRateMetricSet', { anrRate: 'anr_rate', userPerceivedAnrRate: 'anr_rate_user' }],
  ]
  let days = 0
  for (const [set, map] of sets) {
    const rows = await playVitalsQuery(token, set, Object.keys(map))
    for (const row of rows) {
      const t = row.startTime
      const day = `${t.year}-${String(t.month).padStart(2, '0')}-${String(t.day).padStart(2, '0')}`
      for (const m of row.metrics ?? []) {
        const v = m.decimalValue?.value
        if (map[m.metric] && v != null) await putMetric(day, 'android', map[m.metric], Number(v))
      }
    }
    days = Math.max(days, rows.length)
  }
  return days
    ? `${days} days of crash + ANR rates`
    : 'no vitals yet (Play reports them once enough users are active)'
}

// ── Web traffic: Cloudflare zone analytics (GraphQL) ─────────────────────────
// Everything that reached bonifatus.com at the edge, humans and bots alike, so
// it complements the first-party beacon rather than replacing it. Needs an API
// token with Zone → Analytics → Read for the zone.
async function importCfTraffic() {
  const headers = {
    Authorization: `Bearer ${process.env.CF_ANALYTICS_TOKEN}`,
    'Content-Type': 'application/json',
  }
  let zone = process.env.CF_ZONE_ID
  if (!zone) {
    const z = await fetchJson('https://api.cloudflare.com/client/v4/zones?name=bonifatus.com', {
      headers,
    })
    zone = z.body?.result?.[0]?.id
    if (!zone)
      throw new Error(
        'token cannot see the bonifatus.com zone (needs Zone → Analytics → Read, or set CF_ZONE_ID)'
      )
  }
  const query = `query($zone: String!, $from: Date!, $to: Date!) { viewer { zones(filter: { zoneTag: $zone }) {
    httpRequests1dGroups(limit: 40, orderBy: [date_ASC], filter: { date_geq: $from, date_leq: $to }) {
      dimensions { date }
      sum { requests pageViews cachedRequests threats countryMap { clientCountryName requests } }
      uniq { uniques } } } } }`
  const r = await fetchJson('https://api.cloudflare.com/client/v4/graphql', {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables: { zone, from: daysAgo(30), to: daysAgo(0) } }),
  })
  if (r.status !== 200 || r.body?.errors?.length) {
    const errs = ((r.body?.errors ?? []) as { message: string }[]).map((e) => e.message)
    throw new Error(`Cloudflare GraphQL: ${r.status} ${errs.join('; ').slice(0, 200)}`)
  }
  const groups = (r.body.data.viewer.zones[0]?.httpRequests1dGroups ?? []) as {
    dimensions: { date: string }
    sum: {
      requests: number
      pageViews: number
      cachedRequests: number
      threats: number
      countryMap?: { clientCountryName: string; requests: number }[]
    }
    uniq: { uniques: number }
  }[]
  for (const g of groups) {
    const day = g.dimensions.date
    await putMetric(day, 'web', 'cf_requests', g.sum.requests)
    await putMetric(day, 'web', 'cf_pageviews', g.sum.pageViews)
    await putMetric(day, 'web', 'cf_cached', g.sum.cachedRequests)
    await putMetric(day, 'web', 'cf_threats', g.sum.threats)
    await putMetric(day, 'web', 'cf_uniques', g.uniq.uniques)
    for (const c of g.sum.countryMap ?? [])
      if (c.clientCountryName)
        await putMetric(day, 'web', `cf_cc:${c.clientCountryName}`, c.requests)
  }
  return `${groups.length} days of edge traffic`
}

// ── Google Search Console (read-only) ───────────────────────────────────────
// Same service account as Play, granted "Restricted" access to the Search Console
// property (docs/STATS-SEARCH-CONSOLE.md). Scope webmasters.readonly: it can read
// search performance and inspect URLs, never change anything.
async function gscSite(token: string, sa: ServiceAccount): Promise<string> {
  const r = await fetchJson('https://www.googleapis.com/webmasters/v3/sites', {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (r.status === 403 && /has not been used|is disabled/i.test(r.text)) {
    const m = /project[= ](\d+)/.exec(r.text)
    throw new Error(
      `Search Console API is off — enable it: https://console.developers.google.com/apis/api/searchconsole.googleapis.com/overview${m ? `?project=${m[1]}` : ''}`
    )
  }
  if (r.status !== 200)
    throw new Error(`Search Console sites: HTTP ${r.status} ${r.text.slice(0, 200)}`)
  const sites = (
    (r.body?.siteEntry ?? []) as { siteUrl: string; permissionLevel: string }[]
  ).filter((s) => s.permissionLevel !== 'siteUnverifiedUser')
  const host = new URL(PRODUCTION_URL).hostname
  const want = process.env.GSC_SITE_URL
  const site =
    (want && sites.find((s) => s.siteUrl === want)) ||
    sites.find((s) => s.siteUrl === `sc-domain:${host}`) ||
    sites.find((s) => s.siteUrl.replace(/\/+$/, '') === PRODUCTION_URL)
  if (!site)
    throw new Error(
      `no access to the ${host} property yet — add ${sa.client_email} in Search Console → Settings → Users and permissions (Restricted)`
    )
  return site.siteUrl
}

async function importSearchConsole() {
  const sa = playSa()
  if (!sa) throw new Error('PLAY_SERVICE_ACCOUNT_JSON is not valid')
  const token = await googleAccessToken(sa, GSC_SCOPE)
  const site = await gscSite(token, sa)
  const auth = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }

  // Performance per page and day for the last 30 days (fresh days included, and
  // overwritten on the next nights as Google finalises them).
  let rows = 0
  for (let startRow = 0; ; startRow += 25_000) {
    const r = await fetchJson(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`,
      {
        method: 'POST',
        headers: auth,
        body: JSON.stringify({
          startDate: daysAgo(30),
          endDate: daysAgo(0),
          dimensions: ['date', 'page'],
          dataState: 'all',
          rowLimit: 25_000,
          startRow,
        }),
      }
    )
    if (r.status !== 200)
      throw new Error(`Search Analytics: HTTP ${r.status} ${r.text.slice(0, 200)}`)
    const list = (r.body?.rows ?? []) as {
      keys: [string, string]
      clicks: number
      impressions: number
      position: number
    }[]
    for (const x of list) {
      await pool.query(
        `INSERT INTO gsc_pages (day, page, clicks, impressions, position_sum) VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (day, page) DO UPDATE SET clicks = EXCLUDED.clicks,
           impressions = EXCLUDED.impressions, position_sum = EXCLUDED.position_sum`,
        [
          x.keys[0],
          x.keys[1].slice(0, 500),
          Math.round(x.clicks),
          Math.round(x.impressions),
          x.position * x.impressions,
        ]
      )
    }
    rows += list.length
    if (list.length < 25_000) break
  }

  // Index status of the pages we watch (URL Inspection: 2,000 a day, 600 a minute).
  let inspected = 0
  let indexed = 0
  for (const url of trackedPageUrls()) {
    const r = await fetchJson(
      'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect',
      {
        method: 'POST',
        headers: auth,
        body: JSON.stringify({ inspectionUrl: url, siteUrl: site }),
      }
    )
    if (r.status !== 200)
      throw new Error(`URL Inspection: HTTP ${r.status} ${r.text.slice(0, 200)}`)
    const s = r.body?.inspectionResult?.indexStatusResult ?? {}
    await pool.query(
      `INSERT INTO gsc_index (page, checked_at, verdict, coverage, last_crawl) VALUES ($1, NOW(), $2, $3, $4)
       ON CONFLICT (page) DO UPDATE SET checked_at = NOW(), verdict = EXCLUDED.verdict,
         coverage = EXCLUDED.coverage, last_crawl = EXCLUDED.last_crawl`,
      [url, s.verdict ?? null, s.coverageState ?? null, s.lastCrawlTime ?? null]
    )
    inspected++
    if (s.verdict === 'PASS') indexed++
    await sleep(250)
  }
  return `${rows} page-days, ${indexed}/${inspected} tracked pages indexed (${site})`
}

// Search terms: query × page × country per day, web and image search, the last 90 days
// (each night replaces the whole window: Google revises recent days and drops rare
// queries). Then the SEO work list is rebuilt from it (lib/stats/search-terms.ts).
const TERMS_DAYS = 90

type TermRow = {
  keys: [string, string, string, string]
  clicks: number
  impressions: number
  position: number
}

async function importSearchTerms() {
  const sa = playSa()
  if (!sa) throw new Error('PLAY_SERVICE_ACCOUNT_JSON is not valid')
  const token = await googleAccessToken(sa, GSC_SCOPE)
  const site = await gscSite(token, sa)
  const auth = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
  const start = daysAgo(TERMS_DAYS)
  const counts: string[] = []

  for (const searchType of SEARCH_TYPES) {
    const rows: TermRow[] = []
    for (let startRow = 0; ; startRow += 25_000) {
      let r = await gscTermsPage(site, auth, searchType, start, startRow)
      // Search Console answers the odd 5xx; try twice more before giving up.
      for (let attempt = 1; r.status >= 500 && attempt <= 2; attempt++) {
        await sleep(2000 * attempt)
        r = await gscTermsPage(site, auth, searchType, start, startRow)
      }
      if (r.status !== 200)
        throw new Error(
          `Search Analytics (${searchType} terms): HTTP ${r.status} ${r.text.slice(0, 200)}`
        )
      const list = (r.body?.rows ?? []) as TermRow[]
      rows.push(...list)
      if (list.length < 25_000) break
    }

    const client = await pool.connect()
    try {
      await client.query('BEGIN')
      await client.query('DELETE FROM gsc_queries WHERE search_type = $1 AND day >= $2::date', [
        searchType,
        start,
      ])
      for (let i = 0; i < rows.length; i += 500) {
        const values: unknown[] = []
        const tuples = rows.slice(i, i + 500).map((x, j) => {
          values.push(
            x.keys[0],
            searchType,
            x.keys[1].slice(0, 500),
            x.keys[2].slice(0, 500),
            (x.keys[3] || 'zzz').slice(0, 8),
            Math.round(x.clicks),
            Math.round(x.impressions),
            x.position * x.impressions
          )
          const b = j * 8
          return `($${b + 1}, $${b + 2}, $${b + 3}, $${b + 4}, $${b + 5}, $${b + 6}, $${b + 7}, $${b + 8})`
        })
        await client.query(
          `INSERT INTO gsc_queries (day, search_type, query, page, country, clicks, impressions, position_sum)
           VALUES ${tuples.join(', ')}
           ON CONFLICT (day, search_type, query, page, country) DO UPDATE SET clicks = EXCLUDED.clicks,
             impressions = EXCLUDED.impressions, position_sum = EXCLUDED.position_sum`,
          values
        )
      }
      // Keep a little more than the window, so a failed night never empties it.
      await client.query('DELETE FROM gsc_queries WHERE search_type = $1 AND day < $2::date', [
        searchType,
        daysAgo(TERMS_DAYS + 10),
      ])
      await client.query('COMMIT')
    } catch (err) {
      await client.query('ROLLBACK').catch(() => {})
      throw err
    } finally {
      client.release()
    }
    counts.push(`${rows.length} ${searchType}`)
  }
  const work = await rebuildWorklist()
  return `${counts.join(' + ')} term rows (${TERMS_DAYS} days), work list ${work} items (${site})`
}

function gscTermsPage(
  site: string,
  headers: Record<string, string>,
  searchType: string,
  start: string,
  startRow: number
) {
  return fetchJson(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`,
    {
      method: 'POST',
      headers,
      body: JSON.stringify({
        startDate: start,
        endDate: daysAgo(0),
        dimensions: ['date', 'query', 'page', 'country'],
        type: searchType,
        dataState: 'all',
        rowLimit: 25_000,
        startRow,
      }),
    }
  )
}

// ── orchestration ─────────────────────────────────────────────────────────────
type Ready = true | string
export const SOURCES: { id: string; needs: () => Ready; run: () => Promise<string> }[] = [
  {
    id: 'play_listing',
    needs: () => true,
    run: importPlayListing,
  },
  {
    id: 'play_reviews',
    needs: () => !!process.env.PLAY_SERVICE_ACCOUNT_JSON || 'PLAY_SERVICE_ACCOUNT_JSON',
    run: importPlayReviews,
  },
  {
    id: 'play_reports',
    needs: () =>
      (!!process.env.PLAY_SERVICE_ACCOUNT_JSON && !!process.env.PLAY_REPORTS_BUCKET) ||
      'PLAY_SERVICE_ACCOUNT_JSON + PLAY_REPORTS_BUCKET',
    run: importPlayReports,
  },
  {
    id: 'asc_reviews',
    needs: () => ascConfigured() || 'ASC_ISSUER_ID + ASC_KEY_ID + ASC_PRIVATE_KEY',
    run: importAscReviews,
  },
  {
    id: 'asc_sales',
    needs: () =>
      (ascConfigured() && !!process.env.ASC_VENDOR_NUMBER) || 'ASC key + ASC_VENDOR_NUMBER',
    run: importAscSales,
  },
  {
    id: 'asc_analytics',
    needs: () => ascConfigured() || 'ASC key (Admin role)',
    run: importAscAnalytics,
  },
  {
    id: 'play_vitals',
    needs: () => !!process.env.PLAY_SERVICE_ACCOUNT_JSON || 'PLAY_SERVICE_ACCOUNT_JSON',
    run: importPlayVitals,
  },
  {
    id: 'cf_traffic',
    needs: () =>
      !!process.env.CF_ANALYTICS_TOKEN ||
      'CF_ANALYTICS_TOKEN (Cloudflare API token: Zone → Analytics → Read)',
    run: importCfTraffic,
  },
  {
    id: 'search_console',
    needs: () =>
      !!process.env.PLAY_SERVICE_ACCOUNT_JSON ||
      'PLAY_SERVICE_ACCOUNT_JSON (service account with Restricted access to the Search Console property)',
    run: importSearchConsole,
  },
  {
    id: 'search_terms',
    needs: () =>
      !!process.env.PLAY_SERVICE_ACCOUNT_JSON ||
      'PLAY_SERVICE_ACCOUNT_JSON (service account with Restricted access to the Search Console property)',
    run: importSearchTerms,
  },
  // Last: ~10 minutes (≈20 lookups/min across ~175 storefronts).
  { id: 'ios_ratings', needs: () => true, run: importIosRatings },
]

let running = false

export async function runImports({ only }: { only?: string[] } = {}) {
  if (running) return { skipped: 'already running' }
  running = true
  const client = await pool.connect()
  try {
    const { rows } = await client.query('SELECT pg_try_advisory_lock($1) AS got', [LOCK_ID])
    if (!rows[0].got) return { skipped: 'another replica is importing' }
    const results: Record<string, string> = {}
    try {
      for (const s of SOURCES) {
        if (only && !only.includes(s.id)) continue
        const ready = s.needs()
        if (ready !== true) {
          await setStatus(s.id, false, `not configured — needs ${ready}`)
          results[s.id] = 'not configured'
          continue
        }
        try {
          const detail = await s.run()
          await setStatus(s.id, true, detail)
          results[s.id] = detail
        } catch (err) {
          const msg = (err as Error).message
          console.error(`[store-import] ${s.id}:`, msg)
          await setStatus(s.id, false, msg)
          results[s.id] = `error: ${msg}`
        }
      }
    } finally {
      await client.query('SELECT pg_advisory_unlock($1)', [LOCK_ID])
    }
    console.log('[store-import] done', JSON.stringify(results))
    return results
  } finally {
    client.release()
    running = false
  }
}

/**
 * Daily at 04:30 UTC; also once ~2 min after boot if the last run is >20 h old
 * (deploys must not skip a night, and must not re-import on every restart).
 */
export function startStoreImports() {
  const scheduleNext = () => {
    const now = new Date()
    const next = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 4, 30)
    )
    if (next <= now) next.setUTCDate(next.getUTCDate() + 1)
    setTimeout(() => {
      runImports()
        .catch(() => {})
        .finally(scheduleNext)
    }, next.getTime() - now.getTime())
  }
  scheduleNext()
  setTimeout(async () => {
    try {
      const { rows } = await pool.query('SELECT MAX(ran_at) AS last FROM store_import_status')
      const last = rows[0]?.last ? new Date(rows[0].last).getTime() : 0
      if (Date.now() - last > 20 * 3600_000) await runImports()
    } catch (err) {
      console.error('[store-import] boot check:', (err as Error).message)
    }
  }, 2 * 60_000)
}
