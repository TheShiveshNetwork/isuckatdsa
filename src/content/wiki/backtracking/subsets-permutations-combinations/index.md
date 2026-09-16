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

Same hotel from [[backtracking]] and same dance from [[backtracking/choose-explore-un-choose]], just three different party invitations. Your friends are `A, B, C`. Let's throw three different parties and watch how the guest list changes.

This is the page people mix up the most, so let's make it impossible to mix up again.

## Story 1 - Subsets: Who is coming for tea?

Maya throws a tea party. She says "any group of my friends can come, in any size, even empty, even everyone. Order does not matter." Tea does not care if `A` arrived before `B`.

So for `[A, B, C]` the guest lists are:

```
[]  [A]  [B]  [C]  [A,B]  [A,C]  [B,C]  [A,B,C]
```

That is 2^n groups. How do you build them with the costume shop dance?

You walk the line once, left to right. At each friend you make a yes or no decision. Pick him in your bag or skip him, then move to the next friend. You never go backwards.

The trick is the `start` pointer. It says "I have already decided about everyone before `start`, now I only decide about people from `start` onward." That forward-only rule stops you from making the same group twice like `[A,B]` and `[B,A]` - tea does not need both.

```js
// subsets - order does not matter, forward only
function subsets(nums) {
  ans = []
  path = []

  function dfs(start) {
    ans.push([...path]) // every stop is a valid tea group, even empty

    for i in start .. nums.length - 1:
      path.push(nums[i])  // 1. choose
      dfs(i + 1)          // 2. explore with next friend onward
      path.pop()          // 3. un-choose
  }

  dfs(0)
  return ans
}
```

Notice `ans.push` is at the top, before the loop. Every node in the hotel hallway is an answer, not just the leaves. Remember that for the next story.

## Story 2 - Combinations: Pick exactly K for movie night

Now Maya says "I can only take exactly 2 friends to the movie." Same tea logic, but you only want groups of size 2.

```
[A,B]  [A,C]  [B,C]
```

Code? Exact same as subsets, you just add a bouncer at the door.

```js
// combinations - k out of n, same forward dance
function combine(nums, k) {
  ans = []
  path = []

  function dfs(start) {
    if path.length == k:
      ans.push([...path])
      return // full van, do not add more
    if path.length + (nums.length - start) < k:
      return // prune - not enough friends left to fill van, like in [[foundations/core-patterns]] early exit

    for i in start .. nums.length - 1:
      path.push(nums[i])
      dfs(i + 1)
      path.pop()
  }

  dfs(0)
  return ans
}
```

Still `i + 1`. Still forward only. If you needed combinations that sum to a target, you would keep the forward `i + 1` and add a sum check - that is exactly [[backtracking/combination-sum]].

## Story 3 - Permutations: Photo line, order matters

Now Maya says "Line up for a photo. Who stands first matters." Groups `[A,B]` and `[B,A]` are now different. Order matters, so you cannot just go forward.

For `[A, B, C]` there are 6 lines:

```
[A,B,C]  [A,C,B]  [B,A,C]  [B,C,A]  [C,A,B]  [C,B,A]
```

You are no longer asking "should I include this friend?" You are asking "who stands in position `pos` next?" Anyone who is not already in the line can go next. So you need a notebook to remember who is already used.

```js
// permutations - order matters, need used notebook
function permute(nums) {
  ans = []
  path = []
  used = array of false size nums.length // same bouncer from [[hashing/seen-it-before]]

  function dfs() {
    if path.length == nums.length:
      ans.push([...path]) // only leaves are answers now
      return

    for i in 0 .. nums.length - 1:
      if used[i] == true: continue // already in photo line

      used[i] = true
      path.push(nums[i]) // 1. choose

      dfs()              // 2. explore - position filled, try next position

      path.pop()         // 3. un-choose
      used[i] = false    // erase from used notebook too
  }

  dfs()
  return ans
}
```

Spot the differences, they are tiny but they are the whole exam:

- Subsets and combinations loop from `start` to end and call `dfs(i + 1)`. Permutations loop from `0` to end and use `used`.
- Subsets saves answer at every node. Permutations saves only when `path.length == n`.

## The "oh no duplicates" fix

If your friends list is `[A, A, B]` with duplicate letters or numbers, naive dance will spit duplicate tea groups. Sort first, then when you are in the loop, if `i > start and nums[i] == nums[i-1]` then skip it. You are saying "I already tried this same letter at this same layer, do not try it again." The first copy at this layer handles all groups for that letter.

```js
for i in start .. nums.length - 1:
  if i > start and nums[i] == nums[i-1]: continue // same letter, same layer, skip
  path.push(nums[i])
  dfs(i + 1)
  path.pop()
```

Same fix works for permutations with `used`, just check `if used[i-1] == false` extra.

## How to never confuse them again

Tea party = subsets = yes or no for each person, forward only, every hallway is an answer.

Movie van = combinations = subsets but stop at size k.

Photo line = permutations = who stands next, need used set, loop over everyone.

Next time you see "generate all..." look at the story. Tea, van, or photo? Then you already know whether to use `start` or `used` and where to save your answer. And yes, all three are just choose, explore, un-choose from [[backtracking/choose-explore-un-choose]] wearing different hats.
