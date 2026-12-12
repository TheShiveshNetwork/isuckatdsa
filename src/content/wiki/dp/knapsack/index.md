---
title: "Knapsack"
description: "Packing the most value into a bag with limited space."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["dp"]
isPinned: false
growthStage: "blooming"
chapter: "18.4"
---

### Overview

Cold open, one suitcase, hard deadline, departure at six. Maya dumps the expedition gear on the cafe counter, the [[matrix]] city map still underneath as packing tissue, and lays out the problem in objects: each item has a weight and a value, the suitcase has one capacity, everything either goes in whole or stays behind. "Best haul the suitcase can carry," she says. "Zero-one, agent. In or out, no sawing an item in half, Nisha has checked twice." Nisha, clipboard like a customs officer: "State is items decided times capacity available. Say it before you pack a thing."

State it fully: `dp[i][c]` is the best value achievable considering the first `i` items with capacity `c`. The transition is the packing decision itself, made once per item. Skip item `i`, and the best value is whatever the first `i - 1` items achieved at the same capacity. Take item `i`, allowed only if its weight fits, and the value is that item's value plus the best of the first `i - 1` items at the reduced capacity. The answer is the better of skipping and taking, every cell a tiny customs hearing. Base row and column are zero, no items or no room means no value, and filling by increasing items and capacity guarantees both predecessors are already written, the [[dp/recognizing-dp]] order law holding in suitcase form.

```js
// 0/1 knapsack, one rolling row: capacity runs backwards so each item is used once
function knapsack(weights, values, capacity) {
  dp = array of capacity + 1 zeroes // dp[c] = best value filling exactly up to c
  for each item with weight w and value v:
    for c in capacity down to w:
      if dp[c - w] + v > dp[c]:
        dp[c] = dp[c - w] + v // take it, if that beats skipping it at this capacity
  return dp[capacity]
}
```

The backwards capacity loop is the chapter's most consequential arrow of time, and Maya makes you trace the crime it prevents. Run the capacity loop forwards instead, and when item `i` is being decided, `dp[c - w]` may already include item `i` itself, written earlier in this same pass, so the suitcase smuggles the same object in twice, thrice, like a traveller withering under customs for a parrot in every pocket. Running capacity from high to low means `dp[c - w]` still holds the notebook page from before this item existed, the state `dp[i-1][c-w]` in rolling-row disguise, and the item is decided exactly once. Compare [[dp/1d-dp]] coin change, where unlimited coins wanted the forwards loop precisely because reuse within the pass was the point. Same table, opposite arrow, each correct for its reuse law. Loop direction is never decoration in this chapter. It is the difference between packing a suitcase and inventing luggage.

Pack three expedition items, weights `1, 3, 4` and values `15, 20, 25`, capacity `7`, as the answer key. The table settles on taking the weight-`3` and weight-`4` items for value `45`, against `40` from pairing the first and third items, and no single item, value `25` at best, survives contact with the combinations. Every cell along the way was a skip-or-take hearing decided once, notebook pages turning only backwards in capacity so each gear item faced the suitcase exactly one time.

Maya snaps the suitcase shut on the winning haul and sits on it once, experimentally. "Packed once, valued honestly," she says. Nisha is arranging the expedition jars in a rising line by the counter, heights in the order they arrived. "Next notebook problem is about runs, trainee. Longest line that only ever goes up. And it has a trick with piles that makes the quadratic table look almost quaint."
