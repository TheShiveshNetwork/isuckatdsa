---
title: "Palindrome Linked List"
description: "Checking if a chain of clues reads the same both ways."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["linkedlists"]
isPinned: false
growthStage: "budding"
chapter: "4.6"
---

### Overview

The last card of Maya's trail is the suspicious one, and she trained you to be suspicious of exactly this. A route code, read along the arrows: `1 -> 2 -> 2 -> 1`. It claims to read the same backwards as forwards, which for a handler means genuine, unaltered, hers. Check whether the values in a list read the same forwards and backwards, like `1 -> 2 -> 2 -> 1`, and prove nobody doctored the trail between the cafe and here.

In an array you would put one walker at each end and move them inward, as in [[arrays/two-pointers]]. That does not transfer here. A singly linked list has no stepping backwards from the tail, and no jumping to the mirror position. So the array method is not just slower on a list, it is impossible. You need a different plan that only ever walks forwards.

This chapter has already built that plan, piece by piece. Find the middle with the fast and slow walkers from [[linkedlists/fast-and-slow-pointers]]. Then flip the second half around with the reversal from [[linkedlists/in-place-reversal]]. Now the second half reads backwards, from the middle toward the end, which is the same direction as the first half reads forwards. Walk the first half forwards and the flipped second half forwards at the same time, comparing values. If every pair matches, the list is a palindrome.

A genuine route code reads the same in both directions, but a one-way trail can only be read forwards, which is the whole difficulty. The tailing agents find its middle, the arrow-flip turns its second half around to face backwards, and the comparison happens at last.

```js
// middle + flip second half + compare - O(n) time, O(1) extra space
function isPalindrome(head) {
  if (head == null || head.next == null) return true;

  slow = head;
  fast = head;
  while (fast.next != null && fast.next.next != null) {
    slow = slow.next;
    fast = fast.next.next;
  }
  // slow is the last node of the first half:
  // the exact middle for odd length, the first middle for even length

  second = reverseList(slow.next); // flip the second half in place, reuse same nodes

  left = head;
  right = second;
  result = true;
  while (right != null) {
    if (left.val != right.val) {
      result = false;
      break;
    }
    left = left.next;
    right = right.next;
  }

  slow.next = reverseList(second); // flip it back, leave the list as you found it
  return result;
}
```

Three details keep this correct:

- The middle split is uniform. Because `slow` stops at the last node of the first half, the second half always starts at `slow.next`, for odd and even lengths alike. For odd length the middle node belongs to the first half and is never compared, which is right, since a middle value matches itself either way.
- The compare loop stops when `right` runs out, not when `left` does. The second half is either the same length as the first half (even length) or one shorter (odd length, because of the middle). Stopping at the shorter side is what makes one loop handle both cases with no separate odd and even branches.
- Reversing the second half changes the list while you work. The last line flips it back and reattaches it, so the caller gets the same list they passed in. Many solutions skip the restore and still pass the check, but if anything after this call uses the list, skipping it quietly corrupts their input. Decide on purpose, do not skip it by accident.

The tempting shortcut is to copy the values into an array and compare the array from both ends. That works and is easy to see is correct. It costs O(n) extra space, and it teaches you nothing about lists. The method above costs O(1) extra space and is built entirely from moves you already know: find the middle, flip arrows, walk and compare. That is the pattern of this whole chapter. Linked list problems rarely need a new idea. They need the right combination of a dummy, two walkers, and careful arrow changes, in that order.

Post-credit scene: the genuine trail ends at a kitchen door you know very well. The sink is full, the night shift is waiting, and Maya's voice comes from the back room, amused: "You followed the decoy, tailed the courier, flipped the route, merged the trails, and counted backwards from danger. Welcome to your first night on the job, agent. Plates. Now." The pile by the sink is the next chapter, and it does not forgive.
