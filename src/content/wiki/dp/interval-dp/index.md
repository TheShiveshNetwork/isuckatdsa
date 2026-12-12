---
title: "Interval DP"
description: "Burst balloons - solving problems defined over ranges."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["dp"]
isPinned: false
growthStage: "blooming"
chapter: "18.6"
---

### Overview

Cold open, balloons over the cafe street festival. Maya has strung a line of numbered balloons across the function room, `3, 1, 5, 8`, and the game is bursting them in some order for coins: bursting balloon `i` pays the product of its neighbours at that moment, phantom balloons worth `1` guard both ends of the line forever. "Maximum coins," she says, knot of the first balloon already between her fingers. "Order is everything, because neighbours change as balloons pop. The notebook here thinks in ranges, agent. Small ranges first." Nisha, chalking a segment diagram, adds the handler's warning: "Left to right will lie to you. Inside out only."

Interval DP is the notebook organised by range length instead of by position, and the state is always a segment with two fixed boundary values standing guard outside it. For burst balloons, the state `solve(l, r)` means: maximum coins obtainable by bursting every balloon strictly between boundary indices `l` and `r`, boundaries themselves never burst, currently neighbours of the whole remaining segment. The transition picks which balloon inside bursts last: if balloon `k` is the final pop in this range, its neighbours at that moment are exactly the boundaries `l` and `r`, paying `a[l] × a[k] × a[r]`, and everything before it splits into two independent subranges, `(l, k)` burst first and `(k, r)` burst second, orders between the halves irrelevant because the last-burst balloon insulates them from each other. Trying every `k` as last, memoizing every range, gives O(n³) states times choices, the standard interval price, with phantom `1`s padded at both ends so edge balloons have neighbours to multiply against.

```js
// burst balloons: last pop in a range pays with its boundaries, halves split cleanly
function burstBalloons(nums) {
  a = [1] + nums + [1] // phantom guards at both ends, worth 1 forever
  memo = {} // "l,r" -> best coins bursting everything strictly between l and r
  function solve(l, r) {
    if r - l <= 1:
      return 0 // no balloons between the boundaries, nothing to burst
    if memo has [l, r]:
      return memo[l, r]
    best = 0
    for k in l + 1 .. r - 1:
      // k bursts last in this range: boundaries l and r are its neighbours then
      coins = a[l] * a[k] * a[r] + solve(l, k) + solve(k, r)
      if coins > best:
        best = coins
    memo[l, r] = best
    return best
  }
  return solve(0, a.length - 1)
}
```

Run the festival line `3, 1, 5, 8` through the range notebook and the answer is `167`, achieved by bursting `1` first for `3 × 1 × 5 = 15`, then `5` for `3 × 5 × 8 = 120`, then `3` for `1 × 3 × 8 = 24`, then `8` alone for `1 × 8 × 1 = 8`. The range recursion discovers this without enumerating orders: at the whole segment, trying `8` as the last pop pays `1 × 8 × 1` plus the optimal `3, 1, 5` subproblem, and every other last-choice candidate competes honestly. The last-pop framing is the insight worth stealing, because first-pop thinking couples the halves through shifting neighbours, while last-pop thinking freezes the boundaries as neighbours and splits the range into independent halves. Whenever a problem's cost depends on neighbours, boundaries, or parentheses nesting, ask what happens last in the range, and interval DP is usually waiting there.

Filling order mirrors the insight for tabulation fans: ranges grow by length, `1`-balloon ranges first, then `2`-balloon ranges, up to the whole line, every subrange strictly smaller than its parent already written. Memoized recursion from [[dp/recognizing-dp]] walks the same ranges on demand and only visits ranges the question actually asks about. Left-to-right single-index filling cannot work here, and Nisha's warning is the reason: a range's answer needs answers from ranges inside it in every position, not merely a prefix to its left, so length, not position, is the filling axis. That one sentence, fill by increasing length, is the whole orientation of interval DP, from burst balloons to optimal matrix-chain multiplication to every removing-boxes cousin in the wild.

Maya lets the last phantom balloon swing gently on its string. "Last pop pays most," she says. "Ranges grow from the inside. Next notebook leaf, the answers stop living in tables and start rippling up Dev's family chart itself. Robbery, agent, with alarms wired between parent and child."
