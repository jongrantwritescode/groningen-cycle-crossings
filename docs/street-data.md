# Rebuilding the street data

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
