# Store privacy answers — source of truth

Single source for the App Store "App Privacy" answers, the Google Play "Data safety" form,
the iOS privacy manifest (`mobile/ios/Runner/PrivacyInfo.xcprivacy`) and the privacy policy
(`messages/*.json` → `privacy`, `cookiePolicy`). Change them together.

Last reviewed: 2026-11-29 (Play Data safety rebuilt; account deletion page; see the end). Before: 2026-11-21 (sign-in refusal reasons), 2026-10-31 (first-party usage statistics + Firebase Analytics flags).

## What the apps collect

| Data                                                                                                                                                | Where it goes                                                | Linked to the account                 | Purpose                              | Retention                                                                                                |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| Name, email address, date of birth, account ID                                                                                                      | Our server (Hetzner, DE)                                     | Yes                                   | Account, sign-in                     | Until account deletion                                                                                   |
| Grades, subjects, rewards, settlements (user content)                                                                                               | Our server                                                   | Yes                                   | App functionality                    | Until account deletion                                                                                   |
| Random installation ID (16 hex chars, generated on the device)                                                                                      | Our server                                                   | Yes, once signed in                   | Request signing, usage statistics    | 13 months / account deletion                                                                             |
| App interactions: screens opened, features used and their outcome, app version, platform, language; country from the network (never the IP address) | Our server (`/api/t`, `action_log`)                          | Yes, once signed in                   | Analytics                            | 13 months / account deletion                                                                             |
| In-app feedback (rating, optional comment), one-tap scan rating                                                                                     | Our server; app rating also emailed to contact@bonifatus.com | Yes, once signed in                   | App functionality (customer support) | Comment text 30 days (stored copy: 30 days after its mail was sent), rating 13 months / account deletion |
| Screen views and app usage with a random app-instance ID; approximate location (country/region) that Google derives from the masked IP address      | Google Analytics for Firebase                                | No (no user ID is set)                | Analytics                            | Google Analytics retention setting                                                                       |
| Security log: sign-in attempts, invite-code failures with IP address and user agent                                                                 | Our server (`security_events`)                               | Until account deletion, then unlinked | Fraud prevention, security           | 90 days                                                                                                  |
| Play Install Referrer (utm_source / medium / campaign of the store link, Android only, first open)                                                  | Our server                                                   | Yes, once signed in                   | Analytics (where installs come from) | 13 months / account deletion                                                                             |

Not collected: advertising ID (Android `AD_ID` permission removed, `google_analytics_adid_collection_enabled=false`;
iOS IDFV collection off, no AdSupport / ATT), precise location, device location permission, contacts, photos
(report-card photos are recognised on the device and never uploaded), crash logs (no Crashlytics or other crash SDK),
IP addresses for statistics, device fingerprints. Approximate location exists only as the country from the network
(our statistics) and Firebase's IP-derived region, which Play counts as "Approximate location".
No data is sold or used for advertising; nothing is used for tracking across apps or websites.

## App Store Connect → App Privacy

- Data used to track you: **None**.
- Data linked to you:
  - Contact Info → Name, Email Address — App Functionality
  - User Content → Other User Content (grades, rewards) — App Functionality
  - User Content → Customer Support (feedback) — App Functionality
  - Identifiers → Device ID (random install ID) — Analytics, App Functionality
  - Usage Data → Product Interaction — Analytics
- Data not linked to you:
  - Usage Data → Product Interaction (Firebase Analytics) — Analytics
- Privacy manifest: `PrivacyInfo.xcprivacy` declares the linked types above, `NSPrivacyTracking=false`,
  UserDefaults reason `CA92.1`.

## Google Play Console → Data safety

Entered in Play Console 2026-11-29 (App content → Data safety), but only saved; **sent for review 2026-12-04**
(until Google approves it the store page keeps showing "No data collected"). Store listing contact e-mail: contact@bonifatus.com
(since 2026-12-04). Before that only "Approximate location" was
declared, so the store page under-declared.

- Collects or shares required data: **Yes**. Shared: **No** (Google Analytics for Firebase, Netcup and Hetzner act
  as service providers, which Play exempts).
