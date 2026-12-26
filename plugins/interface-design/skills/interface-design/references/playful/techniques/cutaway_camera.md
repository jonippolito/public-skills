# Cutaway camera

Demo: `assets/demos/cutaway_camera.html`

**What it feels like.** The picture stays put while the words scroll. When a new paragraph arrives, the camera glides to its room and the other lights go out. Scrolling only picks the room. The glide runs by itself in just over a second, so it stays smooth however roughly someone scrolls.

**Use it for** a small site with three to six sections that belong in one place, such as About, Now, Projects and Contact. Houses, ships, trees, suitcases and machines all cut away well.

**Avoid it when** there are more than about six stops, when sections are long to read, or when there is no time to draw. Most of the effort is the drawing.

## How it works

1. A two-column grid: text steps on one side, a sticky stage holding one large SVG on the other.
2. Each step carries `data-frame="x y width height"`, the part of the drawing to frame.
3. An `IntersectionObserver` line 60% down the screen notices the current step.
4. `aimCamera()` turns the rectangle into one `translate` and `scale` on the camera group, and a CSS transition animates it.
5. Every room has a dark cover that fades in when the room isn't current, and small details that appear after the camera lands.

## Adapting it

- Add a room: draw a `<a class="room" data-room="name" href="#name">` ending with a `.cover` path in the shape of the room, then add a step whose `id` matches.
- Draw detail for the close-up. A room fills the stage, so shapes that look fine in the wide view can look empty.
- Keep rooms close to the same proportions, or the zoom level will jump.

## Awkward cases

- **Resizing** must re-aim without gliding. The `gliding` class is removed first.
- **Clicking a room** scrolls to its text rather than moving the camera directly, so the two never disagree.
- **Rooms are skipped by the keyboard**, because the links in the first step do the same job. Keep them, or an equivalent menu.
- **Why it uses a script:** CSS can tie a camera to the scroll position, but running a move at its own speed when a step arrives isn't possible in all four browsers yet.

**Phone:** the stage becomes the top half of the screen and the text scrolls under it.
**Reduced motion:** the camera cuts between rooms.

**From:** [Opus 5.6 with the design skill, page 4](https://www.whichai.dev/with-design-skill/opus-5.6/4) on WhichAI, a house at night.
