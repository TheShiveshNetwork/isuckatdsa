---
title: "Search in Rotated Sorted Array"
description: "Binary search when the sorted line got cut and spliced."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["binarysearch"]
isPinned: false
growthStage: "growing"
chapter: "10.3"
---

### Overview

Cold open, 6:04 a.m., the shelf has been tampered with. Maya stands before the jar shelf with her arms folded and the particular stillness of a detective who has found her own evidence rearranged overnight. The sorted line `2, 5, 8, 11, 14, 17, 20` is standing cut in half and spliced, `20` presiding over the middle like a suspect who wandered into the wrong lineup. "Somebody rotated my shelf," she says, dangerously calm. "Find the `5`, agent, without admitting the shelf beat you."

The sorted shelf from [[binarysearch]] survived one night and no further. This morning Maya finds it spliced: someone, and she has her suspicions about the delivery crew, cut the sorted line of jars `2, 5, 8, 11, 14, 17, 20` at the `11`, slid the right half in front of the left half, and left the result standing as `11, 14, 17, 20, 2, 5, 8`. Sorted within each half, broken as a whole, the biggest jar `20` sitting in the middle of the room with tiny `2` somewhere to its right. Maya still needs shelf lookups tonight. Re-sorting the shelf costs her the evening, and the jar she wants is the `5`. This room is how you search a spliced sorted shelf without repairing the splice first, and the key sentence is this: at any moment, at least one half of the current room is perfectly sorted, untouched by the cut. Find the honest half, interrogate it, and either the target lives inside its range or it must live in the other half.

The interrogation fits in one breath. Stand at the middle jar of the current room. Compare the room's leftmost jar to the middle jar. If leftmost is at most the middle, the left half was never cut, it is honestly sorted ascending, so the target can only be in that left half if it falls between the leftmost and middle heights inclusive of the left fence and exclusive of the middle. Target inside that fence? Shrink left. Outside it? The target, if it exists, is in the right half, shrink right. If instead the leftmost jar is taller than the middle jar, the cut lives in the left half, so by elimination the right half is the honestly sorted one. Same interrogation mirrored: target strictly above the middle and at most the rightmost is inside the sorted right half's fence, shrink right, otherwise shrink left. Every guess either finds the jar or discards a half, and discarding is safe precisely because the honest half confessed where the target could and could not be. That confession is the whole algorithm, and it is only available because a rotation has exactly one cut. Two cuts would leave no guaranteed honest half, and the shelf would need re-sorting after all.

Maya's hand stops over the middle jar, `20`, presiding over its spliced kingdom, and the shelf seems to confess in two voices at once.

```js
// search a rotated sorted shelf, distinct heights - O(log n) guesses
function searchRotated(a, target) {
  lo = 0
  hi = a.length - 1 // the room, spliced somewhere inside it, maybe not at all
  while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] == target:
      return mid // exact jar found
    if a[lo] <= a[mid]:
      // left half was never cut, it is honestly sorted
      if a[lo] <= target and target < a[mid]:
        hi = mid - 1 // target inside the honest fence, shrink left
      else:
        lo = mid + 1 // target outside it, the cut half must hold it, shrink right
    else:
      // the cut is in the left half, so the right half is honest
      if a[mid] < target and target <= a[hi]:
        lo = mid + 1 // target inside the honest fence, shrink right
      else:
        hi = mid - 1 // otherwise it hides in the cut half, shrink left
    }
  }
  return -1 // room empty, jar not on this shelf
}
```

Hunt the `5` on the spliced shelf `11, 14, 17, 20, 2, 5, 8`. Middle jar is `20` at index `3`. Leftmost `11` is at most the middle, so the left half claims to be honest, and its fence runs `11` up to but not including `20`. Target `5` is outside that fence, so left half discarded, jars `14` and `17` never even guessed at, room shrinks right to `2, 5, 8` with the cut long gone. Middle of that room is `5`, found, index `5`. Three guesses, one of them wasted on the `20` that told the truth about its own half. The honest-half question, "leftmost at most middle?", is the only new move in this room compared to [[binarysearch]]. Everything else, the shrinking room, the safe middle, the empty-room return, is inherited unchanged.

One fencepost warning, because this room's fences are asymmetric on purpose. The honest left fence includes its leftmost jar and excludes the middle jar, which was already checked and missed. The honest right fence excludes the middle jar for the same reason and includes its rightmost jar. Swap either inclusion and the walk can discard the half containing the target while feeling perfectly logical, the worst kind of bug, confident and wrong. When writing this search from memory, say the fences out loud in the same breath as the honest-half test: left honest means target from `a[lo]` inclusive to `a[mid]` exclusive, right honest means from `a[mid]` exclusive to `a[hi]` inclusive. The middle jar itself never needs a fence decision, it was already guessed.

And one honest limit, printed on the shelf edge where Maya can see it: duplicates break the confession. If the leftmost, middle, and rightmost jars all carry the same height, no comparison can tell which half the cut hides in, the honest-half test goes blind, and the safe move is to shrink the room from both ends at once, `lo` up one and `hi` down one, giving up the guaranteed halving on those steps. With duplicates allowed the worst case slides back toward O(n), which is the correct price for a shelf that stopped giving information. Distinct heights, guaranteed log. Duplicates, guaranteed answer, slower worst case. The splice was never the enemy. Ambiguity is.

Maya labels the spliced shelf with its new rule, in chalk, directly under the guess-the-jar instructions from [[binarysearch]]: "One half is always honest. Ask it where the target could live." Whenever sorted data has been cut and spliced, rotated, or wrapped once, look for the half that stayed sorted and let its fence posts do the discarding. The cut is a detail. The honest half is the method.

Post-credit scene: the `5` is produced from the spliced shelf like a rabbit with an alibi, and Maya's gaze has already left the storeroom for the rooftops outside. "Last trick of the shelf," she says. "No target at all. Just a skyline, a lantern, and uphill."
