# Reference sites

Twelve sites gathered on 24 December 2026. The notes come from site text and from what others wrote, not from watching the animations run, so look at a site before promising that an effect works a certain way. Difficulty is Claude's estimate for a plain-code version.

## Portfolios

| Site | The idea | Plain-code version | Difficulty |
|---|---|---|---|
| [Diego Sevilla](https://diegosevilla.dev/interests) | A flat landscape whose layers slide at different speeds | Four or five SVG hills, each with its own scroll speed | Plain code works well |
| [Robby Leonardi](http://www.rleonardi.com/interactive-resume/) | A CV you play like a platform game; enemies turn out to be charts. May no longer load | One very wide drawing that slides sideways; swap leg drawings on a timer | Plain code works well |
| [Dave Holloway](https://daveholloway.uk) | Small toys hidden in a normal portfolio | One inline SVG per toy, each with a few lines of script | Plain code works well |
| [Kigo Studio](https://kigo.studio) | Animated calligraphy, drifting petals, one sideways story | A small canvas for petals; an SVG line that draws itself | Plain code works well |
| [Luke Baffait](https://www.lukebaffait.fr) | The gaps between sections become transitions | `clip-path` or sliding strips | Plain code, simplified |
| [ITom](https://itomdev.com) | A pencil-sketched corridor with doors into rooms | Flat drawings on planes with CSS perspective | Plain code, simplified |
| [Mango in Space](https://nonsense-that-works-despite-all-known-laws-of-logic.mango-media.eu/) | Projects orbit as planets | A flat orbiting menu in SVG | Full version needs a 3D library |
| [Maxime Guillon](https://www.maximeguillon.com/) | Scrolling carries you inside a house on an island | See [cutaway camera](techniques/cutaway_camera.md) | Full version needs a 3D library |

## Stories

| Site | The idea | Plain-code version | Difficulty |
|---|---|---|---|
| [Space Elevator](https://neal.fun/space-elevator/) | You scroll up, from birds to orbit | A tall page that starts at the bottom, a changing sky, drawings placed by height | Plain code works well |
| [If the Moon Were Only 1 Pixel](https://www.joshworth.com/dev/pixelspace/pixelspace_solarsystem.html) | A solar system to scale, mostly empty, with dry jokes | A very wide page with a few circles and well-timed text | Plain code works well |
| [Ponpon Mania](https://ponpon-mania.com/about) | A comic with drawings you can knock around | Sliding, pinned panels; bumping needs a small physics library | Plain code, simplified |
| [The Boat](https://www.sbs.com.au/theboat/) | Ink drawings sway with scroll, for a serious story | Panels that sway with scroll, layered rain and sound | Plain code, simplified |

## Ideas not built yet

Candidates for new techniques, all scroll-driven:

- **A walk through the work.** A character crosses one long landscape and each project is a place on the way. From Robby Leonardi and Diego Sevilla.
- **A climb with surprises.** You scroll upward past odd things at different heights. From Space Elevator.
- **A comic about you.** Panels slide in and the characters react to being poked. From Ponpon Mania and The Boat.
