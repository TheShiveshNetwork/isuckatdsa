---
title: "Dynamic Programming"
description: "A notebook where you write down answers so you never solve the same problem twice."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["dp"]
isPinned: true
growthStage: "blooming"
chapter: "18"
---

### Overview

Cold open, a fresh notebook arrives on the cafe counter, courtesy of Nisha, who has opinions about people's record-keeping since approximately forever. Maya opens it to a page headed by the smallest doll from [[recursion/recursion-classics]]: `fib(5)` took fifteen calls because nobody wrote anything down, and her younger self, the one who opened the same doll fifteen times, is looking at the page like a suspect photo. "Dynamic programming," Maya says, "is the notebook. Solve a piece once, write the answer where the next piece can find it, and the explosion becomes a line." Nisha initials the cover. "Finally," she says, "training paperwork that pays."

Dynamic programming is recursion with memory, or iteration with a plan, and the two descriptions are the same machine viewed from opposite ends of [[recursion/call-stack-visualization]]. Top-down, memoization: write the recursive function exactly as the dolls taught, `trust the smaller subtree`, and before computing any call, check the notebook, a map from subproblem to answer, returning the written answer if present and recording every fresh one before returning. Bottom-up, tabulation: skip the recursion, identify the order subproblems depend on, usually increasing size, and fill a table in that order so every cell's ingredients are ready when needed. Memoized recursion explores only subproblems the original question actually reaches. Tabulation fills its whole declared table, reachable or not. Same notebook, different handwriting, and fluency means translating between them without breaking a sweat.

Every DP table in this chapter answers four questions before a single cell is filled, and Nisha makes you state all four out loud, clipboard style, before touching code. What is the state, the smallest question worth writing down, usually a position, a capacity, a mask, a range. What is the transition, how one state's answer is built from smaller states, the combining step from [[trees/trust-the-smaller-subtree]] in ledger form. What are the base cases, the solid smallest dolls whose answers are known with no combining. And in what order do states get computed, increasing size being the usual guarantee that ingredients precede dependents. Get those four sentences right and the code is transcription. Get any one wrong and the table diligently computes confident nonsense, which is why DP bugs feel unfair: the machinery is faithful, it is only ever as honest as the state definition fed into it.

Here is the ledger tour, in order:

- [[dp/recognizing-dp]] - spotting the two entry requirements, overlapping subproblems and optimal substructure, and the memo-versus-table translation drill
- [[dp/1d-dp]] - one-dimensional notebooks: stairs, robbing houses without triggering alarms, coin change in fewest coins, and splitting words the dictionary allows
- [[dp/2d-dp]] - two-dimensional tables: counting grid routes, editing one string into another, and the longest common subsequence hiding between two strings
- [[dp/knapsack]] - the packing problem that lends its name to a hundred tables: capacity as the second dimension, and why the capacity loop must run backwards
- [[dp/longest-increasing-subsequence]] - the longest rising run of values, computed quadratically by honest tables and logarithmically per step by patience piles and binary search
- [[dp/interval-dp]] - ranges that grow by length from the inside out, bursting balloons and every cousin where the last decision splits a range in two
- [[dp/tree-dp]] - answers that ripple up Dev's family chart from [[trees]], robbing a house tree without alerting parent and child at once
- [[dp/bitmask-dp]] - sets as bit rows, the travelling salesman's route remembered as visited-mask plus last stop

One boundary keeps this chapter honest at the door. Greedy from [[greedy]] also builds answers piece by piece, but its pieces are commitments made forever without a notebook, justified by an exchange argument or not made at all. DP is the opposite temperament: when overlapping futures make any single local commitment unsafe, write everything down and let the table arbitrate. If you can name the exchange argument, grab the snack. If you cannot, reach for the notebook. Maya opens the ledger to a blank first page. "State, transition, base, order," she recites. "Say all four, agent, and the table fills itself."
