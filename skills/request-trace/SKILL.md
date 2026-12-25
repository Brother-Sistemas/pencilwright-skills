---
name: request-trace
description: Draws one request, job or bug step by step as a sequence on the Pencilwright board. Use when a developer asks what happens when something runs, where a bug comes from, why something is slow, or what order things happen in.
---

# Request trace

One drawing answers one question. Write the question down before drawing, for example "why is the customer charged twice?".

1. **Follow the code** from the entry point to the response. Note each hop, what it sends and what comes back.
2. **Draw the lifelines**: 3 to 6, in the order they first take part. Merge anything that only forwards the call.
3. **Draw the messages** from top to bottom, 60 px apart. Solid for calls, dashed for responses. Use the real function, route or query name.
4. **Mark the point that matters** in red: the failing step, the missing check, the slow query. Only one thing is red.
5. **Put the alternative path in a zone** when there is one: an error, a retry, a cache hit.
6. **Walk through it** with `trace`, then `spotlight` the red point and explain it.

For a bug, separate what you saw (a log, a test, the code) from what you suspect, and pin each suspicion with a `tip`.

When the user accepts a fix, draw it in a second view named `after`, so both can be compared.

Before drawing, open the board and read it with `scene`. Use a new view if something is already there: never clear a drawing the user did not ask you to replace.

See [example.pencil](example.pencil) for the expected result.
