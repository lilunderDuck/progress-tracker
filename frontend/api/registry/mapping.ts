import { EntryCategory } from "./type"

export const enum Category {
  ANIME,
  MANGA,
  LIGHT_NOVEL
} // do not reorder

export const CATEGORY_REGISTRY: Record<EntryCategory, { 
  shortenedName$: string, 
  name$: string 
}> = {
  anime: {
    shortenedName$: "A",
    name$: "Anime"
  },
  manga: {
    shortenedName$: "M",
    name$: "Manga"
  },
  light_novel: {
    shortenedName$: "(L)N",
    name$: "(Light) novel"
  }
}

export const ALL_CATEGORY_TYPES: EntryCategory[] = [
  "anime",
  "manga",
  "light_novel"
]

interface IProgressMappingOption {
  color$: string
  shortenedName$: string
}

// Hours of my minecraft coding just kicking in I think?
// Maybe I should carefully rename some type to DeferredRegister<...>
// Oops, here we are.
type DeferredRegister<T extends string | number> = Record<T, IProgressMappingOption>

// uhh- yeah, the next part should be...
//   DeferredRegister.create(ForgeRegistries.BLOCKS, MOD_ID);

export const enum Progress {
  COMPLETED,
  DROPPED,
  CURRENT,
  PAUSED,
  PLANNING,
  NOT_SPECIFIED,
  WAITING
} // do not reorder

export const PROGRESS_TYPE_REGISTRY: DeferredRegister<Progress> = {
  [Progress.COMPLETED]: {
    color$: "var(--green)",
    shortenedName$: "finish"
  },
  [Progress.CURRENT]: {
    color$: "var(--sky)",
    // dynamically updated as "read" on manga column or "watch" on anime column,
    // the same applied with adding/updating entry dialog, it will be "reading"
    // or "watching"
    shortenedName$: ""
  },
  [Progress.DROPPED]: {
    color$: "var(--red)",
    shortenedName$: "drop"
  },
  [Progress.PAUSED]: {
    color$: "var(--yellow)",
    shortenedName$: "pause"
  },
  [Progress.PLANNING]: {
    color$: "var(--pink)",
    shortenedName$: "plan"
  },
  [Progress.NOT_SPECIFIED]: {
    color$: "var(--base)",
    // another special cases, this just renders a gray box
    shortenedName$: ""
  },
  [Progress.WAITING]: {
    color$: "var(--teal)",
    shortenedName$: "wait"
  }
}

export const ALL_PROGRESS_TYPE: Progress[] = [
  Progress.COMPLETED,
  Progress.CURRENT,
  Progress.DROPPED,
  Progress.NOT_SPECIFIED,
  Progress.PAUSED,
  Progress.PLANNING,
  Progress.WAITING,
] // inline Object.keys(PROGRESS_TYPE_REGISTRY)

export const PROGRESS_PICK_RANDOM_WITH_SUBSET: Progress[] = [
  Progress.PAUSED,
  Progress.WAITING,
  Progress.PLANNING,
]

export const enum ScoreNote {
  INCLUDED_SPECIAL_EPS_SCORE,
  MANGADEX_SCORE_ONLY,
  MANGADEX_MISSING_CHAPTERS,
  NOT_INCLUDED_SPECIAL_EPS_SCORE,
  NOT_LIGHT_NOVEL,
  SCORE_NOT_AVAILABLE,
  SEASON_NO_SCORE,
  USED_MAL_INSTEAD_OF_MANGADEX,
  USED_SCORE_AVG_ANIME,
  USED_SCORE_AVG_MANGA,
  FROM_YT,
  FROM_YT_BUT_NOT_FOUND,
  LOCAL_ARCHIVE,
  NOT_TRANSLATED_TO_EN,
} // do not reorder

