# Columbia Heights Street Safety

Crashes, crossings, sidewalks, speed limits, cameras, bike and bus lanes, tickets and planned street work inside ANC 1A. Static files for GitHub Pages.

- **Figures:** `scripts/refresh.js` saves `data/streets.json`, and a short `data/summary.json` that the hub's Street safety page reads. The "Street figures" action runs it every day. Everything comes from DC's map server. No names, plates or case numbers are kept, and ages are saved only as totals.
- **Border streets:** DC pins crashes to the middle of the street, which is also where the ANC's lines run. A crash within 20 meters of a line counts, for every district it touches. The hub and the Public Safety dashboard use the same rule.
- **Page:** `index.html`, `js/app.js`, `css/app.css`. `node scripts/bundle.js out.html` makes one file.
- **Pictures:** `node scripts/logo.js scripts/letters.json` draws the logo. `node scripts/card.js out.svg` draws the hub's card. Both use `scripts/shapes.js`.

## Kept by hand
- `SPELL` and `NEXT` in `js/app.js`: a misspelled commissioner name on DC's map, and the members whose terms start January 2, 2027.
- The note about the stop sign camera at 13th and Girard streets, which shows only while its tickets are in the totals.
