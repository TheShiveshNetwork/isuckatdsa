---
title: "Longest Increasing Subsequence"
description: "Finding the longest run of numbers that keeps going up."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["dp"]
isPinned: false
growthStage: "blooming"
chapter: "18.5"
---

### Overview

Cold open, jars in arrival order. Nisha has lined the expedition jars from [[dp/knapsack]] along the counter in the order the delivery van dropped them, heights are what they are, and Maya's new question is about runs: the longest sequence of jars, in arrival order, strictly rising in height, not necessarily neighbours, everybody before everybody in line. "Subsequence, agent," she says, tapping the jar line. "Not substring. Skip freely. Rise strictly. The longest respectable run this delivery can field." Nisha, already chalking a second line beneath the first: "And there are two notebooks for this. The honest quadratic one, and the patience one. Honest first, trainee. Always."

The honest notebook is one state per jar: `dp[i]` is the length of the longest increasing subsequence ending exactly at jar `i`, this jar included as its tallest member. Every run ending at `i` either starts here, length `1`, or extends a run ending at some earlier jar `j` with a smaller height. The transition scans all earlier jars, takes the best `dp[j] + 1` over those with `a[j] < a[i]`, and defaults to `1` when none qualify. The answer is the largest `dp` entry anywhere, because the champion run may end at any jar, not necessarily the last. Cost is a double loop, O(n²), the pair-comparison price the [[sorting]] room paid for its obvious methods, and for café-sized deliveries that honesty is entirely affordable.

```js
// LIS ending at each position: extend the best smaller predecessor - O(n^2)
function lisLength(a) {
  if a is empty:
    return 0
  dp = array of n ones // every jar alone is a rising run of length one
  best = 1
  for i in 1 .. n - 1:
    for j in 0 .. i - 1:
      if a[j] < a[i] and dp[j] + 1 > dp[i]:
        dp[i] = dp[j] + 1 // jar j smaller and earlier, its run extends to i
    if dp[i] > best:
      best = dp[i]
  return best
}
```

Run the delivery heights `10, 9, 2, 5, 3, 7, 101, 18` through the honest table. The `9` extends nothing smaller before it except... it stands at length `1`. The `5` extends `2` to length `2`. The `7` extends `5` (length `2`) into `3`, or `3` into `3`, taking `3`. The `101` extends that `7`-run to `4`. The `18` also reaches `4` through the `7`. Answer `4`, runs like `2, 5, 7, 101` and `2, 3, 7, 18` both witnessing it, and the table never once cared about the jars skipped between members. Subsequence discipline is arrival order plus strict rise, nothing else.

The patience notebook answers the same question in O(n log n) by refusing to store runs at all. Keep a list `tails` where `tails[k]` is the smallest possible tail value of any increasing subsequence of length `k + 1` seen so far, the most forgiving ending a run of that length could hope for. For each new jar height, binary search from [[binarysearch]] finds the leftmost tail at least as tall as it. That position is where this jar belongs: replace that tail with the smaller new height, keeping future runs maximally extendable, or append it as a new longest tail when it exceeds every tail. The tails list is always strictly sorted, which is what licenses the binary search, and its final length is the answer, because a tail exists at every length up to the optimum and no further. The actual subsequence itself is not recoverable from tails alone, a limitation worth stating out loud, because the patience method trades the sequence for its length and does not apologise.

```js
// patience piles: smallest possible tail per length, binary-searched each step
function lisLengthFast(a) {
  tails = [] // tails[k] = smallest tail of an increasing run of length k + 1
  for x in a:
    i = leftmost index in tails with tails[i] >= x // boundary-search style, strictly rising
    if i is past the end:
      tails.push(x) // longest run grew by one
    else:
      tails[i] = x // same run length, smaller tail is strictly better for the future
  return tails.length
}
```

Note the `>=` in the binary search: equal heights replace an equal tail rather than extending it, which enforces strictly increasing runs. Searching for strictly greater instead would count non-decreasing runs, a different question with the same machinery, and swapping the two is the classic patience bug, cousins with the boundary conventions in [[binarysearch/boundary-search]]. Maya watches the tails line shorten and straighten jar by jar. "Honest table for small deliveries, patience piles for the wagon," she says. "Next the notebook learns to grow ranges from the inside out, agent. Balloons, bursts, and intervals that pay by the ends."
