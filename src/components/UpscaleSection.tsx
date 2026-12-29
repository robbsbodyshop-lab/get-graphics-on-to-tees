import type { ReactElement } from 'react'
import type { UpscaleMode } from '../workers/pipeline.worker'
import { Facts, Section, Status, fmtInt } from './ui'
import { useStudio } from './studio'

export function UpscaleSection(): ReactElement {
  const { sz, upscaler, setUpscaler, vectorOk, source, model } = useStudio()
  const opts: { v: UpscaleMode; label: string; hint: string; disabled?: boolean }[] = [
    { v: 'ai', label: 'ai (real-esrgan)', hint: 'best for photos and textured art. runs on your device.' },
    { v: 'lanczos', label: 'lanczos (fast)', hint: 'plain resampling: fast, no invented detail, softer.' },
    {
      v: 'vectorize',
      label: 'vectorize instead (logos with ≤ 8 colors)',
      hint: vectorOk
        ? 'trace to vector shapes, then rasterize at 300 dpi. crisp edges for flat logos and text.'
        : source
          ? 'not available: this artwork has more than 8 dominant colors.'
          : 'upload artwork to check whether it has 8 or fewer colors.',
      disabled: !vectorOk,
    },
  ]
  return (
    <Section id="upscale" num={6} title="upscale" lead="order of operations: upscale first, then color work, knockout, halftone and threshold at final resolution.">
      <div aria-live="polite">
        <Facts
          rows={[
            ['source art', source ? `${fmtInt(sz.cropPx)} px wide (after trimming to the art)` : 'n/a'],
            ['target', `${fmtInt(sz.targetPx)} px wide (${sz.effW.toFixed(2)} in × 300)`],
            ['upscale factor', source ? `${sz.factor.toFixed(2)}×` : 'n/a'],
          ]}
        />
        {source && sz.factor > 2 && (
          <Status level="warn">upscaling more than 2× invents detail; check text and logos at 100% after export.</Status>
        )}
        {source && sz.factor <= 1 && <Status level="ok">no upscale needed: the art is larger than the print.</Status>}
      </div>
      <fieldset>
        <legend className="label">upscaler</legend>
        {opts.map((o) => (
          <div className="radio" key={o.v}>
            <label className="nl-check label">
              <input type="radio" name="upscaler" value={o.v} checked={upscaler === o.v} disabled={o.disabled} onChange={() => setUpscaler(o.v)} aria-describedby={`up-${o.v}`} />
              <span>{o.label}</span>
            </label>
            <span className="nl-field__help small" id={`up-${o.v}`}>{o.hint}</span>
          </div>
        ))}
      </fieldset>
      {upscaler === 'ai' && (
        <div aria-live="polite">
          {model.state === 'loading' || model.state === 'idle' ? (
            <Status level="info">ai model: loading…</Status>
          ) : model.state === 'ready' ? (
            <Status level="ok">ai model: ready ({model.backend})</Status>
          ) : (
            <Status level="warn">ai model: unavailable — lanczos will be used.</Status>
          )}
        </div>
      )}
    </Section>
  )
}
