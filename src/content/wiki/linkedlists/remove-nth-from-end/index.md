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

The trail's final challenge arrives as a threat, because Maya could never resist one. A card under the storeroom door reads: _Pursuers are counting from the front to find the compartment. Count from the back instead. The card `n` places from the end is the removable one, the one that houses the safehouse key, and you are allowed one walk to reach it._ Remove the node that is `n` places from the end.

The straightforward way is two walks: first walk to count the length, then walk to the node just before the target and skip over it. That is correct, and there is nothing wrong with it. But this note is about doing it in one walk, because the one-walk version reuses two earlier moves and shows how they combine: the dummy node from [[linkedlists/dummy-node-trick]] and the two walkers from [[linkedlists/fast-and-slow-pointers]], this time keeping a fixed gap instead of different speeds.

Here is the idea. Put `slow` and `fast` both on the dummy node, before the head. Move `fast` ahead `n + 1` steps. Now there is a fixed gap between them. Walk both forward together, one step at a time, without changing that gap. When `fast` falls off the end of the list, `slow` is standing exactly one node before the target, because the gap was set to match `n`. Delete by pointing `slow.next` at the node after the target.

Two agents, one fixed gap, and a pursuer counting from the wrong end. The dummy decoy from the first station and the two walkers from the tailing formation are about to work their first real job together.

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

Post-credit scene: the key compartment is empty, cleaned out, except for a mirror card and a warning. _The last test looks identical from both ends,_ it says. _Prove the route reads the same backwards, and try to leave it exactly as you found it._
