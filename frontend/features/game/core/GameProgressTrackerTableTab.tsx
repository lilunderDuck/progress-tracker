// import { GameProgressTrackerTableHeader, AnimeTotalEntryCount } from "../components"
import { GameProgressTrackerProvider, useGameProgressTrackerContext } from "../provider"
import { ProgressTrackerPlaceholderView, ProgressTrackerTableHeader, ProgressTrackerTotalEntryCount } from "../../../components"

export default function GameProgressTrackerTableTab() {
  const Wrapper = () => {
    const { handler$ } = useGameProgressTrackerContext()

    return (
      <>
        <ProgressTrackerTableHeader 
          contextFn$={useGameProgressTrackerContext}
          AddEntryDialogComponent$={() => <></>}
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