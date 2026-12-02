// Fictitious data only. No production data.
const DEMO_ROWS = [
  {
    "channel": "paid",
    "date": "2026-01-01",
    "entity": "Demo campaign A",
    "impressions": 1000,
    "clicks": 40,
    "spendCents": 2000,
    "leads": 4
  },
  {
    "channel": "paid",
    "date": "2026-01-02",
    "entity": "Demo campaign A",
    "impressions": 3000,
    "clicks": 60,
    "spendCents": 3000,
    "leads": 6
  },
  {
    "channel": "organic",
    "date": "2026-01-01",
    "entity": "Demo profile A",
    "impressions": 600,
    "engagements": 60,
    "posts": 2,
    "target": 50
  },
  {
    "channel": "organic",
    "date": "2026-01-02",
    "entity": "Demo profile A",
    "impressions": 900,
    "engagements": 90,
    "posts": 1,
    "target": null
  },
  {
    "channel": "organic",
    "date": "2026-01-02",
    "entity": "Demo profile B",
    "impressions": 0,
    "engagements": 0,
    "posts": 0,
    "target": 0
  },
  {
    "channel": "paid",
    "date": "2026-01-01",
    "entity": "Demo campaign A",
    "impressions": 1000,
    "clicks": 40,
    "spendCents": 2000,
    "leads": 4
  },
  {
    "channel": "paid",
    "date": "2026-01-02",
    "entity": "Invalid synthetic record",
    "impressions": 3000,
    "clicks": -1,
    "spendCents": 3000,
    "leads": 6
  }
];
if (typeof module !== "undefined" && module.exports) module.exports = DEMO_ROWS;
