---
title: "Linked Lists"
description: "A treasure hunt where each clue points to the next."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["linkedlists"]
isPinned: true
growthStage: "budding"
chapter: "4"
---

### Overview

The morning after the hashing party, Maya is gone. No goodbye note through the cafe door, because Maya does not do ordinary. What she leaves under your coffee cup is a single clue card, her handwriting on the back: *Find the safehouse. Start where the arrow starts. Do not lose the first card, or the trail dies.* Welcome to the spy version of [[arrays]]: in the apartment building every door had a number, and here the numbers are gone. Each card holds a clue, and an arrow pointing to the next card's hiding place. Follow the arrows and you walk the whole trail. Lose the first card's address and no amount of cleverness reconstructs the route.

Each node holds just two things: a value, and `next`, an arrow to the next node. The last node's `next` is `null`, which means nothing comes after it. Written out, a list looks like this:

`1 -> 2 -> 3 -> null`

You are given only one entry point: `head`, the first node. To reach the third node you follow two arrows. To reach the last node you may have to follow `n - 1` arrows. That walk is O(n), and no trick in this chapter removes it. Finding a node by position is always a walk from the head.

Losing `head` is the one mistake you cannot undo. The nodes are still there, but with no arrow pointing to the first one, you have no way to reach the rest. So in every solution below, keep hold of the node you need before you change any arrow.

The trade is worth it for one reason. [[arrays]] was fast to reach but slow to change in the middle, because everyone after the gap had to shuffle one slot down. Here nothing shuffles. If you are already standing on a node, inserting or deleting right after it is just changing one or two arrows, O(1) for that step. But be careful with that claim: it counts only the arrow change, not the walk to get to that node from `head`. That walk is still O(n).

One more limit to keep in mind. This is a singly linked list, so arrows go one way only. You cannot step backwards, and you cannot stand at the tail and walk back like the two walkers in [[arrays/two-pointers]] did in an array. Several problems in this chapter exist only because of that limit.

Here is the order of the chapter. Each note adds one move, and the later notes reuse the earlier ones:

- [[linkedlists/dummy-node-trick]] - put a fake node before `head` so the first node is never a special case
- [[linkedlists/fast-and-slow-pointers]] - move two pointers at different speeds to find the middle or a loop
- [[linkedlists/in-place-reversal]] - flip every arrow around, reusing the same nodes
- [[linkedlists/merging-sorted-lists]] - join two sorted lists by relinking their nodes in order
- [[linkedlists/remove-nth-from-end]] - use a dummy node plus a fixed gap to delete from the end in one walk
- [[linkedlists/palindrome-linked-list]] - combine the middle finder and reversal to compare both halves

The one habit under all of these: before you overwrite an arrow, save where it used to point. Most linked list bugs are not logic bugs. They are lost lists.

Post-credit scene: you find the safehouse at the end of the arrows, an empty storeroom with one card taped inside the door. *Good,* it says. *You can follow a trail. Now learn what happens when the trail has a fake first card, because everyone in this business plants one.*
