---
title: "Sliding Window Maximum"
description: "Tracking the biggest value in a moving window efficiently."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["queue"]
isPinned: false
growthStage: "sprouting"
chapter: "6.3"
---

### Overview

Final scene, 6:47 p.m. Maya drags the specials board out of the storeroom and sets it under the security camera she swears the cafe has owned since opening day and nobody has ever once seen her plug in. Hourly order counts are chalked across it, and the camera frame, an actual brass rectangle she produces from nowhere, slides along the numbers one photograph at a time. "Biggest count in every photograph," she says, and the frame clicks to a stop over the first three numbers like a shutter finding its moment.

Evening, cafe nearly closed, and Maya brings back an old friend from [[arrays/sliding-window]]: the camera frame. Today the frame photographs hourly order counts written on the specials board: `1, 3, -1, -3, 5, 3, 6, 7`. Maya wants the biggest count in every photograph, frame width `3`, sliding one hour at a time. The photos are `[1, 3, -1]`, `[3, -1, -3]`, `[-1, -3, 5]`, `[-3, 5, 3]`, `[5, 3, 6]`, `[3, 6, 7]`, and their maximums are `3, 3, 5, 5, 6, 7`. The naive way rescans each frame from scratch, three checks per photo here, `k` checks per photo in general, O(nk) work while the camera stands still re-measuring what it already saw.

The candidate line from [[queue/monotonic-deque]] removes the rescanning. As the frame slides right one position per tick, Maya keeps only the positions that can still become the maximum of a future frame, in decreasing value order, front of the line always the current frame's biggest count. Three moves per tick, exactly the two gates of the deque plus the camera:

- The front person may have slid out of the frame on the left. If their position is at or before `i - k`, they are outside, pop from the front. One check, O(1).
- The newcomer at position `i` kicks weaker candidates out of the back, smaller or equal, because they are dominated forever: smaller, and expiring no later than the newcomer. Same rule as the last note.
- Push the newcomer on the back. If the frame is full, `i` at least `k - 1`, read the answer off the front person's value.

The brass frame clicks right. A huge early number slides out of the left edge and Maya watches it go the way you watch a suspect leave a photograph: with relief that the candidate line remembered to evict it.

```js
// maximum of every window of size k, one walk - O(n) time, O(k) space
function slidingWindowMaximum(nums, k) {
  dq = [] // candidate positions in decreasing value order, front is the maximum
  ans = []
  for i in 0 .. nums.length - 1:
    if dq.length > 0 and dq[0] <= i - k:
      dq.popFront() // slid out of the frame on the left, reign over
    while dq.length > 0 and nums[dq[dq.length - 1]] <= nums[i]:
      dq.popBack() // weaker than the newcomer and expires no later, dominated
    dq.pushBack(i)
    if i >= k - 1:
      ans.push(nums[dq[0]]) // frame full, front of the line is its maximum
  return ans
}
```

Walk the specials board once with Maya. Frame fills at `i = 2` with the line holding positions of `3` then `-1`, front `3`, answer `3`. As the frame slides, `-3` joins the back and changes nothing up front, answer stays `3`. The `5` arrives: the `3` at the front has just slid out of the frame, `-1` and `-3` get kicked out of the back, and `5` becomes the front, answering `5` for the next two frames. Then `6` kicks out `5` and `3` behind it, front `6`. Finally `7` kicks out the `6`, front `7`. Answers in order: `[3, 3, 5, 5, 6, 7]`. Notice the front of the line only ever changes when the reigning maximum expires out of the frame or a bigger newcomer takes the throne. Nobody rescans a finished frame.

Two details decide whether this photograph is sharp:

- The expiry check uses positions, and it runs before the newcomer joins. A candidate at position `p` is inside the current frame exactly when `p > i - k`. Leaving the check out means a huge early value, like a `7` at position `0` with frame size `3`, haunts answers long after it has slid out of every photo. That ghost maximum is the most common bug in this pattern.
- The frame must be full before the first answer. Positions before `i = k - 1` are the camera still half-open over the front of the board. Recording anything there answers a question nobody asked, for a window that does not exist yet.

## Closing Time

Maya switches off the specials board. Today gave you three lines to remember. The door line gave you fairness: first in, first out, and the warning that removing from the front of an array shuffles everybody. The two plate piles gave you a line built from piles, reversing twice and pouring only when the serving pile runs dry. The candidate line gave you both gates at once: newcomers kick weaker people out of the back, expired people leave from the front, and the front person is always the answer.

Tomorrow, when a problem asks for the maximum or minimum of every sliding window, or keeps a group that expires in arrival order while asking for its champion, do not rescan the group. Stand a decreasing line of candidates at the counter, let strong arrivals clear the weak from behind, let time clear the front, and read the answer off the person standing first.

Maya locks up for the second night in a row, tired in the good way. "Same time tomorrow," she says. "Bring the pile. And the line. We are going to need both."

Post-credit scene: the frame clicks shut on the last photograph, the biggest count standing at the front of the candidate line like it was photographed posing. Maya locks the cafe for the second night running and, as if it just occurred to her, writes three words on the specials board in fresh chalk: "Bring the dolls."
