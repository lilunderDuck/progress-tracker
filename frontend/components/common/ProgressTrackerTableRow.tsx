import { css } from "molcss"
// ...
import { ParentProps } from "solid-js"

const row__root = css`
  display: flex;
  align-items: center;
  border-radius: 6px;
  gap: 5px;
  margin-bottom: 3px;
`

export function ProgressTrackerTableRow(props: ParentProps<{ rowId$: number }>) {
  return (
    <div class={row__root} id={`entry_${props.rowId$}`}>
      {props.children}
    </div>
  )
}