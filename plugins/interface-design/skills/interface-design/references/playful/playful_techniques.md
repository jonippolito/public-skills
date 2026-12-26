# Playful techniques

Interactions for sites that people explore and play with: portfolios, personal sites, experiments, teaching demos and stories. Each has a guide in `techniques/` and a working demo in `assets/demos/`.

## Choosing and building

1. **Work out the content first.** A technique should say something true about the content: depth for age, a map for connections, rooms for sections. If the match is only decorative, pick another.
2. **Choose one main technique per page.** One strong move is memorable. Several compete.
3. **Read its guide, then its demo.** Start from the demo's code, because its awkward cases (such as resizing, interruption, keyboard focus and reduced motion) are already handled.
4. **Read [foundations](foundations.md)** if anything responds to scrolling, or for any new effect. **Read [view transitions](view_transitions.md)** if views or pages change.
5. **Draw something new.** The submarine, the cat, the ferry map and the rest are samples. Take the mechanism and invent a scene from the project's own subject. Drawings may add a few hues to the palette, as [color](../color.md) explains.

## The techniques

| Technique | What happens | Good for | Driven by |
|---|---|---|---|
| [Cutaway camera](techniques/cutaway_camera.md) | A camera glides between the rooms of one big drawing as the text scrolls | A whole small portfolio, an About page, a tour | Scroll picks, then it plays |
| [Scroll constellation](techniques/scroll_constellation.md) | Scattered items drift into named groups as you scroll | An opening scene, showing how varied work connects | Scroll, both directions, CSS only |
| [Drop to depth](techniques/drop_to_depth.md) | Picking a question drops a line past everything above the answer | Timelines, archives, FAQs with a sense of distance | Click |
| [Unfolding sentence](techniques/unfolding_sentence.md) | Phrases in one big sentence open up and the words slide over | A short bio, an intro, a page with little content | Click |
| [Self-sorting pile](techniques/self_sorting_pile.md) | A messy pile of cards sorts itself several ways | Project indexes, collections, anything with categories | Click and drag |
| [Route map](techniques/route_map.md) | A route draws itself between stops on a map | Navigation, showing how pieces of work relate | Click |
| [Pop-up book](techniques/pop_up_book.md) | A page turns and a paper scene springs up | A story in a few scenes, a small set of projects | Click |
| [Poke the drawing](techniques/poke_the_drawing.md) | Parts of a creature wobble and answer back | A hero drawing, a 404 or contact page, a hidden toy | Click |
| [Spill reveal](techniques/spill_reveal.md) | Another world spreads from the point you clicked | Theme switches, day and night, before and after | Click, view transition |
| [Growing card](techniques/growing_card.md) | A card grows into its page while the others tumble away | Project index in a single-page site | Click, view transition |
| [Traveling companion](techniques/traveling_companion.md) | A character leaps from page to page as you navigate | Any small site of separate pages | Links, view transition |

A traveling companion or growing card can sit alongside one other technique, because it only plays between views.

If nothing fits, [reference sites](reference_sites.md) describes 12 real sites to borrow from, and lists ideas not built yet.
