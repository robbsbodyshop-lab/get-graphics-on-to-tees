The closing band: columns of mono links on the inverse ground, then the name and one legal line.

## When to use

Once, at the bottom of every page. It is the page's only dark band unless a callout above it is also inverse.

## You provide

- Up to four columns, each a muted head and three to five links.
- The name `noslabz` in plain type and a legal line. Unknown details are bracketed placeholders.
- Always the class `nl-on-inverse` on the footer.

## Markup

```html
<footer class="nl-footer nl-on-inverse">
  <div class="nl-footer__cols">
    <ul class="nl-footer__col">
      <li class="nl-footer__head spec">modules</li>
      <li><a class="label" href="#nl-01">nl-01 operations</a></li>
      <li><a class="label" href="#nl-02">nl-02 engagement</a></li>
      <li><a class="label" href="#nl-03">nl-03 software</a></li>
      <li><a class="label" href="#nl-04">nl-04 data</a></li>
    </ul>
    <ul class="nl-footer__col">
      <li class="nl-footer__head spec">lab</li>
      <li><a class="label" href="#datasheet">datasheet</a></li>
      <li><a class="label" href="#contact">book a call</a></li>
    </ul>
    <ul class="nl-footer__col">
      <li class="nl-footer__head spec">contact</li>
      <li><span class="label">[contact email]</span></li>
    </ul>
  </div>
  <div class="nl-footer__base">
    <p class="nl-bar__name lead">noslabz</p>
    <p class="small nl-muted">© [year] [legal entity]. nursing operations, engineered.</p>
  </div>
</footer>
```

Links show no underline until hover. The base row sits under a 1px `hairline-inverse` line. The name reuses `.nl-bar__name`.

## Do

- Repeat the page's one action as a plain link, not a button.
- Leave a column out when there is nothing true to put in it.

## Don't

- Don't add social icons; there is no icon set. Name a channel in words if one exists.
- Don't use `signal` in the footer.
- Don't put a form in the footer; link to the contact section.
