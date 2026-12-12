---
title: "Merging Sorted Lists"
description: "Zipping two (or many) sorted lines together into one."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["linkedlists"]
isPinned: false
growthStage: "budding"
chapter: "4.4"
---

### Overview

By noon the trail forks. One envelope, left by whoever Maya trusts with her life, holds a sorted route: cards `1 -> 3 -> 5`, locations in rising order. A second, taped under the counter, holds its partner route `2 -> 4`. Somewhere ahead the two trails must join into one clean route, `1 -> 2 -> 3 -> 4 -> 5`, and Maya's margin note is pure handler poetry: *Do not copy the cards. Relink them. A copied trail is a trail somebody else can plant.*

The rule is simple because both inputs are sorted. At any moment, the smallest node not yet placed is whichever of the two current heads is smaller. So compare the two heads, attach the smaller one to the end of the result, and advance that list's head by one. Repeat until one list runs out. At that point the other list is already sorted and already linked, so attach what remains of it in one piece and stop.

Two envelopes, two routes, one rendezvous. The dummy card from the doorstep trick is about to earn its keep a second time, holding the front of the merged trail while the two heads take turns becoming the story.

```js
// merge two sorted lists by relinking nodes - O(n + m) time, O(1) extra space
function mergeTwo(a, b) {
  dummy = { val: 0, next: null }; // fake start, so the first attach needs no special case
  tail = dummy; // last node of the result so far
  while (a != null && b != null) {
    if (a.val <= b.val) {
      tail.next = a; // a's head is next in order
      a = a.next; // advance a before tail moves on
    } else {
      tail.next = b; // b's head is next in order
      b = b.next;
    }
    tail = tail.next; // the node just attached is now the end
  }
  if (a != null) {
    tail.next = a; // one list left: attach its remaining chain as-is
  } else {
    tail.next = b;
  }
  return dummy.next; // real head of the merged list
}
```

A few points where this usually goes wrong:

- Advance before you move on. Once a node is attached to the result, move that list's pointer forward right away. If you move `tail` first and forget, the next round attaches the same node again.
- Attach the leftover chain whole. When one list is exhausted, the rest of the other list is already in order and already linked, so one arrow finishes the job. Walking it node by node also works, but it is wasted steps.
- Sorted input is doing the work. This method is fast only because each list is already sorted, so the smaller head is always the next smallest overall. If the inputs were not sorted, comparing heads would miss smaller nodes deeper in a list, and the result would come out wrong. That is why the easy-looking fix of pouring both lists into an array and sorting them is the wrong instinct here: it throws away the order you were given and pays O(n log n) to rebuild it.

This handles two lists. When there are many sorted lists, the same picking-the-smallest-head idea still works, but checking every head each round gets slow, so a heap keeps the heads in order instead. That version is covered later in [[heap/merge-k-sorted-lists-heap-version]].

Whenever two sorted lists need to become one, do not copy values or sort anything. Stand on both heads, always attach the smaller one, and let the dummy node absorb the first step.

Post-credit scene: the merged route runs clean and sorted, and the final card carries a countdown. *Pursuers count from the front,* Maya warns. *You count from the back. One walk. No mistakes.*
