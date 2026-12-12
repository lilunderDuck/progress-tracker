import { css } from "molcss"

const head__root = css`
  width: 100%;
  font-weight: bold;
  text-align: center;
  display: flex;
  gap: 10px;
  user-select: none;
`

const head__name = css`
  width: 250px;
  flex-shrink: 0;
`

export const head__progress = css`
  width: 5rem;
  flex-shrink: 0;
`

export const head__rating = css`
  width: 3.4rem;
  flex-shrink: 0;
`

export const head__notes = css`
  width: 100%;
`

export function GameProgressTrackerHead() {
  return (
    <div class={head__root}>
      <div class={head__name}>Game name</div>
      <div class={`${head__progress} table__extraLeftPadding`}>Progress</div>
      <div class={head__rating}>Rating</div>
      <div class={head__notes}>Notes</div>
    </div>
  )
}