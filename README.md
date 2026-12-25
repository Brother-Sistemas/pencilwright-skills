# Pencilwright skills

Starting points for drawing with [Pencilwright](https://github.com/Brother-Sistemas/pencilwright), the whiteboard your AI agent draws on.
Use them as they are, then make your own. The best skill is the one that explains things the way you do.

| Skill | For | Ask something like |
|---|---|---|
| [architecture-map](skills/architecture-map/SKILL.md) | Architects and newcomers | "Draw how this project works" |
| [request-trace](skills/request-trace/SKILL.md) | Developers | "Show me why the customer is charged twice" |
| [screen-sketch](skills/screen-sketch/SKILL.md) | Designers and product people | "Sketch the booking screen" |
| [idea-map](skills/idea-map/SKILL.md) | Anyone planning, studying or in a meeting | "Help me think this launch through" |
| [make-drawing-skill](skills/make-drawing-skill/SKILL.md) | You | "Create a drawing skill for the way I work" |

## Install

You need Pencilwright connected to your agent. In Claude Code:

```sh
claude mcp add --scope user pencilwright -- npx -y pencilwright mcp
```

Then add the skills you want:

```sh
npx skills add Brother-Sistemas/pencilwright-skills
```

You can also copy any folder from `skills/` to `~/.claude/skills/`. A skill is a folder with a text file, so read it before you install it, from here or anywhere else.

## Make your own

Ask your agent: **"Create a drawing skill for the way I work."**

`make-drawing-skill` asks a few questions, draws a real case of yours and turns your corrections into rules. It works for any job that explains things: lesson plans, sales funnels, floor layouts, legal timelines, incident reviews.

Prefer to write it by hand? Start from the [template](skills/make-drawing-skill/template.md).

## Share it

Pull requests are welcome when the skill helps people outside your team:

- One folder in `skills/`, with a `SKILL.md` under 40 lines and an `example.pencil`.
- Invented data only. No real customers, systems or people.
- `npm install && npm test` passes. It draws every example and fails on any overlap.

[MIT](LICENSE)
