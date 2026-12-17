"use client"

import * as React from "react"
import { Head, Odd } from "./head"
import type { MyImpostorTexts } from "../_lib/textos"

/** The moment that matters, playable: four people, one card each, one of them without the word. */
export function SecretCard({ t }: { t: MyImpostorTexts["try"] }) {
  const [round, setRound] = React.useState(0)
  const [who, setWho] = React.useState(0)
  const [open, setOpen] = React.useState(false)
  const [seen, setSeen] = React.useState(false)

  const { word, hint, impostor } = t.rounds[round % t.rounds.length]
  const name = t.people[who]
  const next = t.people[who + 1]
  const isImpostor = who === impostor

  const show = () => {
    setOpen(true)
    setSeen(true)
  }
  const hide = () => setOpen(false)
  const isHoldKey = (e: React.KeyboardEvent) => e.key === " " || e.key === "Enter"

  const pass = () => {
    setSeen(false)
    if (next) return setWho(who + 1)
    setWho(0)
    setRound(round + 1)
  }

  return (
    <div className="phone">
      <p className="turn">
        <Odd>{t.turn.replace("{name}", name)}</Odd>
      </p>
      <p className="only muted">{t.only.replace("{name}", name)}</p>
      <button
        type="button"
        className="card"
        data-open={open}
        onPointerDown={show}
        onPointerUp={hide}
        onPointerLeave={hide}
        onPointerCancel={hide}
        onBlur={hide}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if (!isHoldKey(e)) return
          e.preventDefault()
          show()
        }}
        onKeyUp={(e) => isHoldKey(e) && hide()}
      >
        <span aria-live="polite">
          {open ? (
            <>
              {isImpostor ? t.youAre : t.theWord}
              <b>{isImpostor ? t.impostor : word}</b>
              {isImpostor ? `${t.hint}: ${hint}` : t.advice}
            </>
          ) : (
            <span className="hold">{t.hold}</span>
          )}
        </span>
        {!open && <Head color="#E77CF5" asleep />}
      </button>
      <button type="button" className="btn" disabled={!seen || open} onClick={pass}>
        {!seen ? t.look : next ? t.pass.replace("{name}", next) : t.again}
      </button>
    </div>
  )
}
