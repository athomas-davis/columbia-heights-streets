# Columbia Heights Street Safety

Crashes, crossings, sidewalks, speed limits, cameras, bike lanes, bus stops, shelters, bus lanes, tickets and planned street work inside ANC 1A. Static files for GitHub Pages.

- **Figures:** `scripts/refresh.js` saves `data/streets.json`, and a short `data/summary.json` that the hub's Street safety page reads. The "Street figures" action runs it every day. Everything comes from DC's map server. No names, plates or case numbers are kept, and ages are saved only as totals.
- **Border streets:** DC pins crashes to the middle of the street, which is also where the ANC's lines run. A crash within 20 meters of a line counts, for every district it touches. The hub and the Public Safety dashboard use the same rule.
- **Crossings:** a crash counts toward its nearest corner, however far, the way DDOT counts. DC's crash records name that corner (`NEARESTINTKEY`), and it matches `INTERSECTIONKEY` in DC's list of corners. When the named corner is at least 40 meters farther than the closest one, or is not on the list, the closest one is used; the action's log says how many. Until December 30, 2026, only crashes within 36 meters counted.
- **Bike lanes:** DC's list says what each side of a street has: protected, buffered (paint only) or plain paint. A street counts as protected only when every lane on it is.
- **Bus stops and shelters:** stops come from Metro's list on Open Data DC. Shelters come from DDOT's own list (`DDOT/Planning`, layer 1), which has no date and is not in the open data catalog. The two match by stop number. A shelter more than 40 meters from its stop, for a stop that is gone, or with no stop number shows on the map as unmatched and is not counted. If either list can't be read, the last good copy stays.
- **Page:** `index.html`, `js/app.js`, `css/app.css`. `node scripts/bundle.js out.html` makes one file.
- **Pictures:** `node scripts/logo.js scripts/letters.json` draws the logo. `node scripts/card.js out.svg` draws the hub's card. Both use `scripts/shapes.js`.

## Kept by hand
- `vision()` in `js/app.js`: the goal, the High Injury Network description and the four report summaries under "Is DC keeping its promise?" Each has its source and date. The street table, the counts and the map layer update every day.
- `SPELL` and `NEXT` in `js/app.js`: a misspelled commissioner name on DC's map, and the members whose terms start January 2, 2027.
- `HOURS` and the bus lane table in `buses()` in `js/app.js`: when each bus lane is in effect, from DDOT's bus lanes page, and DDOT's 2020 description of the 14th Street lane. DC's street records only say that a lane is there, not its hours or whether anything solid protects it. The Columbia Heights Crosstown sentence is by hand too. Both were read December 31, 2026.
- The note about the stop sign camera at 13th and Girard streets, which shows only while its tickets are in the totals.
