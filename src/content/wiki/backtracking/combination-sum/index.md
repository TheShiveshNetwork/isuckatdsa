---
title: "Combination Sum"
description: "Picking numbers (reusable or not) that add up to a target."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["backtracking"]
isPinned: false
growthStage: "sprouting"
chapter: "8.3"
---

### Overview

You are in a snack shop with Maya, but now there is a cash counter with a display that says `target`. On the shelf are plates with numbers like `[2,3,6,7]` and the price tag is the number itself. Maya challenges you - "make me exactly `7` rupees using those plates. You can reuse a plate as many times as you want."

How would you try it with your bag from [[backtracking]] and the dance from [[backtracking/choose-explore-un-choose]]?

You dump your bag on the counter, you look at the display, you keep trying plates, but you go forward only like in [[backtracking/subsets-permutations-combinations]] tea party, otherwise you will count `[2,2,3]` and `[2,3,2]` as different and Maya will laugh at you. Order does not matter here.

## Version 1 - You can reuse the same plate again and again

Target `7` with `[2,3,6,7]`. Answers are `[2,2,3]` and `[7]`. Note `[2,2,3]` uses `2` twice. Reuse is allowed.

The dance is almost the same as subsets, but you carry a running total. You stand at `start`, you try each plate from `start` onward, you add it to your bag and to your sum, you explore, you erase.

The one weird difference is the recursive call stays at `i`, not `i + 1`. Because you are allowed to use the same shelf again. The hotel hallway loops back to itself.

```js
// combination sum 1 - reuse allowed, try same plate again
function combinationSum(nums, target) {
  nums.sort((a,b) => a - b) // sort so we can prune early
  ans = []
  path = []

  function dfs(start, sum) {
    if sum == target:
      ans.push([...path])
      return
    if sum > target:
      return // overpaid, prune like in [[foundations/core-patterns]]

    for i in start .. nums.length - 1:
      if sum + nums[i] > target: break // sorted, further plates only bigger

      path.push(nums[i])   // 1. choose
      dfs(i, sum + nums[i]) // 2. explore, stay at i to allow reuse
      path.pop()           // 3. un-choose
  }

  dfs(0, 0)
  return ans
}
```

Play it mentally for target `7`:

- pick `2` sum=2 -> pick `2` sum=4 -> pick `2` sum=6 -> pick `2` sum=8 over, erase last 2 -> pick `3` sum=7 hey ans `[2,2,3]` -> back, erase ...
- That `dfs(i, ...)` is why you could pick `2` three times.

If you mistakenly wrote `dfs(i+1, ...)` you would only get `[7]`. That tiny `i` vs `i+1` is the entire question and the fastest way to lose marks.

## Version 2 - You can use each plate only once

Maya changes rule. "One plate, one use. There is only one of each on the shelf." Now with `[2,3,6,7]` target `7`, only `[7]` works, `[2,2,3]` is not allowed because you would need two `2`s and there is only one.

Same shop, one character change:

```js
// combination sum 2 - use once, move to i + 1
for i in start .. nums.length - 1:
  path.push(nums[i])
  dfs(i + 1, sum + nums[i]) // i + 1, cannot stay, plate gone after use
  path.pop()
```

That is exactly the combinations photo vs tea split from [[backtracking/subsets-permutations-combinations]]. Reuse = stay, use once = move forward.

## Version 3 - Shelf has duplicates, like `[2,5,2,1,2]` need target `5`

Shopkeeper accidentally put three `2`s on display, all look identical. Naive dance will give you `[1,2,2]` three times and interviewer will frown.

Same fix as before - sort, and at the same layer skip same number after you already tried it:

```js
nums.sort((a,b) => a-b)
for i in start .. nums.length - 1:
  if i > start and nums[i] == nums[i-1]: continue // same shop layer, already tried this price
  path.push(nums[i])
  dfs(i + 1, sum + nums[i])
  path.pop()
```

That `i > start` skip is your de-duplication friend from subsets. You skip the duplicate only at the same depth, not across different depths. So `[1,2,2]` can still use two `2`s from different depths, you just do not start the same depth twice with another `2`.

## Why we sorted

Two reasons, both worth it:

1. Pruning. If `sum + nums[i] > target` and shelf is sorted, you know every plate after `i` is even bigger, so `break` right away. Without sorting you would have to try them all pointlessly.

2. De-duplication. Skipping `nums[i] == nums[i-1]` only works if duplicates are next to each other.

## Remember snack shop forever

- Reusable plates? Stay at `i`.
- One time plates? Go to `i + 1`.
- Duplicate plates? Sort and skip `i > start and same as before`.

Same pencil and eraser from [[backtracking]], same tea party forward-only walk, just now your bag has a running total display. Next up in [[backtracking/n-queens]] we give the bag a chessboard and the warden gets a lot stricter.
