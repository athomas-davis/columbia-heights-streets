# Columbia Heights Street Safety

Crashes, crossings, sidewalks, speed limits, cameras, bike and bus lanes, tickets and planned street work inside ANC 1A. Static files for GitHub Pages.

- **Figures:** `scripts/refresh.js` saves `data/streets.json`, and a short `data/summary.json` that the hub's Street safety page reads. The "Street figures" action runs it every day. Everything comes from DC's map server. No names, plates or case numbers are kept, and ages are saved only as totals.
- **Border streets:** DC pins crashes to the middle of the street, which is also where the ANC's lines run. A crash within 20 meters of a line counts, for every district it touches. The hub and the Public Safety dashboard use the same rule.
- **Crossings:** a crash counts toward a crossing within 36 meters (about 120 feet). DDOT's own lists count every crash toward its nearest corner, however far, so their numbers are higher. For bike crashes at 14th and Irving from 2023 through 2025, that is 12 against 4.
- **Page:** `index.html`, `js/app.js`, `css/app.css`. `node scripts/bundle.js out.html` makes one file.
- **Pictures:** `node scripts/logo.js scripts/letters.json` draws the logo. `node scripts/card.js out.svg` draws the hub's card. Both use `scripts/shapes.js`.

## Kept by hand
- `vision()` in `js/app.js`: the goal, the High Injury Network description and the four report summaries under "Is DC keeping its promise?" Each has its source and date. The street table, the counts and the map layer update every day.
- `SPELL` and `NEXT` in `js/app.js`: a misspelled commissioner name on DC's map, and the members whose terms start January 2, 2027.
- The note about the stop sign camera at 13th and Girard streets, which shows only while its tickets are in the totals.