export const SCORE_NOTES_REGISTRY = {
  [ScoreNote.USED_SCORE_AVG_ANIME]: {
    name$: "Anime score used averaging",
    note$: null,
    description$: "Score is calculated by taking the average of all seasons"
  },
  [ScoreNote.USED_SCORE_AVG_MANGA]: {
    name$: "Manga score used averaging",
    description$: "Score is calculated by taking the average of all manga versions",
    note$: null,
  },
  [ScoreNote.INCLUDED_SPECIAL_EPS_SCORE]: {
    name$: "Score included special episodes",
    description$: "Calulated score *does* include the scores from special episodes (OVA, ...)",
    note$: null,
  },
  [ScoreNote.NOT_INCLUDED_SPECIAL_EPS_SCORE]: {
    name$: "Score did not include special episodes",
    description$: "Calulated score *does not* include the scores from special episodes (OVA, ...)",
    note$: "Use this if you have entries with the same name but with 2 different progress status."
  },
  [ScoreNote.SEASON_NO_SCORE]: {
    name$: "There's no score yet for season [insert #season]",
    description$: "A season is currently not having the score",
    note$: "There's likely that a new season might not be having a score in MAL. Make sure to recheck to update the score."
  },
  [ScoreNote.MANGADEX_SCORE_ONLY]: {
    name$: "Score obtained only from mangadex",
    description$: "Score is taken from mangadex, there's no score listing in MAL",
    note$: "This exist because scores from mangadex is likely being inflated. Add this only when there's no score for this entry in MAL, but exists on mangadex"
  },
  [ScoreNote.USED_MAL_INSTEAD_OF_MANGADEX]: {
    name$: "Score is taken from MAL instead of mangadex",
    description$: null,
    note$: "This only for clearer clarification, if you include both of the MAL and mangadex url in the \"Provided sources\" section.",
  },
  [ScoreNote.NOT_LIGHT_NOVEL]: {
    name$: "Score is from a novel, not a light novel.",
    description$: "Reality, this is from a novel, but it have been grouped under '(L)N' for simplicity.",
    note$: "To simplify, the table grouped both of the \"novel\" and \"light novel\" into one column to make it cleaner. If an entry only exists the \"novel\" version, add this to clarify.",
  },
  [ScoreNote.SCORE_NOT_AVAILABLE]: {
    name$: "Score listed as \"not available\"",
    description$: "Score listed as \"not available\" on MAL",
    note$: "If there's a page for this entry in MAL, but the score is \"N/A\", then add this.",
  },
  [ScoreNote.FROM_YT_BUT_NOT_FOUND]: {
    name$: "This used to be found on youtube",
    description$: "The playlist might be or has been set to private, or deleted due to many various reasons",
    note$: "This was found on youtube (via MuseAsia or some random channel), but now is impossible to find the full episodes",
  },
  [ScoreNote.FROM_YT]: {
    name$: "This can be found on youtube",
    description$: "Note that there's a small chance that some episode(s) are not available, because youtube can be youtube-y sometime",
    note$: "This can be found on youtube (via MuseAsia or some random channel) by searching the name",
  },
  [ScoreNote.LOCAL_ARCHIVE]: {
    name$: "A local copy of this has been saved",
    description$: "\"I've made a full 100% local copy of this\"",
    note$: null,
  },
  [ScoreNote.NOT_TRANSLATED_TO_EN]: {
    name$: "There's no english version available",
    description$: "It's very hard/impossible to find the english translation for this",
    note$: null
  },
  [ScoreNote.MANGADEX_MISSING_CHAPTERS]: {
    name$: "Missing chapters in mangadex",
    description$: "Some of the chapters is not translated into english, or all chapters are being listed as \"This chapter is not available\"",
    note$: null
  }
} satisfies Record<string, {
  name$: string
  note$: string | null
  description$: string | null
}>

export type ScoreNoteType = keyof typeof SCORE_NOTES_REGISTRY

export const SCORE_NOTES_CATEGORY_MAPPING: Record<EntryCategory, ScoreNoteType[]> = {
  anime: [
    ScoreNote.INCLUDED_SPECIAL_EPS_SCORE,
    ScoreNote.NOT_INCLUDED_SPECIAL_EPS_SCORE,
    ScoreNote.USED_SCORE_AVG_ANIME,
    ScoreNote.SEASON_NO_SCORE,
    ScoreNote.SCORE_NOT_AVAILABLE,
    ScoreNote.FROM_YT,
    ScoreNote.FROM_YT_BUT_NOT_FOUND,
    ScoreNote.LOCAL_ARCHIVE,
    ScoreNote.NOT_TRANSLATED_TO_EN,
  ],
  manga: [
    ScoreNote.MANGADEX_SCORE_ONLY,
    ScoreNote.MANGADEX_MISSING_CHAPTERS,
    ScoreNote.USED_MAL_INSTEAD_OF_MANGADEX,
    ScoreNote.USED_SCORE_AVG_MANGA,
    ScoreNote.SCORE_NOT_AVAILABLE,
    ScoreNote.LOCAL_ARCHIVE,
    ScoreNote.NOT_TRANSLATED_TO_EN,
  ],
  light_novel: [
    ScoreNote.NOT_LIGHT_NOVEL,
    ScoreNote.SCORE_NOT_AVAILABLE,
    ScoreNote.LOCAL_ARCHIVE,
    ScoreNote.NOT_TRANSLATED_TO_EN,
  ]
}

export const ALL_SCORE_NOTES_TYPE: ScoreNoteType[] = [
  ScoreNote.INCLUDED_SPECIAL_EPS_SCORE,
  ScoreNote.MANGADEX_SCORE_ONLY,
  ScoreNote.MANGADEX_MISSING_CHAPTERS,
  ScoreNote.NOT_INCLUDED_SPECIAL_EPS_SCORE,
  ScoreNote.NOT_LIGHT_NOVEL,
  ScoreNote.SCORE_NOT_AVAILABLE,
  ScoreNote.SEASON_NO_SCORE,
  ScoreNote.USED_MAL_INSTEAD_OF_MANGADEX,
  ScoreNote.USED_SCORE_AVG_ANIME,
  ScoreNote.USED_SCORE_AVG_MANGA,
  ScoreNote.FROM_YT,
  ScoreNote.FROM_YT_BUT_NOT_FOUND,
  ScoreNote.LOCAL_ARCHIVE,
  ScoreNote.NOT_TRANSLATED_TO_EN,
] // inline Object.keys(SCORE_NOTES_REGISTRY)

export function getScoreBackgroundColor(score?: number) {
  if (score === undefined) return "var(--base)"
  if (score === -1) return "var(--lavender)"
  if (score < 4) return "var(--red)"
  if (score < 5) return "var(--maroon)"
  if (score < 6) return "var(--peach)"
  if (score < 7) return "var(--yellow)"
  if (score < 8) return "var(--sky)"
  if (score < 9) return "var(--teal)"
  return "var(--green)"
}