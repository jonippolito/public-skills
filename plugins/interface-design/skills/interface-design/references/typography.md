# Typography

Jon's decision: **choose an expressive heading face for each project. Web fonts are allowed.** The rest of this page is Claude's working advice, not Jon's rules.

## Choosing the heading face

- Start from the subject: its period, its tools, its signs and packaging. Say in one line why the face fits.
- Avoid Inter, Poppins and other geometric sans-serifs (C1 in [the AI tells](avoid_ai_design_tells.md)), and don't settle on the same face for every project.
- Check it at the size it will be used, with the real words, and for any accents or symbols the content needs.
- One expressive face is enough. Use it for headings and large words, never for long text.

## Body text

- Pair it with something quiet and readable that doesn't imitate the heading. A face already on people's computers, such as Verdana or Georgia, costs nothing to load.
- Keep it at 16px or more, with lines of about 45 to 75 characters.
- Keep secondary text readable. Make it less important by position or size before making it fainter.

## In code

- Load only the weights you use, with `display=swap`, and always give a fallback family.
- Put `--heading-font` and `--body-font` with the other settings under `:root`.
- If layout depends on measured text, measure again after `document.fonts.ready`.
- The page still has to look right if the web font never arrives.
