import { useRef, useState } from 'react'
import type { KeyboardEvent, ReactElement } from 'react'
import { PRESETS, UNSUPPORTED_NOTE, mentionsUnsupported } from '../lib/presets'
import { Section, Select, Status } from './ui'
import { useStudio } from './studio'

const EXAMPLES = [
  'horror art where the black becomes the shirt',
  'faded vintage tour tee, lightly cracked',
  'clean 2-color logo for the left chest',
  'photo as halftone dots fading out at the bottom',
  'bold sticker look with a white outline',
]

export function LookSection(): ReactElement {
  const { source, look, setLook, preset, applyPreset, applyLook, undoLook, lookResult } = useStudio()
  const [error, setError] = useState<string | null>(null)
  const textRef = useRef<HTMLTextAreaElement>(null)
  const unsupported = mentionsUnsupported(look)
  const ready = !!source

  const apply = () => {
    if (!ready) return
    setError(applyLook())
  }
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      apply()
    }
  }
  const plan = lookResult?.plan

  return (
    <Section
      id="look"
      num={2}
      title="describe the look"
      next={ready && !lookResult}
      lead="write the aesthetic you want in your own words. the app reads your text and your image, sets up the knockout, texture, size and upscaler for you, and explains what it did. every control below stays editable."
    >
      <div className="nl-field">
        <label className="nl-field__label label" htmlFor="look-text">describe the look you want</label>
        <textarea
          id="look-text"
          className="nl-textarea body"
          ref={textRef}
          rows={3}
          value={look}
          disabled={!ready}
          aria-describedby="look-hint"
          onChange={(e) => setLook(e.target.value)}
          onKeyDown={onKey}
          placeholder="e.g. faded vintage tour tee on a black shirt, lightly cracked"
        />
        <span className="nl-field__help small" id="look-hint">
          {ready ? 'press ctrl+enter (cmd+enter on mac) to apply.' : 'upload your artwork first, then describe the look.'}
        </span>
      </div>
      <div className="chips" role="group" aria-label="example prompts">
        {EXAMPLES.map((ex) => (
          <button key={ex} type="button" className="nl-tag spec chip" disabled={!ready} onClick={() => setLook(ex)}>
            {ex}
          </button>
        ))}
      </div>
      <p>
        <button type="button" className="nl-btn nl-btn--signal label" disabled={!ready} onClick={apply}>
          apply look
        </button>
      </p>

      <div aria-live="polite">
        {error && <Status level="error">{error}</Status>}
        {plan && lookResult && (
          <div className="result-card nl-on-panel">
            <h3 className="label">what i applied</h3>
            <ul className="bullets body">
              {plan.explanation.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
            <h3 className="label">tips to tweak</h3>
            <ul className="bullets body">
              {plan.tips.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
            {plan.warnings.map((w, i) => (
              <Status key={i} level="warn">{w}</Status>
            ))}
            {plan.matched.length > 0 && (
              <div className="chips">
                <span className="small nl-muted">recognised:</span>
                {plan.matched.map((m) => (
                  <span className="nl-tag spec" key={m}>{m}</span>
                ))}
              </div>
            )}
            {lookResult.adjusted && <p className="small nl-muted">you've adjusted settings since applying this look.</p>}
            <div className="actions">
              <button type="button" className="nl-btn nl-btn--line label" onClick={() => { setError(null); undoLook() }}>
                undo look
              </button>
              <button type="button" className="nl-btn nl-btn--line label" onClick={() => textRef.current?.focus()}>
                edit prompt
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="body preset-lead">or start from a preset.</p>
      <Select label="aesthetic preset" value={preset?.id ?? ''} onChange={applyPreset}>
        <option value="">none</option>
        {PRESETS.map((p) => (
          <option key={p.id} value={p.id}>{p.name}</option>
        ))}
      </Select>
      <Status level={unsupported ? 'warn' : 'info'} >
        {UNSUPPORTED_NOTE}
      </Status>
      {preset && (
        <div className="preset-card nl-on-panel body">
          <p>{preset.description}</p>
          <p className="nl-muted">inspired by: {preset.inspiredBy}</p>
          {preset.recommendColors && preset.recommendColors.length > 0 && <p className="nl-muted">recommended colors: {preset.recommendColors.join(', ')}</p>}
          {preset.recommendGarments && preset.recommendGarments.length > 0 && <p className="nl-muted">recommended garments: {preset.recommendGarments.join(', ')}</p>}
        </div>
      )}
    </Section>
  )
}
