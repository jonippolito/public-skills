# View transitions

The browser takes a picture of the old view, you change the page, and it animates from the old picture to the new one. Anything with the same `view-transition-name` before and after is treated as one thing that moved. Read this before using view transitions in any project.

## Which kind

| The site | Use | Demo |
|---|---|---|
| Changes views in one page with JavaScript | `document.startViewTransition()` | [Growing card](techniques/growing_card.md) |
| Separate HTML pages with ordinary links | `@view-transition { navigation: auto }` in the CSS of both pages. No script needed | [Traveling companion](techniques/traveling_companion.md) |
| Stays on one view but changes its look | `document.startViewTransition()` around the change | [Spill reveal](techniques/spill_reveal.md) |

For a small portfolio, prefer separate pages. Links, Back, bookmarks and scroll position work without any code, and the transition is an extra on top.

## Support, checked 25 December 2026

- **Within one page:** in all the major browsers since October 2025. [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition)
- **Types**, used to change direction: all four since January 2026.
- **Between pages:** Chrome and Edge 126, Safari 18.2, and Firefox 162, released 8 December 2026. [Web features explorer](https://web-platform-dx.github.io/web-features-explorer/features/cross-document-view-transitions/)

Warn the user about the last one. Firefox support between pages is new, so many visitors won't have it yet. They get an ordinary page change. Never put anything needed inside a transition.

## Making them interesting

The default is a cross-fade. These ideas go further:

- **Something travels.** A character, vehicle or object appears on every page in a different place, and moves between them.
- **Everything else reacts.** Give the things that are leaving their own names, so they can scatter, fall or make room.
- **Movement inside movement.** `::view-transition-group(x)` carries the thing in a straight line. Animate `::view-transition-image-pair(x)` as well for a hop, spin or wobble.
- **Direction means something.** Later pages arrive from the right and earlier ones from the left. Going deeper could move down.
- **The new view is a shape.** Turn the default animation off and open `::view-transition-new(x)` with `clip-path`.

Name a few things that matter. If everything moves, nothing is followed.

## Rules that catch people out

- **Names must be unique among visible elements.** Two visible elements with the same name cancel the whole transition. Hidden ones (`display: none`) don't count, so a card and its page can share a name when only one is ever shown.
- **Style several at once** with `view-transition-class`, then `::view-transition-group(.class)`.
- **Entering and leaving:** `::view-transition-new(x):only-child` matches something that has just appeared, and `::view-transition-old(x):only-child` something that has gone.
- **Clicks are blocked** while it runs, because the pictures cover the page. `::view-transition { pointer-events: none }` lets clicks through, but the named elements themselves still can't be clicked. Listen on a parent. Keep transitions under about 0.7 seconds in any case.
- **A second transition cuts the first short.** The page ends up right, but the first one's `ready` promise rejects, so catch it.
- **Named elements are flattened into a picture** and lifted out of their parent, so `overflow: hidden` on the parent no longer clips them.
- **The whole page cross-fades by default.** Set `:root { view-transition-name: none }` to animate only a part.

### In one page

- Let the address decide what is shown, so Back, reload and shared links work.
- If `popstate` has `hasUAVisualTransition`, the browser has already animated a swipe. Skip yours.
- Move keyboard focus to the new view's heading, and back to the link it came from on return.

### Between pages

- Both pages need the CSS rule, and both must be on the same origin.
- It runs for links and Back, but not for typed addresses or reloads.
- Chrome skips it if the next page takes more than four seconds.
- To change the animation by destination, listen for `pagereveal` in a plain script in the head. A module or deferred script is too late.
- Pages opened by double-clicking the file don't animate. Use a local server, such as Live Server in VS Code or `python3 -m http.server`.
- [Chrome's guide](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document) covers the rest.

## Reduced motion

Within one page, skip `startViewTransition` and make the change directly. Between pages, put the rule inside a media query:

```css
@media (prefers-reduced-motion: no-preference) {
  @view-transition { navigation: auto; }
}
```