- Encrypted in transit: **Yes** (TLS everywhere; Firebase SDK uses TLS).
- Account creation: **Username and password**, **OAuth** (Google, Apple).
- Delete account URL: `https://bonifatus.com/en/delete-account` (steps in the app and on the web, e-mail route
  for people who can't sign in, what is deleted and what is kept). In-app: Settings → Delete account; web:
  Profile → Danger zone. Google/Apple accounts confirm with their e-mail address (no password).
- Delete some data without deleting the account: **Yes** (grades, rewards and connections can be deleted one by one).

| Play data type                              | Collected | Optional? | Purposes                                                                | Source                                                                                   |
| ------------------------------------------- | --------- | --------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Location → Approximate location             | Yes       | Required  | Analytics                                                               | Firebase IP-derived region; country from the network in our statistics                   |
| Personal info → Name                        | Yes       | Required  | App functionality, Account management                                   | sign-up                                                                                  |
| Personal info → Email address               | Yes       | Required  | App functionality, Account management                                   | sign-up, sign-in, password reset                                                         |
| Personal info → User IDs                    | Yes       | Required  | App functionality, Account management                                   | account ID                                                                               |
| Personal info → Other info                  | Yes       | Required  | App functionality, Account management                                   | date of birth (sign-up, age check)                                                       |
| App activity → App interactions             | Yes       | Required  | Analytics                                                               | `/api/t` events, `action_log`, Firebase screen views                                     |
| App activity → Other user-generated content | Yes       | Required  | App functionality                                                       | grades, subjects, rewards, settlements, feedback                                         |
| App info and performance → Diagnostics      | Yes       | Required  | Analytics, App functionality                                            | app version, platform, feature outcome codes (e.g. scan `error`, sign-in refusal reason) |
| Device or other IDs                         | Yes       | Required  | App functionality, Analytics, Fraud prevention, security and compliance | random install ID (request signing, invite limits), Firebase app-instance ID             |

Not collected on Play: precise location, financial info, health, messages, photos/videos (scan runs on the
device), audio, files, calendar, contacts, web browsing, installed apps, in-app search history, crash logs.

The Zeugnis-Erinnerung (e-mail + Bundesland, B8) is collected on the **website only**, not by the app, so it is
not part of the Play form; it is covered by the privacy page section `#zeugnis-erinnerung`. The e-mail address type
is declared anyway for accounts.

## Families / Kids

- Play: the app targets families (parents and children). Firebase Analytics is used with advertising-ID collection
  and ad personalization disabled; no ads SDK is present.
- App Store: not in the Kids category. Children's settings put the feedback form (free text) behind a parental gate
  (multiplication question); the one-tap scan rating carries no free text.

## Website (bonifatus.com)

- Essential cookies only, until the visitor consents to analytics in the cookie banner.
- With consent: Google Analytics 4 (`_ga`, `_ga_<ID>`; Google Signals and ad personalization off) and a random
  ID in localStorage (`bonifatus-usage-id`) for our own statistics.
- Without consent: our own statistics count visits with a daily-rotating salted hash; nothing is stored on the device.

## Reviewed 2026-11-21: sign-in refusal reasons, activation funnel, Search Console

No new data field and no change to the store answers:

- `action_log.reason` (migration 0026) is a finer **outcome** of a sign-in attempt that was already recorded
  ("features used and their outcome" above), e.g. `wrong_password`, `email_unverified`, `token_invalid`. It is a
  fixed code chosen by the server, never text from the user, and it has the same retention as the row.
- The activation funnel and landing-page panels on `/admin/stats` only combine rows that are already stored.
- Google Search Console data (migration 0027: clicks, impressions, position and index status per public page) is
  about our pages, not about visitors; it identifies no one.

## Reviewed 2026-11-29: Play Data safety, account deletion

- Play's form declared only "Approximate location"; rebuilt from this doc (table above).
- Added to the declarations because they were already collected: date of birth (privacy page `collectL1`),
  account ID, diagnostics (app version, feature outcome codes), the security log (privacy page `collectL5`),
  Firebase's IP-derived approximate location (now also in the privacy page, `thirdPartyL5`).
- Account deletion was broken: the web button sent no password (every request refused since `ebdcd14`), and
  Google/Apple accounts have no password, so they could not delete in the app either. Now: password, or the
  account's e-mail address for accounts without one (`/api/profile/delete`). New page `/[locale]/delete-account`
  for Play's "Delete account URL"; linked from the footer and the privacy page.
- App Store answers: not changed in this pass. At the next iOS submission, check whether date of birth needs
  "Other Data" (Apple has no date-of-birth type) and whether Firebase's IP-derived region counts as "Coarse Location".
