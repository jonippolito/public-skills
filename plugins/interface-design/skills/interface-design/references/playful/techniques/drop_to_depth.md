# Drop to depth

Demo: `assets/demos/drop_to_depth.html`

**What it feels like.** You pick a question and travel down to where the answer lies, passing everything in between. An old project is visibly deeper than a new one. Then you reel it back up.

**Use it for** timelines, archives and origin stories, where distance means something: age, depth, distance, scale. Fishing lines, drills, lifts, roots and wells all suit it.

**Avoid it when** the order of things carries no meaning, or when people need to compare answers side by side.

## How it works

1. A tall column sits inside a window that hides the overflow.
2. One number, `hookDepth`, sets the line's length, the hook, the view and anything being carried.
3. One `requestAnimationFrame` loop moves that number with a slow start and end.
4. Longer drops take longer, up to 2.8 seconds, so distance is felt but never drags.

## Adapting it

- Edit `zones` and `finds`. Depths are pixels from the top. Leave around 400 between finds so each one gets the window to itself.
- Put something small to notice between the answers. The journey is the reward.
- The WhichAI original scrolls the real page. If you do that, stop the animation as soon as the visitor touches the wheel, screen or keyboard.

## Awkward cases

- **A new question mid-drop** cancels the running frame and starts from the current depth.
- **"Reel it up" hides itself** when used, so focus returns to the question first. Its space stays reserved so the window doesn't jump.
- **The answer is repeated** in a status line below the window for screen readers. Keep it.

**Phone:** the window scrolls into view when a question is picked. Check that the longest answer fits beside the line.
**Reduced motion:** the view cuts straight to the answer.

**From:** [Opus 5.6 with the design skill, page 5](https://www.whichai.dev/with-design-skill/opus-5.6/5) on WhichAI, a drill through layers of earth.
