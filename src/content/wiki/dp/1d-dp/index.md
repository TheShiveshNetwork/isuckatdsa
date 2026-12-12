---
title: "1D DP"
description: "Climbing stairs, house robber, coin change, and word break."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["dp"]
isPinned: false
growthStage: "blooming"
chapter: "18.2"
---

### Overview

Cold open, stairs. Maya has chalked a staircase up the storeroom wall, ten steps to the storage loft where the good cocoa lives, and a house rule taped to the third step. "You may climb one step or two at a time," she reads. "Count the ways to the top without ever counting the same landing twice. Notebook out, agent. This is the one-dimensional room, and everything in it is a line of states asking their left neighbours for answers." Nisha, on step two, timing nothing, purely exhibiting the problem: "Ways to reach step `i`, trainee. That is the whole state. Say it."

State that sentence and the table writes itself. Ways to reach step `i` comes from exactly two smaller landings: step `i - 1` by a single stride, step `i - 2` by a double. Transition is addition, base cases are the ground and the first step, one way each, and filling left to right gives the table `1, 1, 2, 3, 5, 8, ...`, Fibonacci in climbing boots, as [[dp/recognizing-dp]] promised. Two rolling variables replace the whole notebook here because each answer only ever reads its two left neighbours, older pages torn out once rereading is provably finished. That rolling trick is the signature economy of the whole 1D room, and every problem below uses a version of it.

House robber changes the question, not the table shape. Houses in a row hold money, robbing two neighbours triggers the alarm, maximise the haul. State becomes two values per house: best haul up to here with this house robbed, and with it skipped, two rolling notebooks instead of one, in the style of [[trees/tree-dp]] waiting in a later room. Robbed means previous house skipped and this house's money added. Skipped means the previous best either way carries forward. The answer is the larger of the two at the last house, and the transition is three lines that have ended more interviews than any other in this chapter, because swapping the two updates' order corrupts both.

```js
// robber: two rolling notebooks, robbed-this-house and skipped-this-house
function rob(nums) {
  robbed = 0 // best haul with the previous house taken
  skipped = 0 // best haul with the previous house left alone
  for money in nums:
    newRobbed = skipped + money // take today only if yesterday was skipped
    newSkipped = max(robbed, skipped) // skip today, yesterday either way
    robbed = newRobbed
    skipped = newSkipped
  }
  return max(robbed, skipped)
}
```

Coin change keeps the line and changes the transition to a minimum over predecessors. State is fewest coins to make amount `x`. The last coin spent could be any denomination `c` no bigger than `x`, leaving `x - c` to solve optimally, so the transition tries every coin and takes the minimum of one plus that sub-answer, unreachable amounts parked at infinity and reported as `-1` at the end, the sentinel manners from [[trees/depth-diameter-and-balance]]. Trying coins in the outer loop or the amount in the outer loop computes the same table for unlimited coins, a freedom the [[dp/knapsack]] room will revoke for one-time items, where loop order is law.

```js
// fewest coins for an amount: every last coin is a candidate predecessor
function coinChange(coins, amount) {
  dp = array of amount + 1 infinities // dp[x] = fewest coins summing to x
  dp[0] = 0 // solid smallest doll, no coins needed
  for x in 1 .. amount:
    for c in coins:
      if x >= c and dp[x - c] + 1 < dp[x]:
        dp[x] = dp[x - c] + 1 // spend coin c last, solve the rest optimally
  if dp[amount] is infinity:
    return -1
  return dp[amount]
}
```

Word break closes the room with a boolean table. State is whether the first `i` characters can be segmented into dictionary words. The transition scans backwards from `i`: if the prefix before `j` was segmentable and the substring from `j` to `i` sits in the dictionary set, the bigger prefix is segmentable too. Base is the empty prefix, segmentable trivially, and the dictionary's set membership from [[hashing/seen-it-before]] is the lookup that keeps each transition honest. `"leetcode"` with `leet` and `code` fills true at the end, and the whole problem is one table with a membership test riding shotgun.

Maya chalk-ticks the top step. "Line of states, left neighbours, rolling pages," she recites. "Next room the notebook grows a second dimension and the stairs become a city grid. Bring the map from [[matrix]], agent. We are counting routes, edits, and common ancestors between strings."
