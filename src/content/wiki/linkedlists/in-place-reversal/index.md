---
title: "In-Place Reversal"
description: "Flipping the direction of the arrows without extra space."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["linkedlists"]
isPinned: false
growthStage: "budding"
chapter: "4.3"
---

### Overview

Halfway along Maya's trail, one card makes you stop and laugh out loud in the empty cafe. The clue says, in her neatest handwriting: *This route was written backwards on purpose. Flip every arrow. Do not rewrite a single card.* Reversing a route in [[arrays]] really is easy, swap the ends walking inward, like [[arrays/two-pointers]]. A singly linked trail gives you no such luxury.

`1 -> 2 -> 3 -> null` becomes `null <- 1 <- 2 <- 3`, which read from the new head is `3 -> 2 -> 1 -> null`.

You could avoid all this by copying the values into an array, reversing that, and building a new list. That works, but it spends O(n) extra space on new nodes and never touches the original arrows. In-place reversal reuses the same nodes and only changes arrows, so it needs O(1) extra space, just a few pointers. That is the same idea as relinking instead of rebuilding that you saw in [[hashing/lru-cache]].

The whole method is one safety rule: save the next node before you overwrite it. Walk with three pointers. `prev` is the node you just flipped. `cur` is the node you are about to flip. `nxt` holds `cur.next` so the rest of the list is not lost when you point `cur` back at `prev`. When `cur` falls off the end, `prev` is standing on the old tail, which is now the new head.

Three cards on the counter, string arrows between them. Flip them the slow, careful way Maya insists on, saving each next hiding place before you touch its arrow, and the trail turns around without a single card being rewritten.

```js
// flip every arrow, reuse the same nodes - O(n) time, O(1) extra space
function reverseList(head) {
  prev = null;
  cur = head;
  while (cur != null) {
    nxt = cur.next; // save first - this line is the whole safety rule
    cur.next = prev; // flip: point back at the node you came from
    prev = cur; // prev moves one step forward
    cur = nxt; // cur moves to the node you saved
  }
  return prev; // last node flipped is the new head
}
```

Keep two things separate in your head:

- You are not reversing the values. Each value stays inside its own node. Only the arrows change direction. If you find yourself swapping `val` fields, you are solving a different, slower problem.
- Skip the save step and the list is gone. If you write `cur.next = prev` before saving `nxt`, nothing points to the rest of the list any more, and `cur = cur.next` walks you backwards or nowhere. Every linked list bug in this note is that one missing line.

Empty and single-node lists need no special case. With `head` as `null`, the loop never runs and `prev` is `null`. With one node, its `next` becomes `null` and it stays the head.

This one function comes back later in the chapter: the palindrome check flips the second half of the list with it, then compares. Learn the save-first step here and that problem gets much smaller.

Post-credit scene: the reversed trail leads somewhere plastic and familiar, two sorted routes taped to a cafe table, waiting to be zipped into one. Maya's handwriting on the envelope: *Now join them without copying a single card, agent.*
