# Groningen Cycle Crossings (Fietswijs)

Fietswijs is a website that teaches the Dutch rules for cycling through junctions, using real junctions in Groningen. Every junction drawing is generated from street data in OpenStreetMap, so each drawing matches its real place on the map and in street view. The site is a React app built with TanStack Start, and it also plans bike routes in the browser from the same street data.

## What the site does

The site has four tabs:

- **Learn the basics** (`/`): six guided steps. Each step explains one rule, using the drawing of one real junction. For example, one step explains who goes first at shark teeth (a row of painted triangles that means "give way"). Each step also has a "See more" gallery: pictures of six other real junctions that show the same rule. A further gallery shows six harder junctions.
- **Explore the full map** (`/?view=explore`): a map of Groningen with a dot for each of the main junctions. The smaller junctions have drawings but no dot (see [Rebuilding the street data](docs/street-data.md)). A click near any junction opens its drawing. The legend filters the dots by kind of junction.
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

The maps need no key. They use Leaflet with the free base map and aerial photos of PDOK, a public map service of the Dutch government. Only Street View needs a key: a browser key for the Google Maps API. The site reads that key from the environment variable `VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY`, for example from a `.env` file. Git ignores `.env`, so a key that you put there stays on your own computer. Without the key, Street View shows a link to Google Maps instead, and the rest of the site still works.

## More documentation

- [How the code is organised](docs/code-organisation.md)
- [Rebuilding the street data](docs/street-data.md)
- [Data and licences](docs/data-and-licences.md)
