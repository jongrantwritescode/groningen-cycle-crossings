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

- Junction drawings are generated from real street data, never hand-drawn: `scripts/build_junctions.py` turns an OpenStreetMap download into `public/junctions/<id>.json` (layout in metres) and `src/lib/junction-index.json` (map dots). Why: every drawing must match its real junction; re-run the script to refresh or widen the area.
- `src/lib/scene-model.ts` turns that layout into strokes, markings, flows and badges on a 600x600 square; `src/components/JunctionScene.tsx` only renders the model. Why: geometry stays testable and out of JSX.
- Rule texts live in `src/lib/rules.ts`, keyed by part id and junction kind. Why: copy changes never touch drawing code.
- Hover targets in a drawing are lettered (A, B, C). Numbers appear only in lists ordered by priority (who goes first). Why: the owner reads numbers as order of priority.
- Drawing colours are `--scene-*` tokens in `src/styles.css`; only Google Maps pin colours are literals, because the Maps API needs plain values.
- The map uses the Maps JavaScript API loaded by script tag with the managed browser key; the junction picker beside it must always work without the map.
- Keep the OpenStreetMap credit in the drawing pop-up (ODbL requires it).
