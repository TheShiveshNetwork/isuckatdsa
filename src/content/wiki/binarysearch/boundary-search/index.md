---
title: "Boundary Search"
description: "Finding the first or last occurrence of something in sorted data."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["binarysearch"]
isPinned: false
growthStage: "growing"
chapter: "10.1"
---

### Overview

Cold open, the shelf has betrayed you beautifully. Overnight the delivery has doubled some heights, so the noble sorted shelf now reads `2, 5, 5, 5, 8, 11, 11, 14`, three identical `5`s shoulder to shoulder like suspects refusing to separate. Maya points her chalk at the run. "Find me the first twin and the last twin," she says. "Both flags. Hanging the wrong twin is still a hanging." She hands you two flags and the expression of a woman who has graded this exact mistake before.

Yesterday's sorted shelf from [[binarysearch]] had one jar per height, which made the guessing game simple: find the jar, stop. This morning's delivery is worse. The storeroom now holds `2, 5, 5, 5, 8, 11, 11, 14`, three jars of height `5` standing shoulder to shoulder in the middle, because sorted shelves group equals together whether Maya likes it or not. Maya needs more than "a `5` exists". She needs the leftmost `5` slot and the rightmost `5` slot, to hang shelf flags at both ends of the run. The first `5` is index `1`, the last is index `3`, and between the flags sit all three jars. That is boundary search: in sorted data with duplicates, find the first and last occurrence of a target.

The movement is the guessing game from [[binarysearch]] with exactly one change of heart. Plain search stops at the first matching jar it meets. Boundary search refuses to stop. On a match, it writes the slot down as the best answer so far, then keeps walking in the direction of the boundary it is hunting. Hunting the first `5`? A match means the leftmost one might still hide further left, so record this slot and shrink the room to its left, `hi = mid - 1`. Every later match overwrites the record with a smaller slot, and when the room empties the last overwrite is the true first occurrence. Hunting the last `5` is the mirror dance: record the match, shrink right with `lo = mid + 1`, and the final overwrite is the true last occurrence. Two walks, one biased left, one biased right, each O(log n), and the plain guess-the-jar search from the index note is just either walk with permission to stop early.

The first twin is found and recorded, and Maya's chalk hovers, merciless, because finding one twin was never the assignment. The walk must keep going left, flag in hand, double-checking every shoulder.

```js
// first and last slot of target in a sorted shelf with duplicates - O(log n) each
function firstOccurrence(a, target) {
  lo = 0
  hi = a.length - 1
  ans = -1 // best slot so far, -1 means not seen yet
  while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] == target:
      ans = mid // candidate recorded, do not stop here
      hi = mid - 1 // keep shrinking left, an earlier jar may still match
    else if a[mid] < target:
      lo = mid + 1
    else:
      hi = mid - 1
  }
  return ans
}

function lastOccurrence(a, target) {
  lo = 0
  hi = a.length - 1
  ans = -1
  while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] == target:
      ans = mid // candidate recorded, do not stop here
      lo = mid + 1 // keep shrinking right, a later jar may still match
    else if a[mid] < target:
      lo = mid + 1
    else:
      hi = mid - 1
  }
  return ans
}
```

Run the leftward walk on the `5`s. Middle of eight jars is index `3`, a `5`, record `3`, shrink left. Middle of the left room is index `1`, a `5`, record `1`, overwriting. Middle of what remains left of index `1` is index `0`, a `2`, too short, room empties. Answer `1`, the true first jar, even though the walk met the middle `5` first and kept going. The rightward walk mirrors it and lands on index `3`. Between the two answers, `last - first + 1` is `3`, the count of `5`s on the shelf, a free gift of having both flags: the run length falls out of the two boundaries with no extra walk. Guard the gift, though. When the target is absent both walks return `-1`, and `-1 - (-1) + 1` cheerfully reports one jar of a height that does not exist. Check existence first, count second. Forgetting that guard is the classic boundary bug, right behind stopping at the first match and calling it the first occurrence, which is how the middle `5` gets flagged as the leftmost one in every retelling.

There is a second way to say what these walks compute, and it is the naming most libraries use, worth knowing because interviewers say it in those words. The first occurrence is the lower bound: the first slot whose height is at least the target. The slot after the last occurrence is the upper bound: the first slot strictly greater than the target. Lower bound and upper bound are the two fence posts around the run, and the run is everything between them. That framing also answers the insert question for free: the lower bound is exactly where a new jar of this height belongs to keep the shelf sorted, even when the height does not exist yet and both occurrences come back `-1`. Boundary search is really fence-post search, and the fences stand whether or not any jar claimed the field.

Maya hangs a flag at each end of the `5` run and steps back. Whenever sorted data has duplicates and a question asks where a value starts, where it ends, how many times it appears, or where it would be inserted, do not stop at the first match. Record it, keep walking toward your boundary, and let the room empty out around the flag. The middle match is a rumour. The boundary is the fact.

Post-credit scene: both flags hang true at the ends of the `5` run, and Maya is sketching a van on the storeroom wall with a capacity circled three times. "Shelves confess positions," she says. "Tomorrow we interrogate a number that is not on any shelf."
