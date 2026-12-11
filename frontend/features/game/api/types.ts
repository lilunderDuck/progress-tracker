import { IEntryIncludedScore, IEntryIncludeProgress, Progress } from "../../../api"

export interface IGameTrackerEntry extends IEntryIncludedScore, IEntryIncludeProgress {
  name: string
  id: string
  personalRating?: number
  notes?: string
}