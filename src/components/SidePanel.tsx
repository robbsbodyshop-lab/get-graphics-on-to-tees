import type { ReactElement } from 'react'
import GarmentMockup from './GarmentMockup'
import type { GarmentMockupProps, MockupView } from './GarmentMockup'
import { Status } from './ui'
import { useStudio } from './studio'

export function SidePanel(): ReactElement {
  const { r, sz, preview, finish, showGarment, setShowGarment, source, upscaler } = useStudio()
  const p = r.placement
  const view: MockupView = p.side === 'back' ? 'back' : p.side === 'sleeve' ? 'left-sleeve' : 'front'
  const common: Omit<GarmentMockupProps, 'variant'> = {
    garmentType: r.garment.type,
    bodyWidthIn: sz.bodyWidthIn,
    bodyLengthIn: sz.bodyLengthIn,
    colorHex: r.colorHex,
    finish,
    designUrl: preview.url,
    designWIn: sz.effW,
    designHIn: sz.heightIn,
    downIn: sz.downIn,
    offsetIn: p.offsetIn,
    view,
  }
  const flagLevel = sz.flag.level === 'green' ? 'ok' : sz.flag.level === 'amber' ? 'warn' : 'error'
  const rep = preview.report

  return (
    <aside className="side" aria-label="preview and status">
      <div className="side__card flags">
        <h3 className="label">status</h3>
        <div data-testid="preview-status" aria-live="polite" role="status">
          {!source && <Status level="info">upload artwork to see a preview.</Status>}
          {source && preview.status === 'running' && (
            <>
              <Status level="info">updating preview… {preview.stage}</Status>
              <label htmlFor="pv-progress" className="sr-only">preview progress</label>
              <progress id="pv-progress" max={100} value={Math.round(preview.fraction * 100)} />
            </>
          )}
          {source && preview.status === 'ready' && <Status level="ok">preview ready</Status>}
          {source && preview.status === 'error' && <Status level="error">{preview.error}</Status>}
        </div>
        {source ? (
          <Status level={flagLevel} live>
            <strong>source {sz.flag.label.toLowerCase()}.</strong> {sz.flag.detail}
            {sz.flag.level !== 'green' && (
              <>
                {' '}export will {upscaler === 'ai' ? 'upscale it with real-esrgan' : upscaler === 'vectorize' ? 'trace it to vectors' : 'resize it with lanczos'} to 300 dpi (step 6).
              </>
            )}
          </Status>
        ) : (
          <Status level="info">dpi is shown once artwork is loaded.</Status>
        )}
        {rep && preview.status !== 'error' && (
          <>
            <Status level={rep.semiTransparentAfter === 0 ? 'ok' : 'error'}>
              {rep.semiTransparentAfter === 0 ? 'every pixel is fully opaque or fully transparent.' : 'semi-transparent pixels remain.'}
            </Status>
            <Status level={rep.solid.warn ? 'warn' : 'ok'}>
              {rep.solid.warn ? `${Math.round(rep.solid.coverage * 100)}% solid: see the remedies in step 5.` : `solid coverage ${Math.round(rep.solid.coverage * 100)}%.`}
            </Status>
          </>
        )}
      </div>
      <div className="side__card">
        <div className="toggle" role="group" aria-label="preview style">
          <button type="button" className="nl-btn nl-btn--line label" aria-pressed={showGarment} onClick={() => setShowGarment(true)}>show garment</button>
          <button type="button" className="nl-btn nl-btn--line label" aria-pressed={!showGarment} onClick={() => setShowGarment(false)}>show artwork only</button>
        </div>
        {showGarment ? (
          <GarmentMockup {...common} variant="full" />
        ) : (
          <div className="art-only checker">
            {preview.url ? <img src={preview.url} alt="artwork only, on a checkerboard that shows transparency" /> : <p className="small nl-muted">no preview yet.</p>}
          </div>
        )}
        <h3 className="label">seen from 6 feet</h3>
        {showGarment ? (
          <GarmentMockup {...common} variant="distance" />
        ) : (
          <div className="art-only art-only--small checker">{preview.url && <img src={preview.url} alt="artwork only, small, to judge readability from a distance" />}</div>
        )}
      </div>

    </aside>
  )
}
