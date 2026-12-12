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

Cold open, snack counter, second shift of the exam. A brass till dings somewhere above the maze like a starting pistol, and Maya's voice, amused and entirely too awake: "Exact change, agent. Seven rupees, plates on the shelf, and the eternal question of the till: may a plate be used twice, or does the till eat it?" She slides the tray across the counter with two fingers, like evidence.

Third room of the paper maze from [[backtracking]], and the costume trunk is gone. In its place, a snack counter. On the shelf sit plates priced `2, 3, 6, 7`, and above the counter a display reads today's target: `7`. Maya's challenge, exactly as the snack shop always asks it: make exactly `7` using those plates. The bag from [[backtracking/choose-explore-un-choose]] is now a tray, the dance is unchanged, but the tray also carries a running total, and the display is watching it. Order still does not matter, `[2, 2, 3]` and `[3, 2, 2]` are the same pile of snacks, so the walk stays forward-only like the tasting box in [[backtracking/subsets-permutations-combinations]], or Maya will make you count the same purchase twice and charge you for both.

The whole problem then squeezes into one question, the one-character difference this room exists to teach: after you use a plate, may you use that same plate again? Two versions of the challenge hang side by side on the counter, and they differ by a single step in the recursive call.

Version one, reusable plates. Each price shelf holds unlimited plates, so after choosing plate `i` you explore again from `i`, staying on the same shelf. Target `7` from `[2, 3, 6, 7]` gives exactly two trays: `[2, 2, 3]` and `[7]`. Notice `[2, 2, 3]` uses the `2` plate twice, which the staying-at-`i` call is precisely what allows.

The till display ticks with every plate you set down. Maya's finger drums once against the counter, polite as a countdown, and the sorted price tags grin in ascending order like they know something.

```js
// combination sum I - reuse allowed, stay at the same plate
function combinationSum(nums, target) {
  nums.sort((a, b) => a - b) // prices ascending, so overshoot prunes the rest
  ans = []
  path = []
  function dfs(start, sum) {
    if sum == target:
      ans.push(copy of path) // exact change, tray complete
      return
    for i in start .. nums.length - 1:
      if sum + nums[i] > target:
        break // sorted prices: every later plate costs even more, all overshoot too
      path.push(nums[i]) // 1. choose
      dfs(i, sum + nums[i]) // 2. explore, stay at i, this plate may be reused
      path.pop() // 3. un-choose
  }
  dfs(0, 0)
  return ans
}
```

Walk it honestly, because the trace changes what people think the code does. Choose `2`, sum `2`. Choose `2` again, sum `4`. Choose `2` a third time, sum `6`. Now at sum `6` the loop tries the `2` plate again: `6 + 2` overshoots `7`, and because prices are sorted the `break` stops the whole loop, no tray at sum `8` is ever built. Backtrack, erase that third `2`, tray is `[2, 2]` at sum `4`. The loop moves to the `3` plate: `4 + 3` is `7`, exact change, `[2, 2, 3]` saved. Backtrack all the way out, eventually the lone `7` plate saves `[7]`. Two trays, no overshoot tray ever constructed. That `break`, not a check after choosing, is the prune doing its job before the pencil moves.

Version two, one-time plates. Maya flips the sign on the shelf: exactly one of each price exists. Now `[2, 2, 3]` is impossible, there is only one `2` in the building, and target `7` gives only `[7]`. The dance changes by one character: explore from `i + 1`, moving past the used plate forever.

```js
// combination sum II - each plate once, move forward past it
function combinationSumOnce(nums, target) {
  nums.sort((a, b) => a - b)
  ans = []
  path = []
  function dfs(start, sum) {
    if sum == target:
      ans.push(copy of path)
      return
    for i in start .. nums.length - 1:
      if i > start and nums[i] == nums[i - 1]:
        continue // duplicate price at this layer, already tried, same trays would result
      if sum + nums[i] > target:
        break // sorted, later plates only pricier
      path.push(nums[i]) // 1. choose
      dfs(i + 1, sum + nums[i]) // 2. explore past this plate, it is gone now
      path.pop() // 3. un-choose
  }
  dfs(0, 0)
  return ans
}
```

That duplicate skip deserves its own breath, because it is the version of this room nobody expects. Suppose the shelf accidentally holds three indistinguishable `2` plates, as in `[2, 5, 2, 1, 2]` with target `5`. Without the skip, the dance happily reports `[1, 2, 2]` once per choice of which physical `2` plates were picked, three identical trays wearing different price tags. Sorting puts the twins together, and the skip says: at this junction, once a `2` has been tried as the next plate, do not try another `2` as the next plate. The `i > start` guard is the subtle half. It skips duplicates only among sibling choices at the same junction, never across depths, so `[1, 2, 2]` remains reachable using two `2`s at different levels of the tray. Skip across depths and you would ban the second `2` entirely, and the answer would vanish.

Sort is doing two jobs at once in this room, and naming them beats memorising them. First, pruning: with prices ascending, the first plate that overshoots the target condemns every later plate too, so `break` replaces checking them one by one, and this only works because snack prices are positive, each addition makes the sum bigger, never smaller. Second, de-duplication: equal prices must sit side by side before the sibling skip can see them. Lose the sort and both tricks collapse, which is why this room always sorts on entry.

Pin the counter rules to the wall:

- Reusable plates? Explore from `i`, stay on the same shelf.
- One-time plates? Explore from `i + 1`, move past the used plate.
- Duplicate plates? Sort, then skip `i > start` with the same price as the previous choice at this junction.
- Positive prices and a sorted shelf? Overshoot means `break`, not `continue`, because later choices only cost more.

Same pencil and eraser from [[backtracking]], same tray bag, one running total added. Next room trades the counter for a chessboard, and the neighbours get considerably angrier in [[backtracking/n-queens]].

Post-credit scene: the till rings exact, the tray comes back empty, and Maya sweeps the price plates aside to reveal a chessboard underneath, eight queens standing in a row like a jury. "Counters are kind," she says. "Queens glare."
