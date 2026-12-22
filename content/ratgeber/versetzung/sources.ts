// Official sources for the Versetzung pages per Land (/de/ratgeber/versetzung-<land>).
// Every text was read in the official portal on 2026-12-22; the version named is the one shown there.
import type { RatgeberSource } from '../types'

export const VERSETZUNG_SOURCES = {
  // Baden-Württemberg
  bw_versv1: {
    text: 'Versetzungsordnung Gymnasien Baden-Württemberg, § 1 (Versetzungsanforderungen, Aufnahme auf Probe), gültig ab 01.08.2004.',
    url: 'https://www.landesrecht-bw.de/perma?j=GymVersV_BW_!_1',
  },
  bw_versv2: {
    text: 'Versetzungsordnung Gymnasien Baden-Württemberg, § 2 (maßgebende Fächer, Kernfächer), gültig ab 01.08.2025.',
    url: 'https://www.landesrecht-bw.de/perma?j=GymVersV_BW_!_2',
  },
  bw_versv3: {
    text: 'Versetzungsordnung Gymnasien Baden-Württemberg, § 3 (Aussetzen der Versetzungsentscheidung), gültig ab 17.04.2026.',
    url: 'https://www.landesrecht-bw.de/perma?j=GymVersV_BW_!_3',
  },
  bw_versv6: {
    text: 'Versetzungsordnung Gymnasien Baden-Württemberg, § 6 (Verlassen des Gymnasiums), gültig ab 01.08.2025.',
    url: 'https://www.landesrecht-bw.de/perma?j=GymVersV_BW_!_6',
  },
  bw_versv7: {
    text: 'Versetzungsordnung Gymnasien Baden-Württemberg, § 7 (freiwillige Wiederholung).',
    url: 'https://www.landesrecht-bw.de/perma?j=GymVersV_BW_!_7',
  },
  // Bayern
  by_gso16: {
    text: 'Schulordnung für die Gymnasien in Bayern (GSO), § 16 (Vorrückungsfächer, Kernfächer), Fassung ab 01.08.2026.',
    url: 'https://www.gesetze-bayern.de/Content/Document/BayGSO-16',
  },
  by_gso30: {
    text: 'GSO Bayern, § 30 (Vorrücken), Fassung ab 01.08.2026.',
    url: 'https://www.gesetze-bayern.de/Content/Document/BayGSO-30',
  },
  by_gso31: {
    text: 'GSO Bayern, § 31 (Vorrücken auf Probe), Fassung ab 01.08.2026.',
    url: 'https://www.gesetze-bayern.de/Content/Document/BayGSO-31',
  },
  by_gso32: {
    text: 'GSO Bayern, § 32 (Notenausgleich), Fassung ab 01.08.2026.',
    url: 'https://www.gesetze-bayern.de/Content/Document/BayGSO-32',
  },
  by_gso33: {
    text: 'GSO Bayern, § 33 (Nachprüfung), Fassung ab 01.08.2026.',
    url: 'https://www.gesetze-bayern.de/Content/Document/BayGSO-33',
  },
  by_gso36: {
    text: 'GSO Bayern, § 36 (freiwilliges Wiederholen und Rücktritt), Fassung ab 01.08.2026.',
    url: 'https://www.gesetze-bayern.de/Content/Document/BayGSO-36',
  },
  by_gso40: {
    text: 'GSO Bayern, § 40 (Zwischenzeugnis, Hinweis auf Gefährdung), Fassung ab 01.08.2026.',
    url: 'https://www.gesetze-bayern.de/Content/Document/BayGSO-40',
  },
  by_eug53: {
    text: 'Bayerisches Gesetz über das Erziehungs- und Unterrichtswesen (BayEUG), Art. 53 (Vorrücken und Wiederholen).',
    url: 'https://www.gesetze-bayern.de/Content/Document/BayEUG-53',
  },
  // Berlin
  be_schulg59: {
    text: 'Schulgesetz für das Land Berlin, § 59 (Aufrücken, Versetzung, Wiederholung), gültig ab 01.08.2024.',
    url: 'https://gesetze.berlin.de/perma?j=SchulG_BE_!_59',
  },
  be_schulg56: {
    text: 'Schulgesetz für das Land Berlin, § 56 (Übergang in die Sekundarstufe I, Wechsel nach Nichtversetzung), gültig ab 01.08.2026.',
    url: 'https://gesetze.berlin.de/perma?j=SchulG_BE_!_56',
  },
  be_sek31: {
    text: 'Sekundarstufe I-Verordnung Berlin, § 31 (Versetzung am Gymnasium), gültig ab 13.10.2016.',
    url: 'https://gesetze.berlin.de/perma?j=SekIV_BE_!_31',
  },
  be_sek24: {
    text: 'Sekundarstufe I-Verordnung Berlin, § 24 (Nachprüfung), gültig ab 31.12.2021.',
    url: 'https://gesetze.berlin.de/perma?j=SekIV_BE_!_24',
  },
  // Brandenburg
  bb_seki: {
    text: 'Sekundarstufe I-Verordnung Brandenburg (Sek I-V) vom 6. August 2026, §§ 15, 16, 45 und 46; mit dem Hinweis zur Weitergeltung der Sek I-V 2007 für die Abschlussjahrgänge.',
    url: 'https://bravors.brandenburg.de/verordnungen/sek_i_v',
  },
  // Bremen
  hb_gym: {
    text: 'Verordnung über die Sekundarstufe I des Gymnasiums vom 26. Juni 2009 (Brem.GBl. S. 256), zuletzt geändert durch Verordnung vom 19. Dezember 2014, §§ 3, 9–13.',
    url: 'https://www.transparenz.bremen.de/metainformationen/verordnung-ueber-die-sekundarstufe-i-des-gymnasiums-vom-26-juni-2009-67095?template=20_gp_ifg_meta_detail_d',
  },
  hb_schulg: {
    text: 'Bremisches Schulgesetz, §§ 42 und 44 (Versetzung, Verlassen des Bildungsganges); Textausgabe der Senatorin für Kinder und Bildung, Stand Mai 2025.',
    url: 'https://www.bildung.bremen.de/sixcms/media.php/13/Brosch%C3%BCre%20SchulG%202025%20Online%20Version.pdf',
  },
  // Hamburg
  hh_schulg: {
    text: 'Hamburgisches Schulgesetz (HmbSG), § 45 (Aufrücken, individuelle Förderung, Wiederholung und Versetzung), gültig ab 01.08.2022.',
    url: 'https://www.landesrecht-hamburg.de/bsha/document/jlr-NNLHH00006714NN00000000218',
  },
  hh_apo: {
    text: 'Ausbildungs- und Prüfungsordnung für die Grundschule und die Jahrgangsstufen 5 bis 10 der Stadtteilschule und des Gymnasiums (APO-GrundStGy), §§ 12, 13, 30 und 32; letzte Änderung durch Verordnung vom 1. Juli 2025.',
    url: 'https://www.landesrecht-hamburg.de/bsha/document/jlr-NNLHH00006651NN00000000005',
  },
  // Hessen
  he_hschg: {
    text: 'Hessisches Schulgesetz, § 75 (Versetzung, Wiederholung, Rücktritt), gültig ab 17.12.2022.',
    url: 'https://www.rv.hessenrecht.hessen.de/perma?j=SchulG_HE_!_75',
  },
  he_vogsv17: {
    text: 'Verordnung zur Gestaltung des Schulverhältnisses (VOGSV) Hessen, § 17 (Grundsätze der Versetzung).',
    url: 'https://www.rv.hessenrecht.hessen.de/perma?j=SchulVerhGV_HE_!_17',
  },
  he_vogsv22: {
    text: 'VOGSV Hessen, § 22 (Nachträgliche Versetzung), gültig ab 16.09.2023.',
    url: 'https://www.rv.hessenrecht.hessen.de/perma?j=SchulVerhGV_HE_!_22',
  },
  he_vogsv23: {
    text: 'VOGSV Hessen, § 23 (Benachrichtigung der Eltern), gültig ab 16.09.2023.',
    url: 'https://www.rv.hessenrecht.hessen.de/perma?j=SchulVerhGV_HE_!_23',
  },
  he_anlage: {
    text: 'VOGSV Hessen, Anlage 1 (Versetzungsentscheidungen und Ausgleichsregelungen), gültig ab 01.08.2026.',
    url: 'https://www.rv.hessenrecht.hessen.de/perma?j=SchulVerhGV_HE_Anlage_1',
  },
  // Mecklenburg-Vorpommern
  mv_versvo: {
    text: 'Versetzungsverordnung Mecklenburg-Vorpommern (VersVO) vom 18. Juni 2026, gültig ab 01.08.2026, §§ 2, 3, 9–11.',
    url: 'https://www.landesrecht-mv.de/bsmv/document/jlr-NNLMV00007083NN00000000011',
  },
  mv_schulg: {
    text: 'Schulgesetz für das Land Mecklenburg-Vorpommern, § 64 (Versetzung und Wiederholung), gültig ab 01.08.2025.',
    url: 'https://www.landesrecht-mv.de/bsmv/document/jlr-NNLMV000070FBNN00000000207',
  },
  // Niedersachsen
  ni_weschvo: {
    text: 'Verordnung über den Wechsel zwischen Schuljahrgängen und Schulformen allgemein bildender Schulen (WeSchVO) vom 3. Mai 2016, zuletzt geändert durch Verordnung vom 25. Januar 2022, §§ 5, 7, 9, 20 und 24.',
    url: 'https://voris.wolterskluwer-online.de/browse/document/18e5e5f8-3e0f-37bb-87be-4b148e54be20',
  },
  ni_weschvo3: {
    text: 'WeSchVO Niedersachsen, § 3 (Grundsätze für die Versetzung).',
    url: 'https://voris.wolterskluwer-online.de/browse/document/f0bff697-98e7-3c07-9af7-4bba67650122',
  },
  ni_weschvo6: {
    text: 'WeSchVO Niedersachsen, § 6 (Anforderungen an Ausgleichsfächer).',
    url: 'https://voris.wolterskluwer-online.de/browse/document/c8c2b120-f540-36e6-8027-c506b409c43b',
  },
  ni_weschvo11: {
    text: 'WeSchVO Niedersachsen, § 11 (Freiwilliges Zurücktreten).',
    url: 'https://voris.wolterskluwer-online.de/browse/document/849a2f41-cdb6-3134-b730-ad90699f0995',
  },
  ni_nschg: {
    text: 'Niedersächsisches Schulgesetz (NSchG), § 59 Abs. 4 (Versetzung, Überweisung).',
    url: 'https://voris.wolterskluwer-online.de/browse/document/e662759b-0bd2-3efa-b893-d6f1d55fafca',
  },
  // Nordrhein-Westfalen
  nw_apo: {
    text: 'Ausbildungs- und Prüfungsordnung Sekundarstufe I NRW (APO-S I), BASS 13-21 Nr. 1.1, zuletzt geändert durch Verordnung vom 29. Januar 2026, §§ 7, 10, 21–23, 27, 28.',
    url: 'https://bass.schule.nrw/12691.htm',
  },
  nw_schulg: {
    text: 'Schulgesetz NRW, § 50 (Versetzung, Förderung, Benachrichtigung).',
    url: 'https://bass.schule.nrw/6043.htm',
  },
  // Rheinland-Pfalz
  rp_uescho: {
    text: 'Übergreifende Schulordnung Rheinland-Pfalz vom 12. Juni 2009, § 66 (Versetzung am Gymnasium, gültig ab 01.08.2018); dort auch §§ 64, 68–72 und 77.',
    url: 'https://landesrecht.rlp.de/bsrp/document/jlr-NNLRP00005B7FNN00000000142',
  },
  // Saarland
  sl_zvo: {
    text: 'Zeugnis- und Versetzungsordnung – Schulordnung – für die Klassenstufen 5 bis 10 des neunjährigen Gymnasiums vom 27. Juni 2023, gültig ab 01.08.2023, §§ 9–16, 21 und Anlage 11.',
    url: 'https://recht.saarland.de/bssl/document/jlr-NNLSL00009FA5',
  },
  // Sachsen
  sn_sogya: {
    text: 'Schulordnung Gymnasien Abiturprüfung (SOGYA) Sachsen, §§ 33 und 34, Fassung gültig ab 01.08.2026.',
    url: 'https://www.revosax.sachsen.de/vorschrift/20003-Schulordnung-Gymnasien-Abiturpruefung',
  },
  sn_schulg: {
    text: 'Sächsisches Schulgesetz, § 34 Abs. 4 (Verbleib am Gymnasium), Fassung gültig ab 17.08.2024.',
    url: 'https://www.revosax.sachsen.de/vorschrift/4192-Saechsisches-Schulgesetz',
  },
  // Sachsen-Anhalt
  st_versetzvo: {
    text: 'Versetzungsverordnung Sachsen-Anhalt vom 17. Dezember 2009, letzte Änderung durch Verordnung vom 21. Juli 2021 (GVBl. LSA S. 442), §§ 3, 4, 7, 13 und 16.',
    url: 'https://www.landesrecht.sachsen-anhalt.de/bsst/document/jlr-NNLST0000429F',
  },
  // Schleswig-Holstein
  sh_gymvo: {
    text: 'Landesverordnung über Gymnasien (GymVO) Schleswig-Holstein vom 11. September 2024, gültig ab 01.10.2024, §§ 8–13 und 15.',
    url: 'https://www.gesetze-rechtsprechung.sh.juris.de/bssh/document/jlr-NNLSH00002BC8NN00000000015',
  },
  sh_schulg65: {
    text: 'Schleswig-Holsteinisches Schulgesetz, § 65 (Klassenkonferenz), gültig ab 02.08.2024.',
    url: 'https://www.gesetze-rechtsprechung.sh.juris.de/perma?j=SchulG_SH_!_65',
  },
  // Thüringen
  th_schulo51: {
    text: 'Thüringer Schulordnung, § 51 (Versetzung an Regelschule und Gymnasium), gültig ab 01.08.2025.',
    url: 'https://landesrecht.thueringen.de/perma?j=SchulO_TH_!_51',
  },
  th_schulo52: {
    text: 'Thüringer Schulordnung, § 52 (Versetzung aus besonderen Gründen), gültig ab 01.08.2024.',
    url: 'https://landesrecht.thueringen.de/perma?j=SchulO_TH_!_52',
  },
  th_schulo55: {
    text: 'Thüringer Schulordnung, § 55 (Wiederholung, Rücktritt), gültig ab 01.08.2024.',
    url: 'https://landesrecht.thueringen.de/perma?j=SchulO_TH_!_55',
  },
  th_schulo60: {
    text: 'Thüringer Schulordnung, § 60 Abs. 5 (Versetzungsvermerk, Gefährdung), gültig ab 01.08.2025.',
    url: 'https://landesrecht.thueringen.de/perma?j=SchulO_TH_!_60',
  },
  th_schulg49: {
    text: 'Thüringer Schulgesetz, § 49 (Versetzung, Rücktritt, Wiederholung), gültig ab 01.08.2020.',
    url: 'https://landesrecht.thueringen.de/perma?j=SchulG_TH_!_49',
  },
} satisfies Record<string, RatgeberSource>

export type VersetzungSourceKey = keyof typeof VERSETZUNG_SOURCES
