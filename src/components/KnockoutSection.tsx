import type { ReactElement } from 'react'
import { MASK_LABELS } from '../lib/image/masks'
import { knockoutSummary, fmtIn } from '../lib/pipeline'
import { OUTPUT_DPI, SOLID_WARN } from '../lib/settings'
import { speckSizePx } from '../lib/image/alpha'
import type { Edge, MaskKind } from '../lib/types'
import { Eyedropper } from './Eyedropper'
import { Check, Range, Section, Select, Status, Swatch, fmtInt } from './ui'
import { useStudio } from './studio'

const DOTS_HINT =
  'art that already has a transparent background: use soft edges and shadows. tones / photo is for photos on a solid background.'
const POSTERIZE_HINT =
  'for flat logos and type. on photo-style or textured art it causes banding and can turn small accent colors gray.'

const INKS: [string, string][] = [
  ['auto', 'auto contrast'],
  ['original', 'original colors'],
  ['#000000', 'black'],
  ['#ffffff', 'white'],
]

export function KnockoutSection(): ReactElement {
  const { settings: s, update, r, preview, source } = useStudio()
  const rep = preview.report
  const known = ['#000000', '#ffffff', 'garment']
  const outlineSel = known.includes(s.outline.color) ? s.outline.color : 'custom'
  const hasAlpha = source?.analysis.hasAlpha ?? false
  const manyColors = (source?.analysis.distinctColors ?? 0) > 256
  const speckPx = speckSizePx(s.speckMinIn, OUTPUT_DPI)

  return (
    <Section
      id="knockout"
      num={5}
      title="knock out (fine-tune)"
      lead="this is the step that stops the print looking like a block sticker: remove the garment color, the background and the tones that should be fabric, then turn soft edges into dots."
    >
      <div className="group">
        <h3 className="label">remove</h3>
        <Check
          label="knock out garment color"
          checked={s.knockoutGarment}
          onChange={(b) => update((x) => void (x.knockoutGarment = b))}
          hint={
            <>
              <Swatch hex={r.colorHex} /> {r.colorName}: black art on a black tee becomes the fabric.
            </>
          }
        />
        <Check
          label="remove background (flood fill from edges)"
          checked={s.removeBackground}
          onChange={(b) => update((x) => void (x.removeBackground = b))}
          hint="for white or solid backgrounds."
        />
        <Range
          label="tolerance (delta e)"
          value={s.tolerance}
          min={2}
          max={25}
          step={1}
          onChange={(v) => update((x) => void (x.tolerance = v))}
          hint="how close a color must be (in lab) to be removed. lower is stricter."
        />
        <Eyedropper />
      </div>

      <div className="group">
        <h3 className="label">distress</h3>
        <Check label="distress" checked={s.distress.enabled} onChange={(b) => update((x) => void (x.distress.enabled = b))} hint="coarse marks only; fine noise turns to mud in dtf." />
        {s.distress.enabled && (
          <div className="indent">
            <Select label="distress mask" value={s.distress.mask} onChange={(v) => update((x) => void (x.distress.mask = v as MaskKind))}>
              {(Object.keys(MASK_LABELS) as MaskKind[]).map((k) => (
                <option key={k} value={k}>{MASK_LABELS[k]}</option>
              ))}
            </Select>
            <Range label="distress intensity" value={Math.round(s.distress.intensity * 100)} min={0} max={100} step={1} display={`${Math.round(s.distress.intensity * 100)}%`} onChange={(v) => update((x) => void (x.distress.intensity = v / 100))} />
          </div>
        )}
      </div>

      <div className="group">
        <h3 className="label">soft edges become dots</h3>
        <Check label="halftone" checked={s.halftone.enabled} onChange={(b) => update((x) => void (x.halftone.enabled = b))} hint="replaces every soft-alpha fade and shadow with printable dots." />
        {s.halftone.enabled && (
          <div className="indent">
            <Select
              label="dots from"
              value={s.halftone.mode}
              onChange={(v) => update((x) => void (x.halftone.mode = v as 'alpha' | 'luminance'))}
            >
              <option value="alpha">soft edges and shadows (alpha)</option>
              <option value="luminance">tones / photo (luminance)</option>
            </Select>
            {s.halftone.mode === 'luminance' && hasAlpha ? (
              <Status level="warn">{DOTS_HINT}</Status>
            ) : (
              <p className="nl-field__help small">{DOTS_HINT}</p>
            )}
            <Range label="lpi (lines per inch)" value={s.halftone.lpi} min={45} max={65} step={1} onChange={(v) => update((x) => void (x.halftone.lpi = v))} />
            {s.halftone.mode === 'luminance' && (
              <>
                <Select
                  label="ink"
                  value={s.halftone.ink}
                  onChange={(v) => update((x) => void (x.halftone.ink = v))}
                >
                  {INKS.map(([v, l]) => (
                    <option key={v} value={v}>{l}</option>
                  ))}
                </Select>
                <Range label="tone range: from (darkest)" value={Math.round(s.halftone.lumLo * 100)} min={0} max={100} step={1} display={`${Math.round(s.halftone.lumLo * 100)}%`} onChange={(v) => update((x) => void (x.halftone.lumLo = Math.min(v / 100, x.halftone.lumHi)))} />
                <Range label="tone range: to (lightest)" value={Math.round(s.halftone.lumHi * 100)} min={0} max={100} step={1} display={`${Math.round(s.halftone.lumHi * 100)}%`} onChange={(v) => update((x) => void (x.halftone.lumHi = Math.max(v / 100, x.halftone.lumLo)))} />
              </>
            )}
          </div>
        )}
        <Check label="fade an edge into the garment" checked={s.fadeEdge.enabled} onChange={(b) => update((x) => void (x.fadeEdge.enabled = b))} hint="a dotted gradient, never soft alpha." />
        {s.fadeEdge.enabled && (
          <div className="indent">
            <Select label="edge" value={s.fadeEdge.edge} onChange={(v) => update((x) => void (x.fadeEdge.edge = v as Edge))}>
              <option value="top">top</option>
              <option value="bottom">bottom</option>
              <option value="left">left</option>
              <option value="right">right</option>
            </Select>
            <Range label="fade length" value={Math.round(s.fadeEdge.fraction * 100)} min={5} max={90} step={1} display={`${Math.round(s.fadeEdge.fraction * 100)}%`} onChange={(v) => update((x) => void (x.fadeEdge.fraction = v / 100))} />
          </div>
        )}
      </div>

      <details className="details">
        <summary className="label"><span className="nl-arrow" aria-hidden="true" />color work</summary>
        <div className="indent">
          <Check label="posterize" checked={s.posterize.enabled} onChange={(b) => update((x) => void (x.posterize.enabled = b))} hint={s.posterize.enabled && manyColors ? <><span className="nl-status label"><span className="nl-dot dot--warn" aria-hidden="true" />warning</span> {POSTERIZE_HINT}</> : POSTERIZE_HINT} />
          {s.posterize.enabled && <Range label="colors" value={s.posterize.colors} min={2} max={16} step={1} onChange={(v) => update((x) => void (x.posterize.colors = v))} />}
          <Range label="desaturate" value={Math.round(s.desaturate * 100)} min={0} max={100} step={1} display={`${Math.round(s.desaturate * 100)}%`} onChange={(v) => update((x) => void (x.desaturate = v / 100))} />
          <Range label="contrast" value={Math.round(s.contrast * 100)} min={-100} max={100} step={1} onChange={(v) => update((x) => void (x.contrast = v / 100))} />
          <Check label="snap near-black/white to pure" checked={s.snapBlackWhite} onChange={(b) => update((x) => void (x.snapBlackWhite = b))} hint="turns near-white (245+) into pure white and near-black (10 and under) into pure black." />
          <Check label="line art (1-bit)" checked={s.lineArt.enabled} onChange={(b) => update((x) => void (x.lineArt.enabled = b))} hint="dark tones become ink, light tones become fabric." />
          {s.lineArt.enabled && (
            <>
              <Range label="line art threshold" value={Math.round(s.lineArt.threshold * 100)} min={5} max={95} step={1} display={`${Math.round(s.lineArt.threshold * 100)}%`} onChange={(v) => update((x) => void (x.lineArt.threshold = v / 100))} />
              <Select label="line art ink" value={s.lineArt.ink} onChange={(v) => update((x) => void (x.lineArt.ink = v))}>
                {INKS.map(([v, l]) => (
                  <option key={v} value={v}>{l}</option>
                ))}
              </Select>
            </>
          )}
          <Check label="keyline outline" checked={s.outline.enabled} onChange={(b) => update((x) => void (x.outline.enabled = b))} />
          {s.outline.enabled && (
            <>
              <Range label="keyline width (px at 300 dpi)" value={s.outline.px} min={1} max={12} step={1} onChange={(v) => update((x) => void (x.outline.px = v))} />
              <Select
                label="keyline color"
                value={outlineSel}
                onChange={(v) => update((x) => void (x.outline.color = v === 'custom' ? '#cc2200' : v))}
              >
                <option value="#000000">black</option>
                <option value="#ffffff">white</option>
                <option value="garment">garment color</option>
                <option value="custom">custom…</option>
              </Select>
              {outlineSel === 'custom' && (
                <div className="nl-field">
                  <label className="nl-field__label label" htmlFor="outline-hex">custom keyline color</label>
                  <input className="swatch-input" id="outline-hex" type="color" value={s.outline.color} onChange={(e) => update((x) => void (x.outline.color = e.target.value))} />
                </div>
              )}
            </>
          )}
        </div>
      </details>

      <div className="group">
        <h3 className="label">finishing</h3>
        <p className="small nl-muted">these steps end every knockout: hard 0 or 255 alpha, optional choke, speck removal.</p>
        <Range label="alpha threshold" value={Math.round(s.alphaThreshold * 100)} min={1} max={99} step={1} display={`${Math.round(s.alphaThreshold * 100)}%`} onChange={(v) => update((x) => void (x.alphaThreshold = v / 100))} />
        <Check label="choke 1 px" checked={s.choke} onChange={(b) => update((x) => void (x.choke = b))} hint="pulls edges in by one pixel." />
        <Check label="thicken strokes 1 px" checked={s.thicken} onChange={(b) => update((x) => void (x.thicken = b))} hint="fixes strokes that are too thin to print." />
        <div className="nl-field">
          <label className="nl-field__label label" htmlFor="speck">remove specks smaller than (in)</label>
          <input
            className="nl-input body"
            id="speck"
            type="number"
            min={0}
            max={0.5}
            step={0.01}
            value={s.speckMinIn}
            onChange={(e) => {
              const n = Number(e.target.value)
              if (e.target.value !== '' && Number.isFinite(n) && n >= 0) update((x) => void (x.speckMinIn = n))
            }}
          />
          <span className="nl-field__help small">= {speckPx} px at {OUTPUT_DPI} dpi</span>
        </div>
        <Check label="mirror (printer usually mirrors; leave off)" checked={s.mirror} onChange={(b) => update((x) => void (x.mirror = b))} />
      </div>

      <div className="report" aria-live="polite">
        <h3 className="label">report</h3>
        {preview.status === 'error' && <Status level="error">{preview.error}</Status>}
        {rep ? (
          <>
            <ul className="plain body">
              <li>removed: {knockoutSummary(rep, s, r.colorName)}.</li>
              <li>specks removed: {fmtInt(rep.specks.islands)} (islands under {fmtIn(s.speckMinIn)} in, counted on the preview).</li>
              <li>halftone dots: {fmtInt(rep.halftoneDots)}.</li>
              <li>semi-transparent pixels after processing: {fmtInt(rep.semiTransparentAfter)}.</li>
            </ul>
            {rep.solid.warn ? (
              <Status level="warn">
                {Math.round(rep.solid.coverage * 100)}% solid (over {Math.round(SOLID_WARN * 100)}%): big solid fills feel like a plastic patch and trap sweat. remedies, in order:
              </Status>
            ) : (
              <Status level="ok">solid coverage {Math.round(rep.solid.coverage * 100)}% (under {Math.round(SOLID_WARN * 100)}%).</Status>
            )}
            {rep.solid.warn && (
              <ol className="small remedies">
                <li>delete non-essential background shapes and borders.</li>
                <li>knock out garment-color areas.</li>
                <li>halftone the fades and shading.</li>
                <li>punch texture or pattern into unavoidable solids (distress).</li>
                <li>keep designs open and thin. heavier fabrics (hoodies, tees 6 oz and up) hide stiffness better than 4 oz tees.</li>
              </ol>
            )}
            {rep.colors.messages.map((m) => (
              <Status key={m} level="warn">{m}</Status>
            ))}
            {rep.messages
              .filter((m) => !rep.colors.messages.includes(m) && !m.startsWith('The design is'))
              .map((m) => (
                <Status key={m} level="warn">{m}</Status>
              ))}
          </>
        ) : (
          preview.status !== 'error' && <p className="small nl-muted">the report appears after the first preview.</p>
        )}
      </div>
    </Section>
  )
}
