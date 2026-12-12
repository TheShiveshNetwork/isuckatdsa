---
title: "Subsets, Permutations, Combinations"
description: "Generating every possible grouping or ordering of a set."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["backtracking"]
isPinned: false
growthStage: "sprouting"
chapter: "8.2"
---

### Overview

Cold open, the tasting room. The labyrinth spits you out in front of a counter laid with three ingredients and a card in Maya's handwriting that changes three times depending on how she is feeling about you personally. "Groupings or orderings, agent," the card reads. "Pick wrong and the maze remembers. The traps here are not walls. They are duplicates of yourself, arriving at the same prize by the same corridor twice." She taps the counter. "Today we learn to tell a box from a line."

Same paper maze from [[backtracking]], same hat-on-hat-off dance from [[backtracking/choose-explore-un-choose]], and now Maya hands you three party invitations in a row. This is the page people mix up most, so we will make it impossible to mix up: same friends `A, B, C`, three different rules, three different dances that differ by almost nothing. The differences are tiny. They are also the entire exam.

First invitation, the tasting box. Maya packs a box from today's ingredients, any group at all, even empty, even everything. Order inside the box does not matter, because a tasting box with `A` then `B` tastes the same as `B` then `A`. For `[A, B, C]` the boxes are `[]`, `[A]`, `[B]`, `[C]`, `[A,B]`, `[A,C]`, `[B,C]`, `[A,B,C]`: `2^n` boxes for `n` ingredients. These are subsets.

Walk the ingredients once, left to right, with a `start` pointer marking the first ingredient you have not decided about yet. At each junction you may take any ingredient from `start` onward into the bag, then explore from just after it, `i + 1`. Forward only, never backwards, so the same box can never be packed twice in two orders. And because any size box is a valid answer, including empty, you copy the bag into the answers at every junction, not only at the leaves. Every hallway in this room is a prize.

Maya watches your hand hover over the first ingredient the way a dealer watches a first card. Somewhere behind the tasting counter, copies of yourself are already packing the same box twice, and she is letting them, so you can feel the smell of it.

```js
// subsets - any group, forward only, save at every junction
function subsets(nums) {
  ans = []
  path = []
  function dfs(start) {
    ans.push(copy of path) // every junction is a valid box, even the entrance
    for i in start .. nums.length - 1:
      path.push(nums[i]) // 1. choose this ingredient
      dfs(i + 1) // 2. explore, deciding only about later ingredients
      path.pop() // 3. un-choose
  }
  dfs(0)
  return ans
}
```

Second invitation, the movie van. Maya can take exactly `2` friends to the film tonight. Same tasting-box walk, same forward-only `start`, but now the bouncer at the van door only lets full groups of `k` in, and sends back any branch that can never fill the van. For `[A, B, C]` with `k = 2`: `[A,B]`, `[A,C]`, `[B,C]`. These are combinations, subsets with a size limit, and the dance changes by exactly two lines: stop and save when the bag reaches size `k`, and prune when the ingredients remaining from `start` are too few to ever reach `k`.

```js
// combinations - exactly k, same forward walk, bouncer at size k
function combine(nums, k) {
  ans = []
  path = []
  function dfs(start) {
    if path.length == k:
      ans.push(copy of path) // van full, this group is an answer
      return
    if path.length + (nums.length - start) < k:
      return // prune: not enough friends left in the corridor to fill the van
    for i in start .. nums.length - 1:
      path.push(nums[i]) // 1. choose
      dfs(i + 1) // 2. explore forward only
      path.pop() // 3. un-choose
  }
  dfs(0)
  return ans
}
```

Third invitation, the photo line. Maya lines `A, B, C` up for a photo and who stands first matters, so `[A,B]` and `[B,A]` are different prizes now. There are `6` lines: `ABC, ACB, BAC, BCA, CAB, CBA`. The question at each junction flips: not "should I take this friend?" but "who stands in the next position?" Anyone not already in the line may stand next, so the forward-only `start` pointer is useless here, you loop over everyone every time, and you need a used notebook to remember who is already standing in the photo, the guest-list idea from [[hashing/seen-it-before]] doing guard duty. Answers live only at the leaves now, a full line, because a half-filled photo is not a photo.

```js
// permutations - order matters, loop over everyone, used notebook decides
function permute(nums) {
  ans = []
  path = []
  used = array of false, one per friend // the "who is already in" notebook
  function dfs() {
    if path.length == nums.length:
      ans.push(copy of path) // line complete, and only now
      return
    for i in 0 .. nums.length - 1:
      if used[i] == true:
        continue // already standing in the photo
      used[i] = true
      path.push(nums[i]) // 1. choose who stands next
      dfs() // 2. explore, fill the next position
      path.pop() // 3. un-choose
      used[i] = false // erase from the notebook too, or nobody can stand there again
  }
  dfs()
  return ans
}
```

One wrinkle waits behind all three invitations: duplicate friends. If the list is `[A, A, B]`, the naive dance packs the same group more than once, because the two `A`s look identical but sit in different chairs. The cure differs by dance, and saying which cure goes with which dance is worth marks. For the forward dances, subsets and combinations, sort first so duplicates sit side by side, then at each junction skip a choice when `i > start` and this ingredient equals the previous one: this layer already tried that letter, trying its twin here would only rebuild the same groups. For permutations, sort first as well, but the skip needs one extra guard tied to the used notebook: skip when `i > 0`, the ingredient equals the previous one, and that previous twin is currently unused. In words, an identical twin may be chosen only after its earlier twin has already been chosen somewhere in the line, which forces duplicates into one fixed relative order and kills the repeats. Same friends, same sort, two different skip lines. Do not swap them.

Now pin the three invitations to the wall so they never blur again:

- **Tasting box, subsets:** yes-or-no per friend, forward only from `start`, save at every junction. Order never matters.
- **Movie van, combinations:** the tasting box with a size limit `k` and a not-enough-left prune. Still forward only, order never matters.
- **Photo line, permutations:** who stands next, loop over everyone, `used` notebook decides, save only at full length. Order is the whole point.

Next time a problem says generate all, ask Maya's three questions before writing code: is order a different answer here, is there an exact size, and does every halfway bag count or only complete ones? Answer those, and the dance from [[backtracking/choose-explore-un-choose]] picks its own costume.

Post-credit scene: the tasting boxes are stacked, the van seats filled, the photo line developed, and Maya is carrying your three answers to the till like trophies. "Groups, sizes, orderings," she recites. "Now the till gets a question about your tray that has ruined better agents than you."
