---
title: "Heap / Priority Queue"
description: "Emergency room triage - most urgent case gets seen first."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["heap"]
isPinned: true
growthStage: "growing"
chapter: "14"
---

### Overview

Cold open, lunch rush, emergency triage wearing an apron. The Trees chapter ended with Maya promising a priority queue shaped like an emergency room, and at noon the cafe obliges: forty orders, three of them shouting, one allergy ticket that outranks everything, and Nisha at the pass with a clipboard where the order of service is decided by urgency numbers, not by who arrived first. "Most urgent case gets seen first," she reads off the board, and a dish that arrived last jumps the entire line. That board is a heap, and this chapter is learning to run it.

A heap is a champion tree. Every item sits in a node, parents promise to be at least as urgent as their children in a min-heap, or at least as urgent reversed in a max-heap, and the root of the whole tree is therefore always the current champion, the smallest or biggest item in the entire structure, readable in O(1) by glancing at the top. Everything below the root may be in almost any order. That looseness is the genius of it: a fully sorted shelf from [[sorting]] knows every rank and pays `n log n` to learn them all, while a heap knows only the champion and pays `log n` per arrival or departure to restore the promise after each change. When a problem only ever asks "who goes first right now", the heap is the data structure that answers without surveilling the whole room.

Under the tree costume, a heap is usually just an array wearing tree addresses. The champion sits at index `0`. The children of the item at index `i` live at `2i + 1` and `2i + 2`, and its parent lives at `(i - 1) / 2` rounded down. Adding an item appends it at the end, the only empty seat in a complete tree, then sifts it upward, swapping with its parent while it outranks the parent, until the promise holds again. Removing the champion promotes the last item into the root seat and sifts it downward, swapping with its more urgent child until it settles. Each sift walks one root-to-leaf path, height-many swaps, hence O(log n) for `push` and `pop`, O(1) for a peek at the champion. No item ever needs to know its exact rank. The board only ever needs its top name correct.

Here is the triage tour, in order:

- [[heap/min-heap-vs-max-heap]] - smallest champion or biggest champion, sift up and sift down, and how max-heaps hide inside min-heap libraries by negating keys
- [[heap/top-k-elements]] - keeping only the k most important orders on the board, with the weakest admitted champion guarding the door
- [[heap/kth-largest-smallest]] - one specific rank, found by a size-k heap without sorting the room, the heap cousin of [[sorting/quickselect]]
- [[heap/two-heaps]] - splitting the board into a small half and a big half so the median is always standing at the border between them
- [[heap/merge-k-sorted-lists-heap-version]] - many sorted route strips from [[linkedlists/merging-sorted-lists]], merged at once by a heap of heads
- [[heap/task-scheduler]] - jobs with cooldown gaps, scheduled greedily by remaining count, the board's trickiest night shift

Maya reads the allergy ticket first, as always, and the kitchen moves. "Speed is not sorting the room," Nisha says, already moving the douziest pan. "Speed is knowing who goes first." The board agrees with both of them.
