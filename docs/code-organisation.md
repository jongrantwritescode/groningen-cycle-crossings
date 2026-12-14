# How the code is organised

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
- `scripts/` holds the two Python scripts that build the street data (see [Rebuilding the street data](street-data.md)).
- `public/` holds the generated street data that the site fetches while it runs. One generated file, `src/lib/junction-index.json`, is bundled with the code instead.

[`AGENTS.md`](../AGENTS.md) lists the project's design rules in more detail, with the reason for each one.
