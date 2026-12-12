---
title: "Recognition System"
description: "The cheat sheet: what you see in a problem, and what it's hinting at."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["recognition"]
isPinned: true
growthStage: "evergreen"
chapter: "22"
---

### Overview

Cold open, the back wall, final exam night. Maya and Nisha have cleared the storeroom whiteboard one last time and covered it edge to edge in chalk: every shelf, pile, line, doll, maze, map, calendar, tree, and switchboard from the whole saga, redrawn in miniature, each with the problems it has solved written underneath in shrinking handwriting. "Recognition," Maya announces, like a charge being read. "Not another algorithm, agent. The skill of naming the room before you enter it." Nisha taps the wall's centre, where one sentence holds the entire collection together: _the input structure is the first clue, the verb is the second, the constraints are the confession._

That sentence is the recognition system, the cheat sheet for the moment every problem actually starts, which is not when code begins but when a pattern becomes visible. Read a problem the way Maya reads a street scene, in three passes. First pass, nouns: what is the input made of, an array, a linked list, a tree, a graph, intervals, a grid, a stream, a set of bits. The noun nominates the neighbourhood from [[recognition/array-string-signals]], [[recognition/linked-list-signals]], and [[recognition/tree-graph-signals]] respectively. Second pass, verb: find, count, generate all, does one exist, minimum, maximum, longest, first time. The verb picks the walk inside the neighbourhood, two pointers or sliding window, reversal or merging, DFS or BFS, notebook or greedy grab. Third pass, constraints and fine print: sorted or scrambled, duplicates allowed or distinct promised, `n` up to `20` or `100000`, negative values permitted or not. Fine print is where the confession lives, because it quietly disqualifies half the neighbourhood before you finish reading the problem.

Here is the wall, in order:

- [[recognition/array-string-signals]] - sorted pairs, contiguous windows, prefix totals, and the sortedness-as-gift tell
- [[recognition/linked-list-signals]] - cycles, middles, reversals, and head-changing operations identified by their pointer wounds
- [[recognition/tree-graph-signals]] - ancestors and levels, orders and prerequisites, connected groups and weighted roads, sorted by the question's shape
- [[recognition/dp-greedy-signals]] - the last fork in every road: notebook of overlapping subproblems, or grab-best-now with an exchange argument, told apart by their smells

Maya hands you the chalk. "We have spent a saga learning rooms," she says. "This wall is learning doors. Every new problem you meet, agent, you will walk past this whiteboard in your head, read the nouns, hear the verb, check the fine print, and name the room out loud before touching a keyboard." Nisha initials the corner with the satisfaction of a handler signing a completed operation. "And when the naming is wrong," she adds, "the fine print was there. It is always there. Read the whole confession."
