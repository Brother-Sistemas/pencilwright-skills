---
name: architecture-map
description: Draws how a system is built on the Pencilwright board, from the real code. Use when someone asks for the architecture, how a project works, what talks to what, a C4 diagram, or an overview for a newcomer or a design review.
---

# Architecture map

Read first, draw second. Every box and arrow must come from something you saw in the code, the config or the user's words.

1. **Find the pieces that run on their own**: apps, services, workers, databases, queues, external APIs. Look at entry points, compose or deploy files, environment variables and clients. Folders are not services.
2. **Find the arrows**: who calls whom, and how (HTTP, SQL, event, file). The label is the protocol or the action.
3. **Draw the overview** in one view: at most 9 shapes, counting people and external systems. People on the left, storage on the right, a zone around what the team runs.
4. **Explain while it appears.** One short sentence per area, in the conversation. Use `await` between areas so your words match the screen.
5. **Trace one real path** from the user to the end with `trace`, in blue.
6. **Offer one zoom** on the box that deserves it, and draw it if the user agrees: a new view, up to 7 shapes, modules allowed. Set `detail=` on the box and say it opens on a double click.

Colors carry meaning: blue for what the team runs, teal for storage, orange for asynchronous, gray for external.

Mark what you could not confirm with a `(?)` in the label and say so. A guess drawn like a fact is worse than a gap.

Before drawing, open the board and read it with `scene`. Use a new view if something is already there: never clear a drawing the user did not ask you to replace.

See [example.pencil](example.pencil) for the expected result.
