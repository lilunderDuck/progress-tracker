import { css } from "molcss"
import { Tooltip } from ".."

const row__notes = css`
  width: 100%;
  flex: 1;
  overflow: hidden;
  width: 100%;
  & [data-corvu-tooltip-trigger] {
    padding-inline: 5px;
    user-select: none;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
`

export function ProgressTrackerNoteCell(props: { notes$?: string }) {
  return (
    <div class={`${row__notes} table__extraLeftPadding`}>
      <Tooltip label$={props.notes$}>
        {props.notes$}
      </Tooltip>
    </div>
  )
}