---
name: make-drawing-skill
description: Interviews the user and writes a personal drawing skill for the Pencilwright board, with their own diagram types, colors, vocabulary and habits. Use when someone wants to create, customize or adapt a Pencilwright skill, or keeps correcting drawings the same way.
---

# Make a drawing skill

The best skill describes how this person already explains things. Find that out, then write it down.

1. **Ask at most four questions**, one at a time, and skip those already answered in the conversation:
   - What do you keep having to explain or draw, and to whom?
   - Where does the information come from: code, notes, a conversation?
   - What must always appear, and what should never appear?
   - Do your colors, names or layout have a meaning?
2. **Draw a real case** of theirs on the board. Ask them to correct it, by voice or by dragging shapes, until they say it is right. Read the result with `scene`.
3. **Write the skill** from [template.md](template.md). Turn each correction into a rule. Keep it under 40 lines and cut anything the agent would do anyway.
4. **Save the approved drawing** beside it as `example.pencil`. Replace private names and data first if the skill will be shared.
5. **Ask where it should live**: only for them or for the project. In Claude Code that is `~/.claude/skills/<name>/` or `.claude/skills/<name>/`. For other agents, check their documentation. Never overwrite an existing skill without asking.
6. **Try it** with a new request, in a new conversation, and fix what comes out wrong.

The description decides when the skill is used. Write the words the person really says.
