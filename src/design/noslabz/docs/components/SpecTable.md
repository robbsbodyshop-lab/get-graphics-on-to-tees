The datasheet: a left-aligned, mono list of keys and values under one heavy rule, like a page from an engineering manual.

## When to use

For facts about a module or an engagement: scope, parts, requirements, what is delivered. Use it instead of a feature list or a pricing table.

## You provide

- A head line naming the sheet: `nl-00 · datasheet`.
- Rows of one key and one value. Several values on a row are separated with ` · `.
- Unknown values as bracketed placeholders: `[lead time]`.

## Markup

```html
<dl class="nl-spec">
  <div class="nl-spec__head"><dt class="label">datasheet</dt><dd class="label nl-muted">nl-00 · rev 0.1</dd></div>
  <div class="nl-spec__row"><dt class="spec">modules</dt><dd class="label">nl-01 operations · nl-02 engagement · nl-03 software · nl-04 data</dd></div>
  <div class="nl-spec__row"><dt class="spec">built on</dt><dd class="label">tools the hospital already licenses</dd></div>
  <div class="nl-spec__row"><dt class="spec">handed over</dt><dd class="label">the tool and the manual</dd></div>
  <div class="nl-spec__row"><dt class="spec">lead time</dt><dd class="label">[lead time]</dd></div>
</dl>
```

The head carries a `stroke-bold` rule below it; each row a `stroke-hair` line. Keys are muted, values are in the ground's text color. The key column is a third of the width and never narrower than 10em.

## Do

- Keep keys to one or two words and in the same grammatical form.
- Group long sheets under several heads, each with its own list.

## Don't

- Don't right-align or center values.
- Don't put sentences in a value; link to the copy instead.
- Don't use zebra stripes or a filled header row.
