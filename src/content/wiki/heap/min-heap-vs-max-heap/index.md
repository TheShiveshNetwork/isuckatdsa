---
title: "Min-Heap vs Max-Heap"
description: "Always knowing the smallest or biggest item instantly."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["heap"]
isPinned: false
growthStage: "growing"
chapter: "14.1"
---

### Overview

Cold open, Nisha flips the triage board over. Same lunch rush from [[heap]], same forty orders, but now the board's promise is reversed: the biggest urgency number on top gets seen first, and the kitchen's romantic lead, a single candle order for table six, sinks quietly to the bottom where it can do no structural damage. "Min-heap crowns the smallest," Nisha says. "Max-heap crowns the biggest. Same tree, same sifting, opposite champion. The board does not care which end of the scale you worship, agent. It cares that the top is always right." Maya, plating, nods once. "Both of them, tonight. We have a smallest-first problem and a biggest-first problem sharing one pass."

The two heaps differ by exactly one comparison's direction, which is why this note teaches one and names the other. A min-heap promises every parent is less than or equal to its children, so the root is the global minimum. A max-heap promises every parent is greater than or equal to its children, root the global maximum. Push in a min-heap appends the item at the last array slot and sifts up, swapping with the parent while the item is smaller. Pop takes the root, moves the very last item into the root seat, and sifts down, swapping with the smaller child while any child is smaller. Max-heap is word-for-word the same with every comparison flipped. Libraries in most languages ship a min-heap as the default priority queue, and the standard trick for a max-heap is to store negated keys in it, so the smallest negated value is really the biggest original, a disguise that costs one minus sign per item.

```js
// min-heap on an array: champion (smallest) always at index 0
function makeMinHeap() {
  a = [] // tree packed into an array, parent of i is (i - 1) / 2, children 2i+1 and 2i+2
  function push(x) {
    a.push(x) // new item takes the last seat in the tree
    i = a.length - 1
    while i > 0 and a[i] < a[(i - 1) / 2]:
      swap a[i] and a[(i - 1) / 2] // outranks the parent, sift up
      i = (i - 1) / 2
  }
  function pop() {
    top = a[0] // champion leaves with the prize
    a[0] = a.pop() // last item fills the root seat, temporarily lawless
    i = 0
    while true:
      smallest = i
      left = 2 * i + 1
      right = 2 * i + 2
      if left < a.length and a[left] < a[smallest]:
        smallest = left
      if right < a.length and a[right] < a[smallest]:
        smallest = right
      if smallest == i:
        break // promise restored, both children are bigger
      swap a[i] and a[smallest] // sift down toward the smaller child
      i = smallest
    return top
  }
  function peek() {
    return a[0] // champion, no charge, no removal
  }
  return { push: push, pop: pop, peek: peek }
}
```

Run tonight's urgency numbers `5, 1, 9, 3, 7` through the min-heap board. Pushing `5` seats it alone. Pushing `1` sifts it past `5` to the root. By the last push the board reads, level by level, `1` on top with `3` and `9` under it and `5`, `7` below, not sorted, correctly heap-shaped, champion correct. Pop `1`, the `7` lands in the root seat, sifts down past `3`, new champion `3`. Pop `3`, champion `5`. The board never once knew the full ranking `1, 3, 5, 7, 9`. It only ever knew who was next, which is all a triage board, or a scheduler, or a merge of sorted lines, actually needs.

The max-heap version deserves its one paragraph of respect and no more code: flip every comparison, `>` instead of `<` in both sifts, and the root becomes the global maximum. In a library that only offers the min-heap, push the negation of each key and read champions back negated once more, the disguise described above, identical behaviour, one convention to remember instead of two implementations.

Maya flips the board back to smallest-first for the allergy ticket and slides it down the pass. "Champion known, room unsorted, speed intact," she says. "Next, the board gets a bouncer. Only the k most important orders survive the door, and the weakest of them guards it personally."
