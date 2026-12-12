---
title: "Remove Nth From End"
description: "Counting from the back without knowing the length up front."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["linkedlists"]
isPinned: false
growthStage: "budding"
chapter: "4.5"
---

### Overview

Remove the node that is `n` places from the end. If `n` is 1, that is the last node. If `n` equals the length of the list, that is the head. The problem does not tell you the length, and counting from the end is awkward because the list only walks forwards.

The straightforward way is two walks: first walk to count the length, then walk to the node just before the target and skip over it. That is correct, and there is nothing wrong with it. But this note is about doing it in one walk, because the one-walk version reuses two earlier moves and shows how they combine: the dummy node from [[linkedlists/dummy-node-trick]] and the two walkers from [[linkedlists/fast-and-slow-pointers]], this time keeping a fixed gap instead of different speeds.

Here is the idea. Put `slow` and `fast` both on the dummy node, before the head. Move `fast` ahead `n + 1` steps. Now there is a fixed gap between them. Walk both forward together, one step at a time, without changing that gap. When `fast` falls off the end of the list, `slow` is standing exactly one node before the target, because the gap was set to match `n`. Delete by pointing `slow.next` at the node after the target.

```js
// one walk, fixed gap of n + 1 - O(n) time, O(1) extra space
function removeNthFromEnd(head, n) {
  dummy = { val: 0, next: head } // so removing the head is not a special case
  fast = dummy
  slow = dummy
  for step in 0 .. n:
    fast = fast.next // fast gets n + 1 steps ahead of slow
  while (fast != null) {
    fast = fast.next
    slow = slow.next // same gap, so slow creeps toward the target's predecessor
  }
  slow.next = slow.next.next // remove the node after slow
  return dummy.next
}
```

Why `n + 1` steps and not `n`: when `fast` becomes `null` it has walked one step past the last node, so the gap has to account for that extra step. Move `fast` only `n` steps ahead and `slow` stops one node too far, which deletes the wrong node, the last node instead of the one before it. Test your version on `n = 1` and on `n` equal to the length before trusting it.

The dummy earns its place here. When `n` equals the length, the target is the head, and `slow` is still on the dummy when `fast` runs out. `slow.next = slow.next.next` then removes the head with the exact same line as any other removal. Without the dummy, that case needs its own `if`.

This assumes `n` is valid, between 1 and the length of the list, which is how the problem is normally stated. If `n` were larger than the length, `fast` would hit `null` during the opening steps. That is a bad input, not a case this method handles.

Whenever a list problem counts from the end or asks for a position you cannot compute up front, try a fixed gap between two walkers. The gap does the counting that the missing length cannot.
