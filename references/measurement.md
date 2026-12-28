# Measure a layout change

Use [measure-ui.mjs](../scripts/measure-ui.mjs) when an edge looks off, a button seems hard to tap, or an action moves while content loads. The module has no dependencies. It reads geometry in the current document without changing the page, making network requests, or collecting text, field values or URLs.

## Does the action move during loading?

This Playwright example assumes a test page you are authorized to inspect. Adjust the import relative to your test file and replace the example selectors with yours. Have the test fixture delay the response until you take the first reading.

```js
import { measureUI, compareAnchors } from './scripts/measure-ui.mjs'

const anchors = { action: '[data-test="primary"]', list: 'main > ul' }
await page.locator('[aria-busy="true"]').first().waitFor()
const before = await page.evaluate(measureUI, anchors)

// Release the delayed response in your test fixture here.
await page.locator('[data-test="loaded"]').waitFor()
await page.evaluate(() => document.fonts.ready.then(() => true))
const after = await page.evaluate(measureUI, anchors)
console.log(compareAnchors(before, after), after.pageOverflowX, after.smallTargets)
```

- **changed** means an edge or dimension in the reported delta moved more than one CSS pixel by default. Pass 0 as the third argument for a stricter comparison. A positive `top` means the target moved down. A list can grow as results arrive. A button under someone's finger should stay put.
- **stable** means each measured delta stayed within tolerance. Watch the transition at reduced speed too. Two samples can miss a jump in the middle.
- **unmatched** means a selector found zero or several visible boxes in at least one sample. Choose a unique anchor for the same control in both states. The helper requires matching viewport dimensions and scroll positions.
- **smallCount** counts possible tap targets under 44 CSS pixels in either dimension. `smallTargets` includes the first 20 with their positions. Check the actual hit area, including any associated label, on a phone. Inspect overlays, frames and shadow roots separately. This check alone cannot establish accessibility.

## Do the amounts line up?

Run `await page.evaluate(measureUI, { prices: '.price', rows: '.order' })`. Compare the `right` edges in `groups.prices` and the gap from one row's bottom to the next row's top. Only compare equivalent rows in the same column.

An element's `overflowX` can reflect deliberate scrolling or truncated text. `pageOverflowX` measures excess width across the whole document. Check for content clipped by CSS even when the value is zero.

Report the viewport, the event and the effect. For example, “At 390 px wide, Save moved down 32 px when the photo loaded. Reserving the photo's height kept Save in place.”
