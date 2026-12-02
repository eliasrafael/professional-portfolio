# Offline Marketing BI demonstration

[Case](../README.md) · [Metric definitions](../data-contract.md)

This independent example uses entirely synthetic data. It requires no API keys, client records, network access or external libraries.

1. Download the demo folder from the repository (or clone the portfolio after public release).
2. Open `index.html` in a modern browser.
3. Filter by day and inspect the paid, organic and data-quality metrics.

Optional local logic tests (Node.js installed):

```sh
node metrics.test.js
```

Validation performed during preparation: 11 assertions executed successfully in a JavaScript isolate using the same calculation function, fixture and assertion code stored here. Node CLI execution and browser visual interaction were not independently tested during this review.

The synthetic all-days result is 5 accepted rows, 1 duplicate, 1 rejected row, 2.5% paid CTR, EUR 5 CPL, and 120% organic target attainment on eligible rows. These are demo outputs only, not client outcomes.
