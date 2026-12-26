# Unfolding sentence

Demo: `assets/demos/unfolding_sentence.html`

**What it feels like.** The whole page is one large sentence. Pick an underlined phrase and it says more. There are no menus or panels, and every word that was already there slides to its new place, so you never lose your spot.

**Use it for** a bio, an intro or a very small site. It rewards good, dry writing.

**Avoid it when** there is a lot to say, or when people arrive looking for one fact, such as an email address. Put that somewhere visible as well.

## How it works

1. The text is a nested list. A string is fixed, and an object is a phrase with something to add.
2. Every word is its own `inline-block` span with a key that doesn't change.
3. On a click: measure every word, change the text, measure again, then animate each word from its old position. This is often called FLIP.
4. New words fade in one after another.
5. A binary search picks the largest type size that still fits the box.

## Adapting it

- Write the short sentence first. It has to read well with everything closed, with everything open, and with any mixture.
- Start each `addition` with its own punctuation or space, as the demo does.
- Three to six phrases is plenty, with nesting one level deep.

## Awkward cases

- **Inline-block words can wrap anywhere**, which can strand a comma at the start of a line. `tiePunctuation()` ties punctuation to what comes before it.
- **Phrases don't break across lines**, so keep each one to two or three words.
- **The buttons are rebuilt on every click**, so focus is put back afterwards.
- **Web fonts** change the measurements. The size is worked out again once they load.
- **The smallest size is 18px.** If the fully open text still doesn't fit on a phone, let the box grow instead of shrinking the type.

**Phone:** test with everything open.
**Reduced motion:** the text changes at once.

**From:** [Opus 5.6 with the design skill, page 2](https://www.whichai.dev/with-design-skill/opus-5.6/2) on WhichAI.
