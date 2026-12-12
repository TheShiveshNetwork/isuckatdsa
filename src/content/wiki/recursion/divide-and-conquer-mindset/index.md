---
title: "Divide and Conquer Mindset"
description: "Breaking a big problem into smaller identical problems."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["recursion"]
isPinned: false
growthStage: "sprouting"
chapter: "7.3"
---

### Overview

Cold open, the counter, later. Maya produces a second, stranger instrument from the biscuit tin: a trick doll that does not nest but splits, one shell opening into two half-size dolls side by side, each painted with exactly half a picture. "Grandmother's party piece," she says, and splits it with a flourish. "Some problems are not chains, agent. Some problems are twins in a trench coat. Open one, find two, open both, and see what the shape does to your pile."

So far on Maya's shelf every doll opened the same way: one doll inside, slightly smaller, a chain from [[recursion/base-case-and-recursive-case]]. But Maya's grandmother also owned a trick set. Open one of those dolls at the counter and it does not contain one smaller doll. It splits into two half-size dolls, side by side, each painted half a picture. Open each half and each splits again. That splitting shelf is divide and conquer, and the picture to keep is shape: chains become trees.

Divide and conquer asks three questions, in the same breath every time:

- Split: can the big problem be cut into smaller pieces of the same kind, ideally halves? A list cut in the middle is the classic move.
- Solve: solve each piece by calling yourself, trusting the smaller pieces exactly like the smaller dolls in [[recursion]]. No new trust needed, just smaller input.
- Combine: join the piece answers into the big answer with one plain step. Add two half-sums. Merge two sorted halves. Pick the half that can contain the target.

The smallest pieces are still solid dolls with nothing inside, the base cases from before: an empty range sums to `0`, a single item is its own answer. What changes is only the shape of the opening. A chain peels one item at a time and stands `n` dolls tall. A splitting doll peels the problem in half, so the pile from [[recursion/call-stack-visualization]] only grows about `log n` tall: each level halves what remains. The total work is another story, and honesty matters here: summing the halves still touches every item once, O(n) work in a wide tree. Divide and conquer does not magically make summing faster. It pays off when combining is cheap and whole halves can be thrown away or ordered, which is why searching a sorted list in [[binarysearch]] follows only one half down, and sorting in [[sorting]] leans on exactly this shelf.

Two half dolls stand side by side in the lamplight, each holding half a painted postcard. Maya splits the first half again with her thumbs and grins at your expression. "Twins inside twins. The pile stays shallow. The table fills up. Watch both.

```js
// sum by splitting, indices instead of copying slices - shape is the lesson
function sumRange(nums, lo, hi) {
  // the range is nums[lo] up to but not including nums[hi]
  if (lo >= hi) {
    return 0; // empty piece, smallest doll
  }
  if (hi - lo == 1) {
    return nums[lo]; // single item piece, also a smallest doll
  }
  mid = (lo + hi) / 2; // floor of the middle, halves differ by at most one
  leftSum = sumRange(nums, lo, mid); // first half doll, solved by a smaller you
  rightSum = sumRange(nums, mid, hi); // second half doll, same trust
  return leftSum + rightSum; // combine with one plain addition
}
```

Open `sumRange` over `[1, 2, 3, 4]` as a tree on the counter, top doll first:

- `[1, 2, 3, 4]` splits into `[1, 2]` and `[3, 4]`, answers added at the end.
- `[1, 2]` splits into `[1]` and `[2]`. `[3, 4]` splits into `[3]` and `[4]`.
- Four single dolls answer themselves. Combining back up: `1 + 2 = 3`, `3 + 4 = 7`, top level `3 + 7 = 10`.

That tiny tree shows every level asking the same three questions. Split the range, trust the halves, add. Depth stayed at `2` splits for `4` items because every split halved the problem. A chain peeling one item at a time would have needed a waiting frame for every step down a single path. Same answer, different shelf shape, and shape is what decides whether a pile overflows and whether untouched halves can be skipped entirely.

One boundary keeps this shelf separate from the greatest hits in [[recursion/recursion-classics]]: here the two halves are disjoint, no overlap, each piece solved once. When the halves overlap and the same smaller doll gets reopened over and over, you have left divide and conquer and wandered into repeated work, which is a different problem with a notebook-shaped cure waiting in [[dp]].

Whenever a big problem can be cut into same-shaped halves and the answers glued back with one honest step, do not peel it one layer at a time. Split the doll, trust both halves, combine. Chains peel, trees split, and knowing which shelf your problem lives on is half the thinking.

Post-credit scene: the split dolls reassemble into one postcard of the cafe, complete, and the two halves click together overhead like evidence adopted. "Shallow pile, wide table," Maya says, closing the tin halfway. "Now the branches that do not split evenly. The ones that multiply."
