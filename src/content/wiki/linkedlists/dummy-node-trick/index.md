---
title: "Dummy Node Trick"
description: "Adding a fake starting point so you never have to special-case the head."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["linkedlists"]
isPinned: false
growthStage: "budding"
chapter: "4.1"
---

### Overview

Under the first clue card, taped face-down to the cafe table like a dead-drop marker, sits a second card Maya clearly never intended you to read. Its clue column is blank. Its arrow is the only thing on it, and it points straight at the real first card. A dummy node, in handler language: a fake entry placed in front of the real safehouse address so that every card on the trail, including the first real one, has a card before it. You met this decoy once as a traffic cone in [[foundations/core-patterns]], under sentinel values. Here it becomes tradecraft, and it deletes an entire class of doorstep emergencies.

The problem it solves is the first node. Say you want to remove a node from the middle of the list. You stand on the node before it and change one arrow to skip over it. Easy. But if the node to remove is the first one, there is no node before it. `head` itself has to change, and suddenly your normal code needs a separate `if` just for that case. The same annoyance shows up when you insert at the front, or build a new list node by node and the first node you attach has nothing before it. In [[hashing/lru-cache]] you already saw dummy nodes at both ends of a line for exactly this reason.

A dummy node fixes it by making the first real node feel like any other node. The dummy is a node that is not part of your list. Its value is never used. Its only job is that its `next` points to `head`, so there is always a node before the first real one.

Watch the decoy work the doorstep problem before the code: the first real card is simply the card after the fake one, and removing it is the same arrow-skip as removing any card in the middle of the trail.

```js
// remove the first node whose val == target - O(n) time, O(1) extra space
function removeValue(head, target) {
  dummy = { val: 0, next: head }; // fake node, val is never used
  prev = dummy; // prev always has a node after it, even at the start
  cur = head;
  while (cur != null) {
    if (cur.val == target) {
      prev.next = cur.next; // skip cur; removing the head needs no special case
      break;
    }
    prev = cur; // remember cur before moving, you will need it to relink
    cur = cur.next;
  }
  return dummy.next; // the real head, changed only if the first node was removed
}
```

Three things to keep straight:

- The dummy is not part of the answer. Always return `dummy.next`, never `dummy`. Forgetting this is the most common dummy bug, and it adds a fake `0` to the front of your list.
- The dummy does not make the search faster. Finding the node is still a walk from the head, O(n). It only removes the special case for the first node.
- The same dummy works for an empty list. If `head` is `null`, then `dummy.next` is `null`, and the code above does nothing and returns `null`.

Whenever a problem changes the head, inserts at the front, or builds a new list arrow by arrow, start with a dummy. It is one extra node, and it deletes a whole branch of `if` statements.

Post-credit scene: the decoy card works so well Maya tapes a second one to your own notebook, just in case. _Every first step in this job gets a fake front,_ the margin note says. _Next station: two agents, one courier, no hiding._
