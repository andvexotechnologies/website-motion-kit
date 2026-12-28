# website-motion-kit

An [Agent Skill](https://agentskills.io) for coding agents that takes a short request to a finished website: page plans, design presets, section styles, a starter page, a check script and 28 motion effects in plain CSS and JavaScript with no dependencies. Expect a strong first draft; your own facts and photos finish it.

## Install

Clone into the folder your agent reads skills from.

For Codex, Cursor, GitHub Copilot, Gemini CLI and Antigravity CLI, which share one folder:

```sh
git clone https://github.com/andvexotechnologies/website-motion-kit "$HOME/.agents/skills/website-motion-kit"
```

For Claude Code:

```sh
git clone https://github.com/andvexotechnologies/website-motion-kit "$HOME/.claude/skills/website-motion-kit"
```

To share it with a team, put the folder in the project instead: `.agents/skills/website-motion-kit`, or `.claude/skills/website-motion-kit` for Claude Code.

Any other agent: clone it anywhere in your project and add this line to `AGENTS.md` or the agent's rules file, with the real path:

```
For website work, read and follow path/to/website-motion-kit/SKILL.md
```

## Use

Ask for a website and name the skill, for example "use website-motion-kit to build a site for my bakery". [SKILL.md](SKILL.md) lists every effect.

It has been tested with Claude only. The folders for other agents come from their documentation.

## See the effects

Clone the repository and open `assets/demo.html` in a browser. You can also copy `assets/motion.css` and `assets/motion.js` into any site without an agent.

## License

[MIT](LICENSE)
