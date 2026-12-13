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

- Lesson content (junctions, coordinates, hover texts) lives in `src/lib/intersections.ts`; drawings only reference part ids from it. Why: copy changes never touch SVG code.
- Each junction drawing is a scene in `src/components/scenes/index.tsx`, built from `primitives.tsx` on a 600x600 viewBox; hoverable regions use `<Part id at>`. Why: one interaction model for every drawing.
- Drawing colours are `--scene-*` tokens in `src/styles.css`. Why: scenes stay themeable; only the Google Maps pin colours are literals, because the Maps API needs plain values.
- Junction coordinates are geocoded once through the Google Maps connector and stored in the data file, never geocoded on page view.
- The map uses the Maps JavaScript API loaded by script tag with the managed browser key; the junction list beside it must always work without the map.
