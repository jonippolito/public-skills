# public-skills

Freely available instructions for Claude and other AI models

| Skill | What it does |
|---|---|
| [interface-design](plugins/interface-design/skills/interface-design/SKILL.md) | Guidelines for color, code, typography and avoiding AI-looking design, plus 11 playful web techniques with [working demos](plugins/interface-design/skills/interface-design/assets/demos) |

To see a demo, download this repository and open the file in a browser. The traveling companion needs a local web server, such as Live Server in VS Code.

## Install

Install it in each place you use. You need an account with Claude, but not with GitHub. VS Code and the terminal also need [Git](https://git-scm.com) on your computer.

### claude.ai

1. Go to [Customize > Plugins](https://claude.ai/customize/plugins) and choose **Add > Add marketplace**.
2. Enter `jonippolito/public-skills`.
3. Find **interface-design** under **Discover** and choose **Add**.
4. To get later changes by themselves, turn on **Sync automatically** for the marketplace. Otherwise use **Check for updates**.

On a school or company plan, an owner may have turned off adding marketplaces.

### VS Code, with the Claude Code extension

1. Type `/plugins` in the prompt box and open the **Marketplaces** tab.
2. Add `jonippolito/public-skills`.
3. On the **Plugins** tab, find **interface-design**, choose **Install**, then **Install for you**.

### Claude Code in the terminal

```
claude plugin marketplace add jonippolito/public-skills
claude plugin install interface-design@jonippolito-skills
```

An installation in the terminal also works in VS Code on the same computer, and the other way round. To get later changes by themselves, type `/plugin` in a terminal session, open **Marketplaces**, choose `jonippolito-skills` and turn on auto-update. To update by hand, run:

```
claude plugin marketplace update jonippolito-skills
claude plugin update interface-design@jonippolito-skills
```

### Other AI models

Give the model the [interface-design folder](plugins/interface-design/skills/interface-design) and ask it to start with `SKILL.md`. The files are plain text.

## Use

Claude uses the skill by itself when you design or build an interface. To call it by name in Claude Code, type `/interface-design:interface-design`.

## Change a skill

Edit the files under `plugins`, commit to `main` and push. That is the whole release: the plugin has no version number on purpose, so every commit counts as a new version. Adding a `version` would hold everyone on their old copy until the number changed.

To add another skill to the same plugin, put its folder beside the first one in `plugins/interface-design/skills`. To offer one separately, make a new folder in `plugins` with the same layout and list it in `.claude-plugin/marketplace.json`.

Before pushing, `claude plugin validate .` checks the marketplace file.

## License

© 2026 Jon Ippolito

| What | License | In short |
|---|---|---|
| Written guides: `SKILL.md`, everything in `references`, and this README | [CC BY-SA 4.0](LICENSE-CC-BY-SA-4.0) | Reuse and adapt them if you give credit and share your version under the same terms |
| Code: everything in `assets`, and the code samples in the guides | [MIT](LICENSE-MIT) | Use it in anything, and keep the copyright and license notice with it |

The websites that the guides link to belong to their own makers.
