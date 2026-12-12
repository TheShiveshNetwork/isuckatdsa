---
title: "Linked List Signals"
description: "Clues that point to fast/slow pointers or pointer rewiring."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["recognition"]
isPinned: false
growthStage: "evergreen"
chapter: "22.2"
---

### Overview

Cold open, the whiteboard's second panel, clue cards and arrows again from [[linkedlists]]. Nisha strings this panel herself, handler-clean, three clusters only, because linked lists confess through their wounds. "Cycle language first," she says, tapping a chalk loop. "Circular route, loop back, repeated node, never-ending walk: fast and slow pointers, [[linkedlists/fast-and-slow-pointers]], one gap closing by one per round. Middle language second: the middle node, the node before the middle, split the trail in half. Those are the same two walkers with the story changed." Maya adds the third cluster herself. "Rewiring language: reverse, reorder, merge, swap pairs, partition around a value. Anything that asks you to change the arrows instead of the values. Save the next pointer first, agent, or the trail dies in your hands and Nisha bills you for the reconstruction."

The rewiring cluster has a fingerprint worth learning by touch: the answer is the same nodes in a different arrow order, so any solution copying values into an array, sorting them, and rebuilding fresh nodes missed the assignment, even when the output looks right. Reverse questions spend the save-next-first discipline from [[linkedlists/in-place-reversal]]. Merge questions spend the smaller-head pick from that note, dummy node included when the head itself is negotiable. Palindrome questions on a singly trail are the tell-within-the-tell: two ends exist in the story but not in the data structure, so the solution must manufacture a backward-reading half by finding the middle with fast and slow walkers and reversing the second half, [[linkedlists/palindrome-linked-list]] verbatim. Remove-nth-from-end questions confess their method in the phrasing: counted from the back, unknown length, one pass demanded, all of which means a fixed gap between two walkers set before the walk, [[linkedlists/remove-nth-from-end]].

Head language is the quietest tell on the panel and the one that saves the most `if` statements. Whenever the operation can change, remove, or manufacture the first node, inserting at the front, deleting the head value, building a result list arrow by arrow, the dummy node from [[linkedlists/dummy-node-trick]] is already the answer's first line. Return `dummy.next`, never the dummy, the decoy-club rule from the trail chapter. And the constraint tell runs the other direction here: linked list problems with `n` up to `10^5` and O(1) extra space demands, as the palindrome and cycle problems so often carry, are banning the array-copy shortcut in fine print, forcing pointer discipline whether the story mentions it or not.

Nisha strings the last card and steps back, satisfied. "Cycles and middles walk at two speeds. Rewiring saves the next pointer. Head business gets a decoy," she recites. Maya is already drawing the next panel, a family chart with roads bursting out of it sideways. "Trees and graphs next, agent. The panel where everything branches, and the verb decides whether you walk deep or ring by ring."
