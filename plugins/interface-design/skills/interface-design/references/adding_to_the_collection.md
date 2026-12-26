# Adding to the collection

## Where to make the change

The master copy is the GitHub repository [jonippolito/public-skills](https://github.com/jonippolito/public-skills), in `plugins/interface-design/skills/interface-design`. Installed copies are downloads: edits to them are lost at the next update.

- **In Claude Code or VS Code:** edit a clone of the repository. If it isn't open, ask where the clone is.
- **On claude.ai:** give the user the complete changed files to put in the repository, unless you can write to it yourself.

The repository is public, so leave out private names, contact details and unpublished student work. Once a change is pushed to `main`, installed copies can update to it. The repository's `README.md` explains how. Leave `version` out of `plugin.json`, because without it every commit counts as an update.

## Adding a technique

1. Write the demo first: `assets/demos/<name>.html`. Follow `code_conventions.md` and `color.md`. One self-contained file that opens by double-clicking, with settings at the top, and sample text that is clearly sample text. Copy the comment with the copyright and license from an existing demo. If the technique needs several pages, use a folder of that name.
2. Test it at desktop size, at 375px wide and with reduced motion. Use the checks in `SKILL.md`.
3. Write `references/playful/techniques/<name>.md` from the template.
4. Add a row to the table in `references/playful/playful_techniques.md`. If it came from "Ideas not built yet" in `references/playful/reference_sites.md`, remove it there.

Add a technique only if it does something the others don't. If it is a variation, add it to "Adapting it" on the existing page.

```markdown
# Name

Demo: `assets/demos/<name>.html`

**What it feels like.** The visitor's experience, and why it is satisfying.

**Use it for** ...

**Avoid it when** ...

## How it works
Numbered steps, naming the parts of the demo.

## Adapting it
What to edit, what the demo assumes, other metaphors that suit it.

## Awkward cases
What broke or would have broken, and how the demo handles it.

**Phone:** ...
**Reduced motion:** ...

**From:** a link, or the project it came from.
```

## Changing the color, code or other guidance

These pages record what Jon Ippolito decided. Change them only when Jon asks, in Jon's words where possible, and label any suggestions of your own. If the person asking isn't Jon, offer to keep the change in their own project's instructions instead. New kinds of guidance (type, sound, writing style) get their own file in `references/` and a mention in the steps in `SKILL.md`.
