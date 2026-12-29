Form controls: a labelled input or textarea with help and error lines, a checkbox, and a joined input-and-button row.

## When to use

For the contact form at the end of a landing page, and any short form. Keep a form to the fields that are needed to reply.

## You provide

- A visible label for every control, in `label`, tied with `for` and `id`.
- Optional help in `small`. An error line in `small` that starts with `error:` and says what to change.
- On an invalid control, `aria-invalid="true"` and `aria-describedby` pointing at the error line.

## Markup

```html
<div class="nl-field">
  <label class="nl-field__label label" for="email">work email</label>
  <input class="nl-input" id="email" type="email" autocomplete="email">
  <p class="nl-field__help small">we reply to this address.</p>
</div>

<div class="nl-field nl-field--error">
  <label class="nl-field__label label" for="email-2">work email</label>
  <input class="nl-input" id="email-2" type="email" aria-invalid="true" aria-describedby="email-2-error">
  <p class="nl-field__error small" id="email-2-error">error: enter a work email address.</p>
</div>

<div class="nl-field">
  <label class="nl-field__label label" for="brief">what should we build</label>
  <textarea class="nl-textarea" id="brief"></textarea>
</div>

<label class="nl-check label"><input type="checkbox"> send me the datasheet</label>

<div class="nl-field">
  <label class="nl-field__label label" for="pilot-email">work email</label>
  <div class="nl-signup">
    <input class="nl-input" id="pilot-email" type="email" autocomplete="email">
    <button class="nl-btn label">request a pilot</button>
  </div>
</div>
```

Controls are `control` tall with a 1px `ink` border on `panel`; a textarea starts at three times that. The error border is `stroke-bold` in `danger`. In `.nl-signup` the input and the button share one edge.

## Do

- Stack fields in one column with a `space-6` gap.
- Keep the label visible while the person types.

## Don't

- Don't use a placeholder as the label.
- Don't mark an error with color alone; the word `error:` is required.
- Don't ask for patient information in any field.
