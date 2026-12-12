import { css } from "molcss"
import { Dialog, ProgressTrackerNoteCell, ProgressTrackerProgressCell, ProgressTrackerScoreCell, ProgressTrackerTableRow, Tooltip } from "../../../components"
import { lazy } from "solid-js"
import { IGameTrackerEntry } from "../api"
import { head__progress, head__rating } from "./GameProgressTrackerHead"
import { Progress } from "../../../api"

const row__nameWrap = css`
  & > div {
    width: 250px;
  }
`

const row__name = css`
  max-width: 250px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  user-select: none;
  cursor: pointer;
  &:hover {
    text-decoration: underline;
  }
`

const row__displayCenter = css`
  display: flex;
  justify-content: center;
  align-items: center;
`

export function GameProgressTrackerRow(props: IGameTrackerEntry & { rowIndex$: number }) {
  const AddEntryDialog = lazy(() => import("./dialog/add-entry/AddEntryDialog"))

  console.log(props)

  return (
    <ProgressTrackerTableRow rowId$={props.rowIndex$}>
      <div class={`table__extraLeftPadding ${row__nameWrap}`}>
        <Dialog
          dialogContent$={(dialogProps) => (
            <AddEntryDialog {...dialogProps} initialData$={props} />
          )}
        >
          <Tooltip label$="Click to update" placement$="right" anchorClass$={css`width: fit-content;`}>
            <p class={row__name}>
              {props.name}
            </p>
          </Tooltip>
        </Dialog>
      </div>

      <ProgressTrackerProgressCell 
        currentProgress$={props.currentProgress} 
        class={`${head__progress} ${row__displayCenter}`} 
        formatProgressName$={(progress) => {
          if (progress === Progress.CURRENT) {
            return "play"
          }

          if (progress === Progress.DROPPED) {
            return "stop"
          }
        }}
      />

      <ProgressTrackerScoreCell 
        score={props.personalRating} 
        class={`${head__rating} ${row__displayCenter}`} 
      />

      <ProgressTrackerNoteCell notes$={props.notes} />
    </ProgressTrackerTableRow>
  )
}