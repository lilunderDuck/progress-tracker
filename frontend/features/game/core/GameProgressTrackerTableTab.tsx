import { GameProgressTrackerProvider, useGameProgressTrackerContext } from "../provider"
import { ProgressTrackerPlaceholderView, ProgressTrackerTableHeader, ProgressTrackerTotalEntryCount } from "../../../components"
import { lazy } from "solid-js"

export default function GameProgressTrackerTableTab() {
  const AddEntryDialog = lazy(() => import("../components/dialog/add-entry/AddEntryDialog"))

  const Wrapper = () => {
    const { handler$ } = useGameProgressTrackerContext()

    return (
      <>
        <ProgressTrackerTableHeader 
          contextFn$={useGameProgressTrackerContext}
          AddEntryDialogComponent$={AddEntryDialog}
        />
        <ProgressTrackerTotalEntryCount handler$={handler$} />
        <ProgressTrackerPlaceholderView handler$={handler$}>
          <handler$.TableRoot$>
            <handler$.TableRows$ />
          </handler$.TableRoot$>
        </ProgressTrackerPlaceholderView>
      </>
    )
  }

  return (
    <GameProgressTrackerProvider>
      <Wrapper />
    </GameProgressTrackerProvider>
  )
}