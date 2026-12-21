import {
  ZEUGNISGELD_LOCALE,
  ZEUGNISGELD_PATH,
  zeugnisgeldCopy,
} from '@/content/tools/zeugnisgeld-rechner'
import {
  NOTENDURCHSCHNITT_LOCALE,
  NOTENDURCHSCHNITT_PATH,
  notendurchschnittCopy,
} from '@/content/tools/notendurchschnitt'
import { ABITUR_LOCALE, ABITUR_PATH, abiturCopy } from '@/content/tools/abitur'
import {
  PROZENT_NOTE_LOCALE,
  PROZENT_NOTE_PATH,
  prozentNoteCopy,
} from '@/content/tools/prozent-in-note'

/** Tools that exist in one locale only (German school rules), for the index, footer and hub. */
export interface LocalTool {
  path: string
  locale: string
  name: string
  description: string
}

const LOCAL_TOOLS: readonly LocalTool[] = [
  {
    path: NOTENDURCHSCHNITT_PATH,
    locale: NOTENDURCHSCHNITT_LOCALE,
    name: notendurchschnittCopy.shortName,
    description: notendurchschnittCopy.shortDescription,
  },
  {
    path: ABITUR_PATH,
    locale: ABITUR_LOCALE,
    name: abiturCopy.shortName,
    description: abiturCopy.shortDescription,
  },
  {
    path: PROZENT_NOTE_PATH,
    locale: PROZENT_NOTE_LOCALE,
    name: prozentNoteCopy.shortName,
    description: prozentNoteCopy.shortDescription,
  },
  {
    path: ZEUGNISGELD_PATH,
    locale: ZEUGNISGELD_LOCALE,
    name: zeugnisgeldCopy.shortName,
    description: zeugnisgeldCopy.shortDescription,
  },
]

export function getLocalTools(locale: string): LocalTool[] {
  return LOCAL_TOOLS.filter((t) => t.locale === locale)
}
