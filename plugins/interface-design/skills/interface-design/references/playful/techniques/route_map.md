# Route map

Demo: `assets/demos/route_map.html`

**What it feels like.** The site map is a transit map. Pick any stop and the line draws itself from where you are. Moving between pages becomes a small trip, and changing lines hints that two pieces of work are related.

**Use it for** navigation on a site people wander around, or to show how projects, themes or places connect. Eight to 15 stops.

**Avoid it when** the links between things would be invented. People do read meaning into the lines.

## How it works

1. `stops` holds positions. `stretches` holds which stops join, on which line, with an SVG path.
2. A breadth-first search finds the route with the fewest stops.
3. Each stretch is a path with one dash as long as itself. Sliding the dash offset to zero draws it.
4. Each stretch waits for the one before it to finish. Speed is constant, 5 ms per unit of length.
5. The route is also written out as a list beside the map.

## Adapting it

- Each path must run from the stretch's first stop to its second. Traveling the other way uses a negative offset, so you don't need a second path.
- Keep to horizontal, vertical and 45 degree lines. That is what makes it read as a transit map.
- Change the vehicle and the setting: ferries, a tram, ants, a thread through beads.
- For real navigation, make the stops links and let the line finish, or nearly finish, before the page changes. Keep that under about a second.

## Awkward cases

- **SVG groups aren't buttons.** They need `role="button"`, `tabindex` and handling for Enter and Space, all in the demo.
- **Small dots are hard to tap**, so each stop has an invisible larger circle.
- **Label positions** are set by hand per stop. Check that none sit on a line.

**Phone:** the written route moves under the map, and labels are set larger to make up for the smaller drawing.
**Reduced motion:** the route appears complete.

**From** two WhichAI pages with the design skill: [Opus 5.6, page 3](https://www.whichai.dev/with-design-skill/opus-5.6/3) and [Sonnet 5.6, page 1](https://www.whichai.dev/with-design-skill/sonnet-5.6/1).
