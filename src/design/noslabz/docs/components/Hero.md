The opening section: a figure first, then a left-aligned headline below it, one paragraph, two buttons and a strip of facts.

## When to use

Once, directly under the StatusBar. The figure leads; the headline anchors it from below.

## You provide

- A kicker: an index and a word, `00 — overview`.
- A figure: a schematic, a screen or an object, straight-on. Until it exists, an `.nl-slot` with a caption.
- A headline of three to five words in `display-xl`, at most two lines.
- One `lead` paragraph and at most two buttons.
- Four facts, each a key and a short value. Unknown values are bracketed placeholders.

## Markup

```html
<section class="nl-hero nl-wrap">
  <p class="nl-hero__kicker label">00 — overview</p>
  <div class="nl-hero__figure">
    <div class="nl-slot"><span class="spec">[schematic: four modules on one bench]</span></div>
  </div>
  <h1 class="nl-hero__title display-xl">nursing operations, engineered.</h1>
  <p class="nl-hero__lead lead">we build the tool, then hand you the manual.</p>
  <div class="nl-hero__actions">
    <a class="nl-btn nl-btn--signal nl-btn--lg label" href="#contact">request a pilot</a>
    <a class="nl-btn nl-btn--line nl-btn--lg label" href="#datasheet">read the datasheet</a>
  </div>
  <div class="nl-facts">
    <div class="nl-fact"><div class="spec nl-muted">modules</div><div class="title">4</div></div>
    <div class="nl-fact"><div class="spec nl-muted">revision</div><div class="title">0.1</div></div>
    <div class="nl-fact"><div class="spec nl-muted">lead time</div><div class="title">[lead time]</div></div>
    <div class="nl-fact"><div class="spec nl-muted">contact</div><div class="title">[contact email]</div></div>
  </div>
</section>
```

The figure sits on `panel` with a 1px line at 21:9. The facts strip is four across, two across under 720px.

## Do

- Let the headline state what the lab does, in plain words.
- Keep the figure free of text other than numbered callouts.

## Don't

- Don't center anything.
- Don't put the headline over the figure.
- Don't fill the facts strip with invented numbers; a bracketed placeholder is correct until the fact exists.
