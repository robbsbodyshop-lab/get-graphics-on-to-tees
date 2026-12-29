The top bar: one row that states what this is, its unit and revision, its status, and the one action. It replaces a navbar.

## When to use

At the top of every page, once. For a page with several destinations, add them as `.nl-bar__item` links; don't build a second navigation.

## You provide

- The name `noslabz` as a link home.
- Two to four items, each a muted key and a value: `unit nl-00`, `rev 0.1`.
- One status (a disc and a word) and one button.
- The ground: the bar sits on the page ground by default; put `nl-on-inverse` on it for a dark bar.

## Markup

```html
<header class="nl-bar">
  <a class="nl-bar__name lead" href="/">noslabz</a>
  <span class="nl-bar__item label"><span class="nl-muted">unit</span> nl-00</span>
  <span class="nl-bar__item label"><span class="nl-muted">rev</span> 0.1</span>
  <a class="nl-bar__item label" href="#datasheet">datasheet</a>
  <span class="nl-bar__spacer"></span>
  <span class="nl-status label"><span class="nl-dot nl-dot--signal" aria-hidden="true"></span> [availability]</span>
  <a class="nl-btn label" href="#contact">book a call</a>
</header>
```

`.nl-bar__name` sets the name in plain type (the `lead` size, weight 500). `.nl-bar__spacer` pushes what follows to the right edge. Under 720px the row wraps.

## Do

- Keep it to one row of facts. Every item is something true about the page or the lab.
- Write an unknown status as a placeholder: `[availability]`.

## Don't

- Don't add a logo, a menu icon or a search field.
- Don't put more than one button in the bar.
- Don't make it sticky with a shadow; if it sticks, the bottom line is enough.
