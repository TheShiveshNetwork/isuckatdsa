---
title: "Largest Rectangle in Histogram"
description: "Finding the biggest box that fits under a skyline."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["stack"]
isPinned: false
growthStage: "sprouting"
chapter: "5.4"
---

### Overview

Cold open, 10:15 p.m., closing time approaching and the grey-coated man gone at last, leaving a newspaper with a hole cut in the middle of page three, which Maya pockets without comment. Outside the window the buildings across the street stand in a row of different heights, and she taps the glass. "Poster company wants the biggest board that fits that skyline. Five minutes, no measuring tapes, and for your sake I hope the trick is as tidy as the pile you have been avoiding." The board, as always, is a rectangle problem wearing a skyline's coat.

Closing time, chairs are going up, and through the cafe window you can see the buildings across the street. Their heights, one unit wide each, read like this from left to right: `2, 1, 5, 6, 2, 3`. A poster company has offered Maya money for the biggest rectangular board that can be bolted flat against that skyline. The board is a true rectangle, so its height is limited by the shortest building it covers. Stretch a board over the `5` and the `6` and it can only be as tall as the shorter of the two. Somewhere in that row sits a board of area `10`, over the `5` and `6`, height `5` by width `2`. Maya wants the biggest possible, and she wants it tonight, not after checking every possible board by brute force.

Here is the question hiding inside hers: for each building, if a board uses this building's height, how far can that board stretch left and right before a blocking building stops it? With the convention this note uses, the left boundary is the first building on the left that is shorter or equal, and the right boundary is the first building on the right that is strictly shorter. Equal buildings on the right are inside the board width; equal buildings on the left block it. That lopsided-sounding rule is deliberate, and it is what stops two equal buildings from each claiming the same board. The width is everything strictly between those two boundaries. Answer that for every building and take the biggest height times width.

That question is the waiting pile again, but now the pile keeps buildings in increasing height order, and a shorter arrival is the event everyone has been waiting for. Stack buildings left to right while each new one is at least as tall as the top of the pile. When a shorter building shows up, every taller building on the pile is now resolved: the new building is its right boundary, the building now exposed on top of the pile is its left boundary, so its board width is just the distance between those two boundaries minus one. Pop it, measure it, repeat until the pile top is no taller than the newcomer. One extra trick finishes the night: imagine one building of height `0` standing at the far right end of the street. It resolves every building still on the pile at closing time, so no leftover needs its own cleanup loop.

The grey coat's newspaper hole turns out to have been a reconnaissance frame, so Maya uses hers better: the window itself. Every board she imagines against the skyline is limited by the shortest building it covers, and she is already measuring with her eyes.

```js
// biggest rectangle under the skyline - O(n) time, O(n) space
// the pile holds positions in increasing (non-decreasing) height order
function largestRectangle(heights) {
  bars = heights + [0] // the imaginary height-0 building at the end flushes the pile
  pile = []
  best = 0
  for i in 0 .. bars.length - 1:
    while pile.length > 0 and bars[pile[pile.length - 1]] > bars[i]:
      height = bars[pile.pop()] // resolved: current bar is its right boundary
      if pile.length > 0:
        leftEdge = pile[pile.length - 1]
      else:
        leftEdge = -1 // nothing left of it, board starts at the street edge
      // new pile top is the nearest shorter-or-equal building on the left
      width = i - leftEdge - 1
      if height * width > best:
        best = height * width
    pile.push(i)
  return best
}
```

Walk the skyline once. `2` waits, `1` arrives and resolves the `2`: board height `2`, from the street edge to just before the `1`, width `1`, area `2`. Then `5` and `6` pile up in increasing order, patient. The next `2` arrives and resolves both: the `6` gets height `6` with width `1`, area `6`; the `5` gets height `5`, and its left boundary is the `1` building still on the pile, so its width stretches over both the `5` and the `6`, area `10`. That is Maya's board. The trailing `3`, and finally the imaginary `0`, resolve themselves quietly into smaller boards.

Three details carry this whole trick, and each one is a place where the poster falls off the wall:

- Pop only strictly taller buildings. The condition is `>` on the pile top against the current bar, so equal-height buildings stay on the pile and stack up together. That is deliberate: the leftmost of two equal buildings eventually gets resolved with a width stretching across its equal neighbour, while the neighbour was already measured on its own turn with a narrower width. The other convention, popping on `>=` as well, also works, but then the boundaries swap strictness: left becomes strictly shorter, right becomes shorter-or-equal. Either convention is fine. Mixing the pop condition of one with the boundary story of the other is the bug. This note uses strict `>`, with left boundary shorter-or-equal and right boundary strictly shorter, exactly as set out above.
- Width comes from boundaries, not from counting. After popping, the new pile top is the nearest building on the left that did not get popped, meaning shorter or equal. Width is current position minus that boundary position minus one. If the pile is empty, the boundary is the imaginary position `-1` before the street starts, which is why the code writes `-1` instead of skipping the measurement.
- The `0` sentinel is doing real work, not decoration. Without it, buildings still on the pile at the last position never get resolved, and you need a second cleanup loop that re-derives the same widths with the street end as the right boundary. The imaginary building is that cleanup loop, folded into the main walk. That is the traffic cone from [[foundations/core-patterns]] again, wearing a hard hat.

This is the same waiting pile from [[stack/daily-temperatures]], turned sideways. There, a warmer day resolved colder waiting days and stored a distance. Here, a shorter building resolves taller waiting buildings and stores a width. Same push, same pop, same one walk, different question asked of the pop. Whenever the answer for each element depends on the first shorter or first taller thing beside it, and that boundary is what you are really measuring, keep the pile sorted by height and let arrivals resolve everyone they tower over, or are towered over by.

Post-credit scene: the poster company gets its board, area `10`, and Maya pockets the cheque without a flicker. "Same pile," she says, stacking the last chairs. "Shorter buildings resolve taller ones, warmer days resolve colder ones. You are seeing the shape now. One more saucer problem before bed, and then tomorrow we work the morning line."
