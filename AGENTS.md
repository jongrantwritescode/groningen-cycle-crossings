<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project rules

- Four tabs in the shared header (`SiteHeader` in `src/components/SiteChrome.tsx`, which also holds the disclaimer footer): two views on `/`, "Planning" at `/plan` and "Resources" at `/resources`. The views on `/`: "Learn the basics" (the six guided steps, default) and "Explore the full map" (`?view=explore`), also reached by finishing or skipping the steps. Why: the owner wants newcomers to learn the basics before the busy map.
- Resources (`src/routes/resources.tsx`) lists outside material from `src/lib/resources.ts`, each link opening the owner's own site in a new tab. Keep the "Third-party materials and no affiliation" notice on that page while it links to anyone, and name each linked organisation in it. Why: the owner is not affiliated with the people linked and wants that said in proper legal wording.
- The look is "Road sign" (option A of the design canvas): Overpass for all text, a sign-blue header, step numbers and step pins shaped like a blue sign with a white inner border (`.sign-tile`), thin 1px borders, soft shadows (`shadow-pop`), and the yellow priority-road diamond (`PriorityDiamond`) on the header counter and the "Remember" boxes. No 2px dark outlines or hard offset shadows. Why: the owner chose it to move the site away from the generic look while keeping it open and friendly.
- Every junction drawing, the six steps included, is generated from real street data, never hand-drawn: `scripts/build_junctions.py` turns an OpenStreetMap download into `public/junctions/<id>.json` (layout in metres), `src/lib/junction-index.json` (map dots) and `public/junctions-minor.json`. Why: the owner wants every drawing to match its real junction, map and street view; re-run the script to refresh or widen the area.
- A step (`src/lib/lessons.ts`) is rule text on top of one real junction: it names the junction row, its own who-goes-first list and `spots` (metres from the centre) for the priority numbers. `LessonModal` renders `JunctionBody` with that text. Step texts must only claim what the data or the place shows. Why: the owner chose real drawings over the old teaching sketches so the map overlay works.
- `src/lib/scene-model.ts` turns that layout into strokes, markings, flows and badges on a 600x600 square; `src/components/JunctionScene.tsx` only renders the model. Why: geometry stays testable and out of JSX.
- `JunctionBody` owns the annotation selection and passes it to both `JunctionScene` views: Markings shows letter badges, Priority shows order numbers; real road markings remain in both. Why: the detail card and map overlay must agree without hiding physical street features.
- `JunctionBody` uses `useOverlayPreferences` and `overlay-preferences.ts` for independent annotation and flow-line switches, restored after hydration and saved only on user changes in local storage; both default on and are passed to both scene views; they never hide physical markings, street names or actors. Why: visitors can simplify overlays without changing the scene or tab selection.
- Local learning progress is stored through `visited-progress.ts` and `useVisitedProgress`, restored only after hydration and written only on explicit visits. Lesson openings record the lesson and its real junction; `JunctionBody` records junction visits from every page. Why: the owner wants local persistence without losing progress on refresh or route changes.
- Cartoon cars and the one yellow "you" bike are `actors` in the scene model, placed on real flow lines heading for the junction and clear of letters and numbers; they show only on the Drawing view (not in stills, not on the map overlay). Why: the owner wanted them back, and on a real map they would read as real traffic.
- The map overlay draws bike space (`bikelane`, `cyclepath`, `fietsstraat` strokes) in red besides moving traffic lines, markings, letters and numbers; other streets are left to the map. Traffic direction is shown only by the animated dashes, with no arrowheads. Why: the owner wants the red bike lanes visible over the map, and finds the moving dashes enough.
- Recorded shark teeth share one renderer in Drawing and Map overlay, fitted as three triangles within the mapped row, above other markings and actors. Why: keep the owner's three-teeth symbol visible in both views.
- Annotation placement in the scene model keeps letter and priority circles clear of painted markings, signals and reserved street text; street text avoids markings and actors avoid text. Why: labels must not obscure features or each other.
- Bike boxes come from `cycleway=asl` nodes in the download (mark type `box`, part `bikebox`), drawn forward from the node in the direction of travel; only a handful are mapped, so texts and galleries must say when a place has none recorded. Why: the owner wants real bike boxes shown, and the data is incomplete.
- Rule texts live in `src/lib/rules.ts`, keyed by part id and junction kind. Why: copy changes never touch drawing code.
- Hover targets in a drawing are lettered (A, B, C). Numbers appear only for the six steps (their sequence) and for the order of priority (who goes first): in the lists and as blue `.scene-order` marks in the drawings (a step's `spots`; otherwise `order` in the scene model, placed only where shark teeth or stop lines say who waits), both coloured by the `--order` token rather than `--primary`. Why: the owner reads numbers as order of priority.
- Drawing colours are `--scene-*` tokens in `src/styles.css`; only the map's dot and line colours in `GroningenMap` are literals, because Leaflet paints them on a canvas, which needs plain values. Step pins on the map are HTML and use `.sign-tile`.
- The maps are Leaflet over PDOK's free BRT-Achtergrondkaart (pastel style) and PDOK aerial photos, with no key; `src/lib/base-map.ts` loads Leaflet in the browser only and holds the tile addresses; its `addControls` puts the zoom buttons and credits (Kadaster, Beeldmateriaal Nederland, OpenStreetMap) on a map in the visitor's language. The junction picker beside the map must always work without the map. Why: the owner moved the maps off Google so each map load costs nothing.
- Keep the OpenStreetMap credit in the drawing pop-up (ODbL requires it).
- The "See more" gallery (`src/components/MoreModal.tsx`) reuses `JunctionScene` with `still` for its pictures; its junctions and difficulty labels are `mainGallery` in `src/lib/junctions.ts`, labelled with words, not numbers. Why: numbers are reserved for priority and the six steps.
- Every pop-up takes an `onBack` and shows the shared `backButton` at its top-left; the page decides where back leads. Why: the owner wants a back arrow in every pop-up.
- Home-page detail and gallery navigation uses `modalHistory` in `src/lib/modal-history.ts`; Back pops the actual visited stack and close clears it. Why: entering a lesson directly must return to its screen, not invent a previous lesson.
- Each step's "See more" examples are `lessonGalleries` in `src/lib/junctions.ts`, keyed by lesson id; `src/lib/__tests__/galleries.spec.ts` checks every gallery has six existing junctions. Why: ids come from the generated data and can vanish when the script is re-run.
- `build_junctions.py` also draws smaller junctions (any meeting of three street arms): listed in `public/junctions-minor.json`, fetched only in the explore view, never bundled and never given a dot. Dotted junctions are clustered first so their ids stay stable. Why: thousands of rows would bloat the bundle and clutter the map.
- A click on the explore map opens `nearestJunction` within reach (about 24 px, at least 40 m); no hit shows `ComingSoonModal`. Why: the owner wants any spot clickable and a "coming soon" where no drawing exists.
- The explore legend is the filter: each row links to `?view=explore&kind=<kind>` and its information button opens the step that teaches that kind (`kindExample` in `src/components/ExplorePanel.tsx`), shown without Next. All explore dots are one size. Why: the owner replaced the starter list with a filtering legend that links to the examples.
- Every `GroningenMap` opens on `CITY_CENTRE` at zoom 13, the planning view, and re-frames only when `autoFit` is enabled and `frame` changes. Only `/plan` enables `autoFit`, to fit a route once both ends are set; both home-page views disable it, preserving zoom and position between steps, Explore and filtering. Why: the owner wants every map to start on the planning view and not zoom on its own.
- The map on `/` has the same size and place as the one on `/plan`: 420 px high above the panel on narrow screens, and on wide screens the window's height, sticky beside the panel. Why: the owner wants the maps on all three tabs the same size.
- `src/lib/maps-loader.ts` is the only loader of the Maps JavaScript API, and only Street view in `src/components/StreetView.tsx` uses it. Street view loads only after the visitor switches to it, and always offers an "Open in Google Maps" link when it cannot show. Why: each panorama is billed, and street view must degrade like the map does.
- `DrawingOrStreetView` renders the full-width view selector and a controls slot directly beneath it; `JunctionBody` supplies the unfilled overlay-switch row. Why: keep modal controls aligned with the drawing column.
- Detail pop-ups switch between Drawing, Map and Street view (`DrawingOrStreetView` in `src/components/StreetView.tsx`). Map covers the drawing's square (same centre, `radius` metres each way, north up), with a switch between the map and an aerial photo, and Street view starts at heading 0. Why: the owner wants all three views comparable and facing north.
- On the map view, `JunctionScene` with `overlay` (no streets, no labels) is portalled into a square in Leaflet's overlay pane, placed on every zoom with the same metres-per-degree constants as `build_junctions.py`. Why: an overlay is only honest when drawing and map share geometry.
- `scripts/build_network.py` turns the same OpenStreetMap download into `public/bike-network.json` (every way a bike may use, typed road / bike lane / cycle path / bicycle street, with one-ways) and `public/bike-layer.json` (bike space only). Both are fetched, never bundled. Why: the planner and the red map layer need the whole city, not junction-sized squares.
- Routes are planned in the browser (`src/lib/route-planner.ts`, shortest path weighted to prefer bike space) and annotated from our own data: stretches by bike space, plus the junction drawings the route passes (`junctionsAlong`). No Google Directions. Why: annotations must come from the same data as the drawings, and planning must work when the map doesn't load.
- `/plan` keeps its two ends in the URL (`from`, `to`: a junction id or `lat,lng`); saved routes store only those ends and a name, in local storage via `src/lib/saved-routes.ts`. Why: the owner asked for local storage for now, so keep storage behind that one module for a later move to accounts.
- `GroningenMap` takes `lines` (drawn as Leaflet polylines under the pins, unclickable) for the citywide red bike layer and for a planned route. Why: one map component serves all three tabs.
- `src/lib/planning-pins.ts` maps all passed junctions to clickable route dots, including plain crossings, and names recorded bike boxes. Why: map annotations must not omit junctions that lack traffic lights or give-way markings.
- `src/lib/address-search.ts` searches PDOK/BAG Groningen addresses on explicit submit; `AddressPicker` ignores stale results and stores chosen coordinates through the existing endpoint URL. Why: address planning stays public without paid Google lookups or a new saved-route format.
- Git ignores `.env`, and the repository has none. Don't commit it again: the Google Maps key for the build on GitHub comes from the secret `GOOGLE_MAPS_BROWSER_KEY` in the `prod` environment. Why: the owner wants keys kept out of the repository.
- `src/server.ts` answers every request for `groningen-cycle-crossings.lovable.app`, Lovable's published copy, with a permanent redirect to the same page on fiets-wijs.nl (`src/lib/old-address-redirect.ts`). It matches that one address only, so Lovable's editor previews on other lovable.app addresses keep working. Why: the owner wants a single site at fiets-wijs.nl, and the Lovable copy has no Google Maps key.
- The `deploy` job in `.github/workflows/check.yml` puts `main` online at fiets-wijs.nl, as the Cloudflare Worker `fietswijs`, after the checks pass. It names the GitHub environment `prod`, which holds its secrets (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` and `GOOGLE_MAPS_BROWSER_KEY`), so no other job can read them. It skips its steps until `prod` has both Cloudflare secrets (a job's `if` can't read secrets, so its first step checks for them). Its setup is the owner's own and is not in the docs; anyone else hosts their own copy. It deploys the build that Lovable already makes (`vite build` writes a Worker to `.output/`), with the name and domains passed to `wrangler deploy`. Don't set them in `vite.config.ts` or in a `wrangler.json` at the root, because Lovable's own build reads both of those. Why: the owner wants the site on their own domain, with Lovable still the editor and still publishing its own copy.

- The site speaks English, Dutch, German, Papiamentu, Simplified Chinese, Romanian, Italian, Turkish, Bulgarian, Spanish, Greek and French, all left to right (no right-to-left languages yet). All visible text goes through `useI18n()` (`src/hooks/use-i18n.tsx`): interface text in `src/lib/i18n/en.ts` (`ui`), and one file per language in `src/lib/i18n/<code>.ts` with the same shape. English rule, step, gallery and resource copy stays in `rules.ts`, `lessons.ts`, `junctions.ts` and `resources.ts`; `en.ts` reads it from there, and translations are keyed by part id, kind, lesson id, gallery id and resource id. `src/lib/i18n/__tests__/translations.spec.ts` checks every language for the same keys, list lengths and `{slots}`. Dutch names (`dutch`) are never translated, and are hidden on the Dutch page when they repeat the label. Why: the owner wants the site in these languages, and a new or changed English text must be translated in every language file.
- The language is chosen in the header (`LanguagePicker` in `SiteChrome.tsx`), kept in local storage by `src/lib/language-preference.ts`, and restored after hydration; the first visit follows the browser's languages. The server renders English. Why: same hydration-safe pattern as the other preferences.
- Text that people read (the site's copy, the README and `docs/`, `roadmap.md`, and issue and pull request text) follows the writing guide in `.claude/rules/writing-style.md`, in the voice that the site already has: friendly and direct, everyday words, "you" for the visitor. Don't rewrite existing copy only to fit the guide. Why: the owner likes the site's voice and wants new text to read as easily.

## Code conventions

These hold for every change, whoever makes it: Lovable, another agent or a person. `npm run lint` and `npm run typecheck` check most of them.

- **Tests sit beside the code that they test**, in a `__tests__/` folder, as `<name>.spec.ts` or `<name>.spec.tsx`. For example, `src/lib/__tests__/route-planner.spec.ts` tests `src/lib/route-planner.ts`. Don't add a central `src/test/` folder. Tests of whole routes go in `src/__tests__/`, because TanStack Start treats every file under `src/routes/` as a route unless its name starts with `-`. The shared test setup is `src/test-setup.ts`.
- **Each type has its own file, in a `types/` folder beside the code that uses it.** For example, `src/lib/types/JunctionData.ts`, and `src/components/types/` for component types. The module that owns a type re-exports it (`export type { JunctionData } from "./types/JunctionData";`), so that other code keeps importing it from that module. A file in `types/` imports the other types that it needs from its own folder. (`custom/no-inline-types`)
- **Every source file has a summary block after its imports**: `/** name - what this file does. */`. (`custom/require-file-summary`)
- **Value imports come first, then a blank line, then the type-only imports.** Write `import type { X }`, not `import { type X }`. (`custom/import-type-blocks`)
- **Don't write `any`, a non-null `!`, `as X` or `@ts-ignore`.** Narrow an `unknown` value with a check, or fix the type where it comes from. `as const` is fine.
- **Don't use magic numbers or magic strings.** A number that has a meaning gets a named `const`. A status or kind string that is compared in more than one place gets a shared `as const` object or a union type.
- **Keep each function's complexity at 15 or below**, and split a function that grows past it.
- **Put `JSON.parse` inside `try`/`catch`.** An effect that sets a timer or adds a listener removes it in its cleanup.
- **Check the scheme of a link or a redirect that is built from data** before it reaches an `href`, `window.open` or `location`. (`custom/no-unvalidated-redirect`)
- **A test must be able to fail**, and a skipped test names the issue that tracks it.
- **A file that a change touches has no lint warnings.** Most of the rules above are warnings, so `eslint .` passes with the warnings that the code already had. `npm run lint:changed` fails when a file that the change adds or edits has any warning, old ones included: when you touch a file, clear its warnings. CI runs it on pull requests.
- **Before you push, run `npm run typecheck`, `npm run lint`, `npm run lint:changed` and `npm test`.** `npm install` sets up a pre-push hook that runs them. Run tests with `vitest run`, never in watch mode.
- These rules don't apply to generated files (`src/components/ui/`, `src/routeTree.gen.ts`) or to the template's plumbing (`src/server.ts`, `src/start.ts`, `src/lib/error-capture.ts`, `src/lib/error-page.ts`, `src/lib/lovable-error-reporting.ts`, `src/lib/utils.ts`, `src/hooks/use-mobile.tsx`). The rules themselves live in `eslint-rules/`.
