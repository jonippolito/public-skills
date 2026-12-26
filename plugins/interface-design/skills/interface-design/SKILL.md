---
name: interface-design
description: Jon Ippolito's guidelines for designing interfaces, mostly for the web but also for mobile and other screens. Covers color palettes, code conventions, typography, avoiding design that looks AI-generated, and a collection of playful scroll, click and view-transition techniques with working demos. Use it whenever someone is designing, building, restyling or critiquing a website, page, app, prototype, portfolio, dashboard, slide or any other interface, asks for ideas or feedback on one, or writes HTML, CSS or JavaScript, even without mentioning guidelines. Also use it for choosing colors or fonts, for scrollytelling, scroll animation, page transitions, animated SVG and interactive illustration, when a design looks generic or AI-made, and to add to or change this collection.
---

# Interface design

Guidelines by Jon Ippolito, for Jon and Jon's students. They cover every interface, not only playful ones. Most of the advice on color, type and AI tells applies to any screen. The code conventions and demos are for the web.

## When guidelines pull in different directions

Follow the first of these that applies:

1. What the person asks for in this project, including an assignment's own rules.
2. That people can read and use it: legible text, keyboard access, phones, reduced motion.
3. The code conventions.
4. The AI tells. Break one only for a reason that comes from the content.
5. The color and type guidance.
6. Playfulness. Use it where people have come to explore. A form, a reference page or a tool should mostly get out of the way.

## Designing or building something

1. **Work out what the content is and what people come to do.** Find one decision that would only make sense for this subject, and build around it.
2. **Read [avoid AI design tells](references/avoid_ai_design_tells.md)** before planning the layout.
3. **Choose colors with [color](references/color.md).** By default, vary one hue and add a split-opposite accent. Start from `assets/palette_template.html`.
4. **Choose type with [typography](references/typography.md):** an expressive heading face picked for this project.
5. **If it should invite exploration, read [playful techniques](references/playful/playful_techniques.md)** and pick one.
6. **Read [code conventions](references/code_conventions.md) before writing any code.** They cover naming, spacing, colors, settings and browser support, and differ from common defaults.
7. **Check it** against the list below.

For a phone app or another kind of screen, use steps 1 to 4, then follow that platform's own conventions for navigation, controls and touch sizes. There is no guidance here yet for specific platforms, so say when you are relying on general knowledge.

## Checks before calling it done

Run the page in a browser if you have one. If you don't, say it is untested.

- **AI tells:** go through the list once more, and name anything kept on purpose.
- **Contrast:** text reaches 4.5:1, or uses something like `text-shadow` and has been checked by eye.
- **Phone:** at 375px wide, nothing scrolls sideways and labels stay on screen.
- **Keyboard:** every control works, shows focus, and keeps focus after the page changes.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, all the content is reachable and nothing glides, pins or drifts.
- **Interruption:** clicking again mid-animation or resizing the window doesn't break anything.
- **Code:** no hex colors, no abbreviated names, no empty lines, settings at the top.
- **Warnings given:** recent browser features, and any glow or frosted glass.

## Working with students

If someone is learning, or the work is for a class, explain the choice behind a suggestion as well as making it, and point to the page it comes from. When an exercise asks them to fill something in or find an answer, help them work it out before giving it. An instructor's rules for the assignment, including rules about using AI, come first.

## Critiquing a design

Lead with what works and the one change that would help most. Refer to the AI tells by number. Suggest something specific to the subject in place of each problem, and separate rules from matters of taste.

## Changing the collection

To add a technique or change a guideline, follow [adding to the collection](references/adding_to_the_collection.md). If a project produces an effect worth keeping, suggest adding it, once.

## License

© 2026 Jon Ippolito. The written guides are [CC BY-SA 4.0](LICENSE-CC-BY-SA-4.0). The code in `assets/` and the code samples in the guides are [MIT](LICENSE-MIT), so keep the copyright comment when a project is built from a demo.
