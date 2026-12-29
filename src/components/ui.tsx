import { useId } from 'react'
import type { ReactElement, ReactNode } from 'react'

export type Level = 'ok' | 'warn' | 'error' | 'info'
const WORD: Record<Level, string> = { ok: 'ok', warn: 'warning', error: 'error:', info: 'note' }
const DOT: Record<Level, string> = { ok: '', warn: 'dot--warn', error: '', info: 'nl-dot--off' }

/** Status line: a disc and a word (errors: red text starting "error:"), never color alone. */
export function Status(props: { level: Level; children: ReactNode; testId?: string; live?: boolean; className?: string; row?: boolean }): ReactElement {
  const word = (
    <span className="nl-status label">
      {props.level !== 'error' && <span className={`nl-dot ${DOT[props.level]}`} aria-hidden="true" />}
      {WORD[props.level]}
    </span>
  )
  const cls = `status status--${props.level} ${props.className ?? ''}`
  const live = props.live ? 'polite' : undefined
  if (props.row) {
    return (
      <div className={`nl-spec__row ${cls}`} data-testid={props.testId} aria-live={live}>
        <dt>{word}</dt>
        <dd className="small">{props.children}</dd>
      </div>
    )
  }
  return (
    <p className={`small ${cls}`} data-testid={props.testId} aria-live={live}>
      {word} <span className="status__text">{props.children}</span>
    </p>
  )
}

/** Facts list set as spec table rows. */
export function Facts(props: { rows: [string, ReactNode][] }): ReactElement {
  return (
    <dl className="nl-spec">
      {props.rows.map(([k, v]) => (
        <div className="nl-spec__row" key={k}>
          <dt className="spec">{k}</dt>
          <dd className="label">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Section(props: { id: string; num: number; title: string; lead?: ReactNode; next?: boolean; children: ReactNode }): ReactElement {
  const hid = `${props.id}-h`
  return (
    <section className={`step ${props.num % 2 ? 'nl-on-ground' : 'nl-on-surface'}`} id={props.id} aria-labelledby={hid}>
      <div className="step__head">
        <h2 className="display-md" id={hid}>
          <span className="step__num numeral nl-muted" aria-hidden="true">{String(props.num).padStart(2, '0')}</span>
          {props.title}
        </h2>
        {props.next && <span className="nl-tag nl-tag--solid spec">next</span>}
      </div>
      {props.lead && <p className="body step__lead">{props.lead}</p>}
      {props.children}
    </section>
  )
}

export function Check(props: {
  label: ReactNode
  checked: boolean
  onChange: (v: boolean) => void
  hint?: ReactNode
  disabled?: boolean
  name?: string
}): ReactElement {
  const hid = useId()
  return (
    <div className="check">
      <label className="nl-check label">
        <input
          type="checkbox"
          checked={props.checked}
          disabled={props.disabled}
          aria-describedby={props.hint ? hid : undefined}
          onChange={(e) => props.onChange(e.target.checked)}
        />
        <span>{props.label}</span>
      </label>
      {props.hint && <span className="nl-field__help small" id={hid}>{props.hint}</span>}
    </div>
  )
}

export function Range(props: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  display?: string
  disabled?: boolean
  hint?: ReactNode
}): ReactElement {
  const id = useId()
  return (
    <div className="nl-field">
      <div className="field__row">
        <label className="nl-field__label label" htmlFor={id}>{props.label}</label>
        <output className="out label nl-muted" htmlFor={id}>{props.display ?? String(props.value)}</output>
      </div>
      <input
        id={id}
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        disabled={props.disabled}
        onChange={(e) => props.onChange(Number(e.target.value))}
      />
      {props.hint && <span className="nl-field__help small">{props.hint}</span>}
    </div>
  )
}

export function Select(props: {
  label: string
  value: string
  onChange: (v: string) => void
  children: ReactNode
  hint?: ReactNode
  disabled?: boolean
}): ReactElement {
  const id = useId()
  return (
    <div className="nl-field">
      <label className="nl-field__label label" htmlFor={id}>{props.label}</label>
      <div className="select">
        <select className="nl-input body" id={id} value={props.value} disabled={props.disabled} onChange={(e) => props.onChange(e.target.value)}>
          {props.children}
        </select>
        <span className="nl-arrow select__mark" aria-hidden="true" />
      </div>
      {props.hint && <span className="nl-field__help small">{props.hint}</span>}
    </div>
  )
}

export function Swatch(props: { hex: string; label?: string }): ReactElement {
  return (
    <span
      className="swatch"
      style={{ background: props.hex }}
      role={props.label ? 'img' : undefined}
      aria-label={props.label}
      aria-hidden={props.label ? undefined : true}
    />
  )
}

export const fmtInt = (n: number): string => Math.round(n).toLocaleString('en-US')
