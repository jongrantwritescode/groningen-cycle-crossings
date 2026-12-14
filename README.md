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

## Deploying

The site goes online at fiets-wijs.nl only after you do the five steps below. You only need to do them once. After that, each time a change reaches the main branch (from Lovable, for example) and GitHub's checks pass, GitHub builds the site and puts it online at https://fiets-wijs.nl, on Cloudflare. The last of GitHub's checks, a step called `deploy` (in the `Check` workflow, `.github/workflows/check.yml`), does this once the others pass. It uploads the site to Cloudflare as a Worker named `fietswijs`. A Worker is a small program that Cloudflare runs on its own servers; this one serves the site. The Lovable site at https://groningen-cycle-crossings.lovable.app stays online as before.

Until the setup is done, GitHub skips the `deploy` step, and the checks still pass. Take these steps in order:

1. **Put the domain on Cloudflare.** Make a free Cloudflare account and add fiets-wijs.nl as a domain, on the Free plan. At the company where you bought the domain (the registrar), replace its nameservers (the servers that tell browsers where to find the domain) with the two that Cloudflare shows. Wait until Cloudflare says that the domain is active, which can take up to a day.
2. **Delete the old records for fiets-wijs.nl and www.** DNS records are the entries that tell browsers which server to use for each name, such as `fiets-wijs.nl` or `www`. In Cloudflare, open fiets-wijs.nl, then DNS → Records. Delete each record whose Type is A, AAAA or CNAME and whose Name is `fiets-wijs.nl` or `www`. Cloudflare copied these records from your old nameservers, and it can't attach the Worker to a name that already has an A, AAAA or CNAME record.
3. **Make an API token**, a password that lets GitHub put the site on your Cloudflare account. In Cloudflare, open My Profile → API Tokens and create a token from the "Edit Cloudflare Workers" template. Under "Zone Resources" (Cloudflare calls a domain a zone), choose fiets-wijs.nl. Copy the token when Cloudflare shows it. Cloudflare shows it only once, and you need it in step 4.
4. **Give GitHub the token and your account ID.** In the repository on GitHub, open Settings → Secrets and variables → Actions. GitHub hides a secret once it's saved, but a variable stays readable, so the token goes in a secret and the account ID in a variable.
   - On the Secrets tab, add a secret named `CLOUDFLARE_API_TOKEN` that holds the token.
   - On the Variables tab, add a variable named `CLOUDFLARE_ACCOUNT_ID` that holds your account ID. It's the long code that follows `dash.cloudflare.com/` in the address bar when you're signed in to Cloudflare.
5. **Deploy.** Run the `Check` workflow by hand (on GitHub, Actions → Check → Run workflow, then the green Run workflow button in the box that opens), or wait for the next change to reach the main branch, for example from Lovable. The first run connects fiets-wijs.nl and www.fiets-wijs.nl to the Worker, and Cloudflare sets up HTTPS for both. When the run shows a green tick, open https://fiets-wijs.nl to check that the site is there.

If the run shows a red cross, open it and read the message under the `deploy` step. If that message is about permission for the domain, go back to My Profile → API Tokens in Cloudflare, edit the token, add one more permission, and choose Zone, DNS and Edit in its three lists. Then run the workflow again, as in step 5.

The Worker uses Cloudflare's free plan for Workers, which is separate from the domain's Free plan in step 1. On it, Cloudflare serves up to 100,000 requests for pages a day. Each page that a visitor opens counts as one request at most, so the site can show at least 100,000 pages a day. That limit doesn't include requests for files, such as the scripts and the junction data. On a day that goes over it, visitors see a Cloudflare error page instead of the site until the count starts again at midnight UTC (1:00 in the Netherlands in winter, 2:00 in summer).

### Street View on fiets-wijs.nl

Street View on fiets-wijs.nl may need a Google Maps key of your own. Unless you add a key of your own, the site on fiets-wijs.nl uses the Google Maps key that Lovable supplies (`VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY`, see "Running it locally"), and that key may work only on Lovable's own web addresses. Without a key that works, the rest of the site still works, but Street View shows only an "Open in Google Maps" link. To check, open a junction on fiets-wijs.nl after step 5 and switch to Street view. If you see only that link, add a key of your own:

1. In the Google Cloud console (console.cloud.google.com), make a project and add a billing account to it (your payment details). Then open APIs & Services → Library, find the Maps JavaScript API and click Enable. Google charges for Street View only after a set number of free views each month; Google's Maps pricing page gives the number.
2. In APIs & Services → Credentials, create an API key. Under "Application restrictions", choose "Websites" and add `https://fiets-wijs.nl/*` and `https://www.fiets-wijs.nl/*`. Under "API restrictions", allow only the Maps JavaScript API.
3. Add the key as a secret named `GOOGLE_MAPS_BROWSER_KEY`, in the same place as the Cloudflare token (step 4 under "Deploying"). Then deploy again, as in step 5 above. From then on, each time GitHub puts the site online, it uses your key instead of the key from Lovable.

Every visitor's browser receives the key, as with any Maps key, so the two web addresses that you added under "Application restrictions" are what stop other sites from using it.

## Data and licences

Street data © OpenStreetMap contributors, available under the Open Database Licence (ODbL). The drawing pop-up shows this credit, as the licence requires. The base map and aerial photos come from PDOK (© Kadaster and Beeldmateriaal Nederland), and address search also uses PDOK.

Fietswijs is a learning aid, not an official source and not legal advice. On the street, always follow the actual signs, lights and road markings.

## Lovable

This repository is connected to [Lovable](https://lovable.dev), an AI tool for building web apps, which also commits changes to it. Commits pushed to the main branch appear in the Lovable editor, so please don't rewrite history that has already been pushed. The live site is at https://groningen-cycle-crossings.lovable.app.
