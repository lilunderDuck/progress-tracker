import { css } from "molcss"
// ...
import { Button, IDialogContentProps, TextInput, NumberInput, ProgressTagSelect } from "../../../../../components"
import { Progress } from "../../../../../api"
import { createFormValueRetainer } from "../../../../../hook"
import { IGameTrackerEntry } from "../../../api"
import { useGameProgressTrackerContext } from "../../../provider"

const dialog__content = css`
  width: 60%;
`

const dialog__buttonRow = css`
  width: 100%;
  display: flex;
  gap: 10px;
  justify-content: end;
  margin-bottom: 5px;
`

interface IAddEntryDialogProps extends IDialogContentProps {
  initialData$?: unknown
}

export default function AddEntryDialog(props: IAddEntryDialogProps) {
  const { handler$ } = useGameProgressTrackerContext()
  const retainer = createFormValueRetainer<IGameTrackerEntry>()

  return (
    <div class={dialog__content}>
      <h2 class={css`user-select: none; padding-bottom: 5px;`}>
        {props.initialData$ ? "Update" : "Add"} entry
      </h2>

      <TextInput
        {...retainer.retain$('name', '')}
        label="Name"
        placeholder="Game name"
        required
      />

      <ProgressTagSelect 
        {...retainer.retain$('currentProgress')}
        getProgressText$={(progress) => {
          switch (progress) {
            case Progress.WAITING: return "Wait for release"
            case Progress.CURRENT: return "Currently playing"
            case Progress.COMPLETED: return "Finished playing"
            case Progress.DROPPED: return "Stopped playing"
            default: break
          }
        }}
        label$="Progress"
      />

      <NumberInput
        {...retainer.retain$('personalRating')}
        label="Personal rating"
        placeholder="Your score"
        min={0}
        max={10}
        required
      />

      <TextInput
        {...retainer.retain$('notes')}
        label="Personal notes"
        placeholder="Your note for this"
        multiline$={true}
        rows={5}
        required
      />

      <div class={dialog__buttonRow}>
        <Button onClick={props.close$} variant$="danger$">
          Close
        </Button>
        <Button onClick={() => {
          handler$.addEntry$(retainer.getData$())
          props.close$()
        }}>
          {props.initialData$ ? "Update" : "Add"} entry
        </Button>
      </div>
    </div>
  )
}