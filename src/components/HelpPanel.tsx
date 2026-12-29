import type { ReactElement } from 'react'

export function HelpPanel(): ReactElement {
  return (
    <details className="details help">
      <summary className="label"><span className="nl-arrow" aria-hidden="true" />dtf artwork rules</summary>
      <ul className="rules body">
        <li><strong>300 dpi at final print size.</strong> under 150 is a red flag; 200 to 250 is acceptable only for very large prints seen from a distance.</li>
        <li><strong>png with true transparency, srgb.</strong> the printer's rip converts to cmyk plus white; do not convert to cmyk yourself.</li>
        <li><strong>no semi-transparent pixels.</strong> the rip lays white underbase under any non-zero alpha, so soft edges, glows and shadows print as white halos. use halftone dots instead.</li>
        <li><strong>minimum line and gap: 0.04 to 0.06 in</strong> is safe (0.02 to 0.03 in is risky). <strong>minimum text height: 0.15 to 0.20 in</strong> (0.10 to 0.12 in is risky). light text on dark garments needs to be bigger and bolder.</li>
        <li><strong>delete specks.</strong> tiny floating pieces lift or wash off. distress marks must be coarse.</li>
        <li><strong>trim the canvas</strong> to the art with about 0.1 in margin. on gang sheets keep 0.25 in between designs at minimum; 0.5 in is safer.</li>
        <li><strong>do not mirror.</strong> the printer mirrors the file.</li>
        <li><strong>neon colors print duller.</strong> saturated oranges, blues, greens and magenta shift darker; the app warns but never changes them. keep pure black at 0,0,0 and white at 255,255,255.</li>
        <li><strong>avoid big solids.</strong> more than 70% solid feels like a plastic patch and traps sweat. delete background shapes, knock out garment-color areas, halftone fades, punch texture into solids, keep it open and thin. heavier fabrics hide stiffness better.</li>
        <li><strong>hoodies:</strong> front art stays above the kangaroo pocket seam and off seams. the hood covers the top of a back print, so start lower. zip hoodies get split or left-chest art, not a full front.</li>
        <li><strong>upscalers invent detail.</strong> after upscaling, look at text and logos at 100%.</li>
        <li><strong>order of work:</strong> upscale, color work, knockout, halftone, hard alpha threshold, speck removal, choke, trim, export.</li>
      </ul>
    </details>
  )
}
