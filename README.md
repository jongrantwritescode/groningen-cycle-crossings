# Groningen Cycle Crossings (Fietswijs)

Fietswijs is a website that teaches the Dutch rules for cycling through junctions, using real junctions in Groningen. Every junction drawing is generated from street data in OpenStreetMap, so each drawing matches its real place on the map and in street view. The site is a React app built with TanStack Start, and it also plans bike routes in the browser from the same street data.

## What the site does

The site has four tabs:

- **Learn the basics** (`/`): six guided steps. Each step explains one rule, using the drawing of one real junction. For example, one step explains who goes first at shark teeth (a row of painted triangles that means "give way"). Each step also has a "See more" gallery: pictures of six other real junctions that show the same rule. A further gallery shows six harder junctions.
- **Explore the full map** (`/?view=explore`): a map of Groningen with a dot for each of the main junctions. The smaller junctions have drawings but no dot (see "Rebuilding the street data"). A click near any junction opens its drawing. The legend filters the dots by kind of junction.
- **Planning** (`/plan`): plans a bike route between two junctions or addresses and lists the bike lanes and the junction drawings along the way. Routes can be saved in the browser.
- **Resources** (`/resources`): links to outside material about cycling in the Netherlands.

Each junction opens in a pop-up with three views of the same square area around the junction: a drawing, a map or aerial photo with the drawing laid over it, and Google Street View, which starts facing north. The drawing shows road markings, traffic flow, and numbers that show who goes first.

The site is in twelve languages: English, Dutch, German, Papiamentu, Simplified Chinese, Romanian, Italian, Turkish, Bulgarian, Spanish, Greek and French.

## Running it locally

You need Node.js and npm.

```sh
npm install
npm run dev
```

Other scripts:

| Command           | What it does                     |
| ----------------- | -------------------------------- |
| `npm run build`   | Builds the site for production   |
| `npm run preview` | Serves the production build      |
| `npm test`        | Runs the tests once, with Vitest |
| `npm run lint`    | Checks the code with ESLint      |
| `npm run format`  | Formats the code with Prettier   |

The maps need no key. They use Leaflet with the free base map and aerial photos of PDOK, a public map service of the Dutch government. Only Street View needs a key: a browser key for the Google Maps API. The site reads that key from the environment variable `VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY`, for example from a `.env` file. Without the key, Street View shows a link to Google Maps instead, and the rest of the site still works.

## How the code is organised

The main folders are listed below.

- `src/routes/` holds one file for each page (`index.tsx`, `plan.tsx`, `resources.tsx`). TanStack Start turns these files into routes, and it writes `src/routeTree.gen.ts`, which should not be edited by hand.
- `src/components/` holds the pop-ups, the map (`GroningenMap.tsx`), the junction drawing (`JunctionScene.tsx`) and the shared header and footer (`SiteChrome.tsx`).
- `src/lib/` holds the code that isn't a React component:
  - `scene-model.ts` turns a junction's layout into the lines, markings and labels of a drawing;
  - `route-planner.ts` finds routes, preferring bike lanes and cycle paths;
  - `lessons.ts`, `rules.ts`, `junctions.ts` and `resources.ts` hold the English text of the steps, rules, galleries and resources.
- `src/lib/i18n/` holds one file for each language. `en.ts` sets the shape that every other language file must match.
- The tests sit in a `__tests__/` folder beside the code that they test, such as `src/lib/__tests__/`. Among other things, they check that every language file has the same keys as English, and that every gallery points at junctions that exist.
- Each folder keeps its types in a `types/` folder, one type to a file.
- `scripts/` holds the two Python scripts that build the street data (see below).
- `public/` holds the generated street data that the site fetches while it runs. One generated file, `src/lib/junction-index.json`, is bundled with the code instead.

`AGENTS.md` lists the project's design rules in more detail, with the reason for each one.

## Rebuilding the street data

All of the street data comes from one OpenStreetMap download of Groningen. To refresh it:

1. Download the data from an Overpass server (a public service that answers queries on OpenStreetMap data). The query to use is at the top of `scripts/build_junctions.py`. Save the server's response as a JSON file, for example `download.json`.
2. Build the junction drawings:

   ```sh
   python3 scripts/build_junctions.py download.json
   ```

   This writes one file for each junction to `public/junctions/`, the map dots to `src/lib/junction-index.json`, and the smaller junctions, which have a drawing but no dot, to `public/junctions-minor.json`.

3. Build the bike network for the route planner:

   ```sh
   python3 scripts/build_network.py download.json
   ```

   This writes `public/bike-network.json` (every street and path that a bike may use) and `public/bike-layer.json` (only the bike lanes, cycle paths and bicycle streets (streets where bikes have priority and cars are guests), which the map draws in red).

4. Run `npm test`. The gallery tests fail if a junction that a step or gallery names is no longer in the data.

## Data and licences

Street data © OpenStreetMap contributors, available under the Open Database Licence (ODbL). The drawing pop-up shows this credit, as the licence requires. The base map and aerial photos come from PDOK (© Kadaster and Beeldmateriaal Nederland), and address search also uses PDOK.

Fietswijs is a learning aid, not an official source and not legal advice. On the street, always follow the actual signs, lights and road markings.

## Lovable

This repository is connected to [Lovable](https://lovable.dev), an AI tool for building web apps, which also commits changes to it. Commits pushed to the main branch appear in the Lovable editor, so please don't rewrite history that has already been pushed. The live site is at https://groningen-cycle-crossings.lovable.app.
