A flush grid of cells divided by 1px lines, for the modules, the parts of one module, or a set of screens.

## When to use

For four to eight items of equal rank. The lines between cells are the layout: there are no gutters and no cards.

## You provide

- Per cell: a head (the unit left, one muted word right), a `title`, one or two `small` lines, and optionally a foot link.
- Or an image cell: an `.nl-slot` (or the image) as the cell's only child, flush to its edges.
- At most one color block per grid: put a ground class (`nl-on-signal`, `nl-on-blue`, `nl-on-yellow`, `nl-on-inverse`) on that cell.

## Markup

```html
<div class="nl-grid">
  <article class="nl-cell">
    <div class="nl-cell__head"><span class="spec">nl-01</span><span class="spec nl-muted">operations</span></div>
    <h3 class="nl-cell__title title">operations</h3>
    <p class="nl-cell__body small">staffing models, rounding, throughput.</p>
    <div class="nl-cell__foot"><a class="nl-link label" href="#nl-01">read the datasheet <span class="nl-arrow" aria-hidden="true"></span></a></div>
  </article>
  <article class="nl-cell">
    <div class="nl-cell__head"><span class="spec">nl-02</span><span class="spec nl-muted">engagement</span></div>
    <h3 class="nl-cell__title title">engagement</h3>
    <p class="nl-cell__body small">onboarding, preceptor check-offs, healthy work environment.</p>
  </article>
  <article class="nl-cell nl-cell--wide nl-on-signal">
    <div class="nl-cell__head"><span class="spec">nl-00</span><span class="spec">bench</span></div>
    <h3 class="nl-cell__title title">four modules. one bench.</h3>
  </article>
  <div class="nl-cell">
    <div class="nl-slot"><span class="spec">[screen: nl-04 scorecard]</span></div>
  </div>
</div>
```

Four columns; two under 960px, one under 560px. `.nl-cell--wide` spans two columns. Cells are `panel` unless they carry a ground class.

## Do

- Fill every row: use `--wide` or an image cell to close a gap.
- Keep cell copy to the same length so the row reads as one line of specs.

## Don't

- Don't add gaps, radii or shadows to cells.
- Don't use more than one color block in a grid.
- Don't pad an image cell.
