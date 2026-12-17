import * as React from "react"

const NIGHT = "#121B2D"

/**
 * The app's character: straight shoulders, round top, cut at the bottom. Eyes
 * move with CSS only; `beat` gives each one its own rhythm (no randomness, so
 * server and client render the same).
 */
export function Head({
  color,
  outline,
  beat = 0,
  asleep = false,
  crown = false,
}: {
  color: string
  outline?: string
  beat?: number
  asleep?: boolean
  crown?: boolean
}) {
  const style = {
    "--t": `${6.1 + ((beat * 1.7) % 4.3)}s`,
    "--b": `${3.4 + ((beat * 1.3) % 3.1)}s`,
    "--d": `${-((beat * 2.3) % 7)}s`,
  } as React.CSSProperties
  return (
    <svg className="head" viewBox={crown ? "0 -34 100 148" : "0 0 100 114"} style={style} data-look={"abc"[beat % 3]} aria-hidden="true">
      {outline && <path d="M-4 114V50a54 54 0 0 1 108 0v64z" fill={outline} />}
      <path d="M0 114V50a50 50 0 0 1 100 0v64z" fill={color} />
      {[33, 67].map((x) =>
        asleep ? (
          <path key={x} d={`M${x - 10} 50a10 8 0 0 0 20 0`} fill="none" stroke={NIGHT} strokeWidth="4.5" strokeLinecap="round" />
        ) : (
          <g key={x} className="eye">
            <ellipse cx={x} cy="50" rx="12.5" ry="15.5" fill="#fff" />
            <circle className="pupil" cx={x} cy="50" r="7.5" fill={NIGHT} />
          </g>
        )
      )}
      {crown && (
        <path d="M24 12 18-24 37-9 50-31 63-9 82-24 76 12z" fill={NIGHT} stroke={outline} strokeWidth="7" strokeLinejoin="round" paintOrder="stroke" />
      )}
    </svg>
  )
}

/** "Who is the *impostor*?" — the marked word switches typeface, as in the app. */
export function Odd({ children }: { children: string }) {
  return children.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}
