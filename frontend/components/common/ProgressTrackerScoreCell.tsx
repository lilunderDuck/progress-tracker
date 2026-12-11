import { type JSX } from "solid-js"
// ...
import { css } from "molcss"
// ...
import { IEntryIncludedScore } from "../../api"
import { Tooltip } from "../"

const tableRow__score = css`
  width: 40px;
  height: 27px;
  display: flex;
  justify-content: center;
  align-items: center;
  user-select: none;
  border-radius: 6px;
`

const tableRow__notesIndicator = css`
  &:hover {
    text-decoration: underline;
  }
`

const tableRow__scoreText = css`
  color: var(--crust);
`

interface IProgressTrackerScoreCellProps<T extends number> extends IEntryIncludedScore<T> {
  class?: string
  tooltipContent$?: JSX.Element
  isScoreNotAvaliable$: (scoreNotes: T[]) => boolean
}

export function ProgressTrackerScoreCell<T extends number>(props: IProgressTrackerScoreCellProps<T>) {
  const getScoreColor = () => getScoreBackgroundColor(
    props.isScoreNotAvaliable$(props.scoreNotes ?? []) ? -1 : props.score
  )

  const getTextColor = () => {
    const shouldTurnTextToBlack = props.score || props.isScoreNotAvaliable$(props.scoreNotes ?? [])
    return shouldTurnTextToBlack ? tableRow__scoreText : "" // white
  }

  return (
    <div class={props.class ?? ""}>
      <div
        class={`${tableRow__score} ${getTextColor()}`}
        style={`background-color:${getScoreColor()}`}
      >
        {props.isScoreNotAvaliable$(props.scoreNotes ?? []) ? "N/A" : props.score}
      </div>
    </div>
  )
}

export function ProgressTrackerUndeterministicScoreCell(props: { class?: string }) {
  return (
    <div class={props.class ?? ""}>
      <Tooltip label$="Undeterministic score" outlineColor$="var(--lavender)">
        <div
          class={`${tableRow__score} ${tableRow__scoreText} ${tableRow__notesIndicator}`}
          style={`background-color:${getScoreBackgroundColor(-1)}`}
        >
          U/D
        </div>
      </Tooltip>
    </div>
  )
}

export function getScoreBackgroundColor(score?: number) {
  if (score === undefined) return "var(--surface0)"
  if (score === -1) return "var(--lavender)"
  if (score < 4) return "var(--red)"
  if (score < 5) return "var(--maroon)"
  if (score < 6) return "var(--peach)"
  if (score < 7) return "var(--yellow)"
  if (score < 8) return "var(--sky)"
  if (score < 9) return "var(--teal)"
  return "var(--green)"
}