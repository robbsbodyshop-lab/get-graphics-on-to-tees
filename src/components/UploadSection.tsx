import { useId, useState } from 'react'
import type { DragEvent, ReactElement } from 'react'
import { Facts, Section, Status, fmtInt } from './ui'
import { useStudio } from './studio'

export function UploadSection(): ReactElement {
  const { source, loading, loadError, loadFile } = useStudio()
  const [over, setOver] = useState(false)
  const hid = useId()

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setOver(false)
    const f = e.dataTransfer.files[0]
    if (f) loadFile(f)
  }
  const a = source?.analysis

  return (
    <Section id="upload" num={1} title="upload" lead="png, jpg, webp or svg. nothing leaves your device.">
      <div
        className={`drop ${over ? 'drop--over' : ''}`}
        onDragOver={(e) => {
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={onDrop}
      >
        <div className={`nl-field ${loadError ? 'nl-field--error' : ''}`}>
          <label className="nl-field__label label" htmlFor={hid}>upload artwork</label>
          <input
            id={hid}
            type="file"
            className="nl-input label file"
            aria-invalid={loadError ? true : undefined}
            aria-describedby={loadError ? `${hid}-error` : undefined}
            accept=".png,.jpg,.jpeg,.webp,.svg,image/png,image/jpeg,image/webp,image/svg+xml"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) loadFile(f)
            }}
          />
          <span className="nl-field__help small">or drop a file anywhere in this box.</span>
        </div>
      </div>
      <div aria-live="polite">
        {loading && <Status level="info">reading the file…</Status>}
        {loadError && <p className="nl-field__error small" id={`${hid}-error`}>error: {loadError}</p>}
      </div>
      {source && a && (
        <div className="stats" aria-live="polite">
          <Facts
            rows={[
              ['file', source.name],
              ['pixel size', `${fmtInt(a.width)} × ${fmtInt(a.height)} px`],
              ['aspect ratio', a.aspectLabel],
              ['alpha channel', a.hasAlpha ? 'yes (has transparent pixels)' : 'no (fully opaque)'],
              ['semi-transparent pixels', fmtInt(a.semiTransparentCount)],
              ['distinct colors', <>{fmtInt(a.distinctColors)} <span className="nl-muted">(32 levels per channel)</span></>],
              ...(source.pngDpi !== null
                ? [['png dpi', <>{source.pngDpi} <span className="nl-muted">(display only)</span></>] as [string, ReactElement]]
                : []),
            ]}
          />
          {source.note && <Status level="info">{source.note}</Status>}
          {a.semiTransparentCount > 0 && (
            <Status level="warn">
              {fmtInt(a.semiTransparentCount)} semi-transparent pixels. the printer lays a white underbase under any pixel that is not fully
              transparent, so soft alpha prints as a white haze. turn on halftone in step 5 to convert soft edges and shadows to dots.
            </Status>
          )}
        </div>
      )}
    </Section>
  )
}
