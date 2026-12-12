---
title: "Recognizing DP"
description: "Spotting overlapping subproblems and optimal substructure."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["dp"]
isPinned: false
growthStage: "blooming"
chapter: "18.1"
---

### Overview

Cold open, Nisha audits Maya's notebook from [[dp]] before a single problem is allowed into it. She does not read the answers. She reads the questions the notebook has been asked so far, checking each one against a two-line entry requirement she keeps on an index card, and holds the card up like a licence inspector. "Two stamps," she says. "Overlapping subproblems, and optimal substructure. Earn both stamps, trainee, or the notebook stays shut and you go back to [[greedy]] with biscuits." Maya, delighted: "She loves a gatekeeping moment. It is her whole personality in one card."

Stamp one, overlapping subproblems: the natural recursion revisits the same smaller questions again and again, so those answers are worth writing down. Fibonacci from [[recursion/recursion-classics]] is the mugshot: `fib(3)` is needed by both `fib(4)` and `fib(5)`, and naive recursion reopens it, and everything under it, exponentially. Sorting a shelf, by contrast, passes no recurrence at all, and a problem whose subproblems never repeat has nothing to memoize, the notebook would hold answers each used exactly once. Stamp two, optimal substructure: an optimal answer must be assemblable from optimal answers to its pieces, so `fib(n)` from optimal `fib(n-1)` and `fib(n-2)` qualifies, and so does every transition in this chapter, coins from smaller amounts, routes from smaller grids, packed bags from smaller capacities. A problem whose best whole answer cannot be built from best answers to parts, because parts must compromise against each other beyond a shared state, fails the second stamp no matter how often subproblems repeat. State design is precisely the art of choosing pieces where both stamps hold, which is why [[dp]] opens by interrogating the state before the transition.

```js
// top-down memoization: the recursive doll, with a notebook check at the door
function solve(state) {
  if notebook has state:
    return notebook[state] // written answer, zero recomputation
  if state is a base case:
    return base answer // solid smallest doll, base case
  answer = combine solve(smaller states) // trust the smaller submemos
  notebook[state] = answer // write it down before returning, exactly once
  return answer
}

// bottom-up tabulation: same answers, filled in dependency order, no recursion at all
function solveBottomUp(problem) {
  table = fresh notebook // every state declared in advance
  fill base states directly // solid dolls first
  for state in increasing size order:
    table[state] = combine table[smaller states] // ingredients precede dependents
  return table[whole problem]
}
```

The translation between those two is mechanical once the state is honest, and practising it on Fibonacci is the rite of passage. Memoized, `fib(5)` asks `fib(4)` and `fib(3)`, remembers both, and the middle doll `fib(3)` is computed once despite two requests, collapsing fifteen calls to six notebook entries. Tabulated, the table fills `0, 1, 1, 2, 3, 5` left to right, two rolling values sufficing because each answer only needs its two left neighbours, the space optimisation every 1D room in [[dp/1d-dp]] will exploit: a full written table is the honest default, rolling variables are the same table with the older pages torn out because rereading them is provably finished. Choose memoization when reachable states are a sparse subset of conceivable ones, recursion trees that prune themselves. Choose tabulation when the state order is obvious and an iterative loop is safer than a call pile under [[recursion/call-stack-visualization]] depth limits. Both are the notebook. Nisha's stamps decide eligibility, not handwriting.

Maya closes the audit with both stamps thumped onto the card, loud enough to hear in the storeroom. "Overlapping, optimal," she recites. "Earn the stamps and the notebook opens. Next room runs a one-dimensional table up a staircase, and I expect you to count the ways without reopening a single step twice."
