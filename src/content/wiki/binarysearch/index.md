---
title: "Binary Search"
description: "Guessing a number between 1 and 100 in the fewest tries."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["binarysearch"]
isPinned: true
growthStage: "growing"
chapter: "10"
---

### Overview

Cold open, the guessing game, played properly this time. Maya has chalked a number between `1` and `100` on the storeroom blackboard, turned her back to the room with theatrical integrity, and announced the stakes: crack it in seven guesses or buy croissants for the entire audit team. The sorted jar shelf from [[sorting]] stands along the wall behind her, seven jars in perfect rising order, and she taps it once. "Yesterday we shelved these. Today they confess. Middle jar first, agent, and may your halves be ever in your favour."

"Binary search tomorrow. The jars finally get looked up instead of moved," Maya wrote on the storeroom door in [[sorting]], and tomorrow morning the shelf along the cafe back wall tells the story: seven jars, heights sorted smallest to tallest after yesterday's shelving marathon, `2, 5, 8, 11, 14, 17, 20`. A customer points at the tallest jar and announces the game every kid in the cafe already knows by heart. "I am thinking of a height between `1` and `100`. Guess it, high or low, in as few tries as you can."

You have played this game before, in [[foundations/complexity]], where guessing a number from `1` to `100` by halves was your first O(log n). Binary search is that game played on a sorted shelf. You never start at the leftmost jar and walk right, that is the linear scan from [[foundations/core-patterns]] and it wastes the one gift yesterday's sorting bought you: because the shelf is sorted, the middle jar's height tells you which half of the shelf can possibly contain the target. Taller than the middle? Everything left of the middle is even smaller, impossible, throw that whole half away. Shorter than the middle? Throw the right half away. Half the shelf, gone, per guess. Seven guesses become three, a million jars become about twenty guesses, and the room shrinks by half no matter what, because sorted order means one comparison condemns half the world.

Keep one promise in your head while the room shrinks, the invariant from [[foundations/core-patterns]] wearing a shelf label: the target, if it exists anywhere, is inside the current room. Write the room as two pointers, `lo` and `hi`, the leftmost and rightmost slots still in play. Every guess keeps the promise true for the smaller room you keep. When the room empties, `lo` passes `hi`, and the promise says the target was never on this shelf at all. That little promise is worth more than the code, because every variant in this chapter, boundaries, answers, spliced shelves, peaks, is a different flavour of the same shrinking room.

Maya's chalk squeaks at the middle jar, and the whole sorted shelf seems to lean in, as if seven jars were holding their breath between two fences.

```js
// the guessing game on a sorted shelf - O(log n) comparisons, O(1) extra space
function search(a, target) {
  lo = 0
  hi = a.length - 1 // the room: slots lo .. hi, target lives inside if it lives anywhere
  while lo <= hi:
    mid = lo + (hi - lo) / 2 // floor of the middle slot, see the trap below
    if a[mid] == target:
      return mid // exact jar, shelf slot found
    if a[mid] < target:
      lo = mid + 1 // middle jar too short, keep only the right room
    else:
      hi = mid - 1 // middle jar too tall, keep only the left room
  }
  return -1 // room empty, target was never on this shelf
}
```

Play it once on the cafe shelf for the `14`. Room `2, 5, 8, 11, 14, 17, 20`, middle jar `11`, too short, left half thrown away, room is now `14, 17, 20`. Middle jar `17`, too tall, right half thrown away, room is just `14`. Middle is `14`, found, three guesses, and the two thrown-away halves were never looked at jar by jar. Notice the middle slot moves by pointer arithmetic, never by scanning, and the room halves whether the answer is high or low. That guaranteed halving is the whole engine.

One trap hides in the middle line, and it has bitten a generation of programmers in languages with fixed-width integers. Writing `(lo + hi) / 2` can overflow when both pointers are near the largest representable number, thousands of trillions of jars in, admittedly a storeroom Maya does not own. The safe spelling `lo + (hi - lo) / 2` computes the distance across the room and adds half of it to the left edge, same middle slot, no overflow possible. In languages with unbounded numbers it makes no difference. Learn the safe spelling once, use it everywhere in this chapter, and never think about it again. The other classic trap is forgetting to move past the middle after checking it: `lo = mid` instead of `mid + 1` on a miss leaves the middle jar in the room, the room stops shrinking, and the game loops forever guessing the same jar. Checked and missed means excluded, always.

Everything tonight requires the shelf, or something acting like a shelf, to be sorted, and that requirement is the honest limit of the whole chapter. On unsorted jars, the middle comparison tells you nothing about either half, and you are back to lining up and walking, the linear scan from [[arrays]]. Sorted order is the price of admission. This chapter then spends that price five ways:

- [[binarysearch/boundary-search]] - many jars share one height, so find the first and last slot of that height, the flags at both ends of its run
- [[binarysearch/binary-search-on-answer]] - stop searching the shelf at all, and guess the answer itself, smallest van capacity that ships everything in time
- [[binarysearch/search-in-rotated-sorted-array]] - someone spliced the sorted shelf in the middle and swapped the halves, find the target anyway by asking which half stayed honest
- [[binarysearch/find-peak-element]] - no target at all, just walk the skyline uphill and let the slope point at a peak

So the game for the day is this. Keep sorted order sacred, shrink the room by half with every guess, and never let the room forget its promise. Maya chalks the shelf boundaries onto the wall. "First guess is free," she says. "After that, the shelf gets smaller every time. That is the whole trick, and it is a very good trick."

Post-credit scene: the number falls in three guesses, croissants stay in Maya's pocket, and she is already chalking the shelf's new complication, duplicate twins, onto the board. "Doubles tomorrow," she says. "Same shelf. Worse manners."
