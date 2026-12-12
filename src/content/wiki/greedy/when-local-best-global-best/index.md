---
title: "When Local Best = Global Best"
description: "Why greedy works sometimes and completely fails other times."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["greedy"]
isPinned: false
growthStage: "blooming"
chapter: "17.1"
---

### Overview

Cold open, Maya replaces the biscuit plate with a coin-change trap so small it fits under a thumbnail. Coins `1, 3, 4`, target `6`. Greedy takes the biggest coin that fits, `4`, then needs `2` as `1 + 1`, three coins total. The quieter route, `3 + 3`, uses two coins and wins, and your greedy hand never even saw it, because taking the `4` felt like progress the whole way down. "Local best," Maya says, sliding the `3`s toward you like evidence. "Global second place. That is the whole cautionary tale of this chapter in six rupees."

Greedy is safe exactly when a swap argument exists: take any optimal solution, whatever it contains, and show it can be reshaped to include your greedy first choice without getting worse, then recurse on what remains. Activity selection in [[greedy/activity-selection]] passes this test cleanly, since the earliest-finishing event can always replace the first event of an optimal schedule and frees the schedule no later than before. Coin change with arbitrary denominations fails it, as the `4` above proves, because the biggest coin spends budget that two medium coins would spend better. The test is never "does greedy feel natural here", it is "name the exchange": which optimal solution did I just assume, and what exactly do I swap, and why does nothing downstream get worse?

Two structural smells predict greedy safety before any proof is attempted. A monotone frontier, where your choices only ever shrink a feasible region in one direction, like the farthest-reach pointer in [[greedy/jump-game]], makes local choices safe because keeping options open is never punished. A matroid-flavoured exchange structure, earliest finish times and minimum spanning trees from [[graphs/minimum-spanning-tree]] being the famous citizens, makes greedy choices interchangeable with optimal ones. Their absence is the warning smell: overlapping subproblems where the same future gets revisited under different pasts, choices that spend a shared budget in competing denominations, orderings where a locally cheap step blocks a globally necessary one. Those smells point at [[dp]], whose notebook exists precisely to price futures your hand cannot see.

```js
// the counter-test every greedy draft must survive before it is believed
function greedyIsSafe(choice, optimalSolution) {
  // name the swap: can choice replace the first differing pick of any optimal solution
  // without making the total worse or breaking feasibility downstream?
  // if the answer needs hand-waving, stop and fetch the DP notebook
}
```

That pseudo-function is deliberately empty, because its job is a question, not code. Run it out loud on every greedy candidate: what is my local rule, what does it preserve, what exchange argument protects it, what tiny counterexample would break it. Coin systems with canonical denominations like `1, 5, 10, 25` pass in practice because each coin divides the next, swap arguments everywhere. Arbitrary denominations fail on command, as `1, 3, 4` just demonstrated on your snack money. Scheduling by earliest finish passes. Scheduling by earliest start, the tempting calendar instinct from [[intervals]], fails, and [[greedy/activity-selection]] shows the wreckage.

Nisha, who respects a trap that arrives with documentation, pins the coin example above the snack counter next to your empty biscuit plate. "Local best is a claim," she says. "Global best is a theorem. Bring me the theorem, trainee, or bring me the notebook." Maya clears the coins. "Rooms next," she says. "Four greedy proofs in a row, each one earned. Watch for the swap in every single one, and the biscuits are safe."
