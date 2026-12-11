import { createContext, type ParentProps, useContext } from "solid-js"
// ...
import { createProgressTrackerTable, type ProgressTrackerTableHandler } from "../../../hook"
import { Progress } from "../../../api"
import type { IGameTrackerEntry } from "../api"
import { GameProgressTrackerHead, GameProgressTrackerRow } from "../components"

interface IProgressTrackerContext {
  handler$: ProgressTrackerTableHandler<IGameTrackerEntry>
}

const Context = createContext<IProgressTrackerContext>()

export function GameProgressTrackerProvider(props: ParentProps) {
  const INACTIVE_STATUS = [
    Progress.PAUSED,
    Progress.WAITING, 
    Progress.PLANNING
  ]

  const handler = createProgressTrackerTable<IGameTrackerEntry>("Game", {
    TableHeadComponent$: GameProgressTrackerHead,
    TableRowComponent$: GameProgressTrackerRow,
    filterEntryByName$(name, entries) {
      return entries.filter(
        it => it.name.toLowerCase().includes(name.toLowerCase())
      )
    },
    getInactiveStatusEntry$(entriesData) {
      return entriesData.filter(it => INACTIVE_STATUS.includes(it.currentProgress ?? Progress.NOT_SPECIFIED))
    },
  })

  return (
    <Context.Provider value={{
      handler$: handler,
    }}>
      {props.children}
    </Context.Provider>
  )
}

export function useGameProgressTrackerContext() {
  return useContext(Context)!
}