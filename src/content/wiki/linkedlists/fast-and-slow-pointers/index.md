---
title: "Fast & Slow Pointers"
description: "One runner and one walker on the same track - useful tricks fall out of the gap."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["linkedlists"]
isPinned: false
growthStage: "budding"
chapter: "4.2"
---

### Overview

Card two of Maya's trail comes with a doodle: two agents tailing the same courier through the station. Agent Slow takes one step per corner. Agent Fast takes two. Both start from the same first card, and once you see the tailing formation you cannot unsee what the gap between them buys you. In [[arrays/two-pointers]] your two walkers faced each other from opposite ends. Here both walkers move the same way, at different speeds, and the gap itself becomes the instrument.

Put two pointers on the list. `slow` moves one step per round. `fast` moves two steps per round. Because they move at different speeds, where `slow` ends up tells you something about the list that a single pointer cannot. Two questions come up again and again.

First, where is the middle? You do not know the length in advance, and counting first would take an extra walk. Instead, let both pointers walk. `slow` takes half as many steps as `fast`, so when `fast` can move no further, `slow` is standing in the middle. For a list of odd length that is the exact middle node. For even length it stops on the first of the two middle nodes. That is a clean split point: everything after `slow` is the second half. The palindrome problem later in this chapter relies on exactly this split.

Second, is there a loop? A list can have a node whose `next` eventually points back to an earlier node, so the walk never ends. If that happens, `fast` gains one step on `slow` every round once both are inside the loop, so `fast` will land on `slow` and catch it. If there is no loop, `fast` reaches `null` and the walk ends. Meeting means a cycle. Reaching `null` means none.

Slow agent, fast agent, same courier, two speeds. Run the tailing formation in your head on the card trail before touching the code, and the middle and the loop both give themselves away.

```js
// slow moves 1 step, fast moves 2 steps, every round

function findMiddle(head) {
  if (head == null) return null;
  slow = head;
  fast = head;
  while (fast.next != null && fast.next.next != null) {
    // check both steps exist before fast jumps, or fast becomes null mid-jump
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow; // middle node for odd length, first middle for even length
}

function hasCycle(head) {
  slow = head;
  fast = head;
  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) return true; // fast closed the gap, so there is a loop
  }
  return false; // fast reached the end, so no loop
}
```

Two details decide whether this works:

- Check before you jump. `fast.next.next` crashes if `fast` is the last node or second to last and you have not checked first. Almost every bug in this pattern is a missing null check in the `while` condition.
- Both pointers start at `head`, so only check whether they meet after they have moved. Checking before the first move would report a cycle in every list.

The speeds are fixed: one step and two steps. Do not invent other speeds. The gap closing by exactly one each round is what guarantees the cycle check ends, instead of the two pointers jumping over each other forever.

Whenever a question asks for the middle, a loop, or later a node counted from the end, start two walkers at `head` and let the gap do the counting.

Post-credit scene: halfway down the platform, Slow agent turns to Fast agent. "If this route loops back to the cafe," she says, "we meet forever." "Then we will know it is a loop," says Fast, "because we will." Somewhere ahead, a route needs turning end-for-end.
