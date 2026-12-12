---
title: "Bitmask DP"
description: "Tracking which items you've used with a row of on/off switches."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["dp"]
isPinned: false
growthStage: "blooming"
chapter: "18.8"
---

### Overview

Cold open, the light board from the storeroom, a panel of little switches Maya has been saving for exactly this notebook page. `n` switches in a row, one per delivery stop on tomorrow's route, each switch up meaning visited, down meaning still waiting, and Maya flips them in sequence with her thumbnail like dealing a hand. "The route so far, agent," she says, "is this row of switches. Not the list of stops. The switches. Twelve stops, twelve bits, every route the van could have taken is a pattern on this board." Nisha, studying the board with handler intensity: "State is which switches are up, and where the van stands. Two questions, one row. That is the whole trick and I will be checking both answers."

Bitmask DP is the notebook from [[dp]] where the state includes a set, and sets of up to about twenty items fit in a single integer as a row of bits, the switchboard from [[bitman/bitmask-as-a-set]] arriving early exactly as Maya promised. Bit `i` of the mask is set precisely when item `i` is in the set, visited, chosen, included. The mask is the state because routes, assignments, and packings remember the past only through which items have been used, never through the order they were used in, the order being encoded in the second half of the state. The travelling salesman problem is the chapter's set-piece: start at stop `0`, visit every stop exactly once, return home, minimise total distance. Its state is `(mask, last)`, the visited switches and the van's current stop, because from the same visited set standing at different stops, the future costs genuinely differ. Transition tries every unvisited stop as next, sets its bit, adds the road, and the notebook state count is `2^n × n`, exponential in stops, which is honest arithmetic for an NP-hard-flavoured problem and exactly why masks cap out around twenty items before the board itself becomes the problem.

```js
// travelling salesman: dp[mask][last] = cheapest route visiting mask's stops, ending at last
function tsp(dist) {
  n = dist.length
  FULL = (1 << n) - 1 // every switch up, all stops visited
  dp = table of 2^n rows by n columns, all infinity
  dp[1][0] = 0 // only stop 0 visited, van parked there, cost zero
  for mask in 0 .. FULL:
    for last in 0 .. n - 1:
      if bit last of mask is unset or dp[mask][last] is infinity:
        continue // this state cannot stand here, skip it in O(1) suspicion
      for nxt in 0 .. n - 1:
        if bit nxt of mask is set:
          continue // already visited, switching it again is a revisit
        newMask = mask with bit nxt set // flip that stop's switch up
        if dp[mask][last] + dist[last][nxt] < dp[newMask][nxt]:
          dp[newMask][nxt] = dp[mask][last] + dist[last][nxt] // cheaper route to same state
  answer = infinity
  for last in 1 .. n - 1:
    answer = min(answer, dp[FULL][last] + dist[last][0]) // drive home from the last stop
  return answer
}
```

Walk the board on four stops. From `(mask 0001, last 0)` costing `0`, the van extends to every unvisited stop, writing three states at cost of one road each. From each of those, extensions flip a second switch, and the notebook fills mask by mask across all `2^4` board patterns, every state remembering only the cheapest way to stand there. The board patterns where a switch pattern is unreachable from `last` stay at infinity and are skimmed past by the guard. When the full mask `1111` is filled, each `last` column holds the cheapest tour ending there, and closing the loop home from each candidate picks the global optimum. Six orders of three middle stops exist on a four-stop board, and the table effectively priced all of them while storing `16 × 4 = 64` cells, the sharing being the entire point: routes converging on the same `(mask, last)` state diverge nowhere in the future, so keeping only the cheapest arrival is safe, optimal substructure from [[dp/recognizing-dp]] in switchboard dress.

The bit operations themselves get their full chapter next in [[bitman]], and this room only borrows four of them fluently: setting a bit with OR, testing a bit with AND against its power of two, clearing or excluding with AND-NOT patterns, and iterating submasks with the `sub = (sub - 1) & mask` shrink that enumerates every subset of a set. Learn those four gestures here in costume, because the bit-manipulation chapter will teach them without the van attached, and the DP above is where they earn their living in interviews. The exponential state count is the honest boundary, stated by Nisha without sentimentality: twenty stops is a million masks, twenty-five is a board nobody flips by hand, and problems sized beyond that want greedy highways from [[greedy]] or heuristics, not a bigger notebook.

Maya flips the last switch down and the board goes happily dark. "Visited set, current stop, notebook full," she recites. "Tomorrow we learn what the switches themselves are made of, agent. Light board rules, bit by bit, no van attached. Bring sunglasses." Nisha initials the board's corner. "Finally a chapter with a manual," she says. "I have been waiting to annotate one."
