---
title: "Top K Elements"
description: "Keeping only the K most important items as you go."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["heap"]
isPinned: false
growthStage: "growing"
chapter: "14.2"
---

### Overview

Cold open, the dinner rush is over and the bouncer problem begins. Maya wants tonight's top `2` urgency tickets kept on the pass, the two plates the kitchen ships first tomorrow, and the board from [[heap/min-heap-vs-max-heap]] is about to get a door policy. "Every order that arrives gets compared to the weakest champion we currently admit," Nisha says, stationing herself at the pass clipboard. "Beat the weakest admitted order and you take its seat. Fail, and the door stays shut. The board only ever holds k tickets, agent, and the weakest of those k stands at the root where everyone can see it." Maya, reading over her shoulder: "A bouncer with a memory of exactly k faces."

That bouncer logic is the whole top-k pattern, and its heap choice surprises people exactly once: to keep the k largest items, maintain a min-heap of size k. The root of a min-heap is the smallest admitted item, the weakest champion, the threshold every newcomer must beat. Until the board holds k items, everyone is admitted without a contest. After that, a newcomer smaller than or equal to the root is turned away in O(1) by a single glance at the champion, and a newcomer bigger than the root replaces it, pop and push, in O(log k). The board never holds more than k items, so memory is O(k) no matter how long the delivery line runs, and the running time is O(n log k), which for small k is a whisper next to sorting all n items in [[sorting]].

```js
// the k largest values, kept by a bouncer heap of size k - O(n log k) time, O(k) space
function topK(nums, k) {
  if k == 0:
    return []
  board = empty min-heap // admitted tickets, weakest champion at the root
  for x in nums:
    if board.size < k:
      board.push(x) // door still open, everyone admitted so far
    else if x > board.peek():
      board.pop() // weakest admitted ticket loses its seat
      board.push(x) // newcomer beats the threshold, takes the seat
    // otherwise the door stays shut, x is turned away in O(1)
  return all values in board // the k largest, heap order unspecified
}
```

Run tonight's urgency numbers `5, 1, 9, 3, 7` past Nisha's door with `k = 2`. The board admits `5`, then `1`, full, weakest champion `1` on the root. `9` beats `1`, takes its seat, board holds `5, 9`, weakest now `5`. `3` fails against `5`, turned away. `7` beats `5`, takes its seat. Final board, `7` and `9`, the top two, and the other three numbers were each judged by one glance at the root. Notice the final answer lives in the heap unordered, level by level, because the board's job was admission control, not ceremony. If the caller wants them presented largest-first, sorting k items costs O(k log k) once, a rounding error the bouncer happily pays at closing time.

The mirror problem, k smallest, flips the bouncer to a max-heap: admit up to k, the strongest admitted item guards the root, newcomers must be smaller than it to take a seat. Same door, opposite guest list, and the one-line summary Nisha writes on the clipboard is worth memorising in her words: "To keep the biggest k, guard the smallest of them. To keep the smallest k, guard the biggest of them." The guard always stands at the root, automatically. That is what the heap from [[heap/min-heap-vs-max-heap]] is for.

Maya collects the two surviving tickets and pins them above the pass. "The board remembers faces, not the whole crowd," she says. "Next patient: one specific rank walks in, and the bouncer needs to name it without letting the others through at all."
