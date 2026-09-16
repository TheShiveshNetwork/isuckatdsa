---
title: "Backtracking"
description: "Exploring a maze with a pencil and an eraser."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["backtracking"]
isPinned: true
growthStage: "sprouting"
chapter: "8"
---

### Overview

Forget the word backtracking for a second. Picture a hotel with infinite hallways. It is not a normal hotel. Every time you reach an intersection, the hallway splits into 3 or 4 or 10 new hallways. You are looking for the one hallway that leads to the rooftop party. You have only two tools - a pencil and an eraser.

You walk in, you pick the left hallway and you draw an arrow on the wall with your pencil so you remember you went left. You keep walking. Another split, you pick the middle hallway, another arrow. Then you hit a dead end. A wall. No party.

Most people would cry here. You do not. You pull out the eraser, you erase that last arrow, you walk back one step, and you try the next hallway. That walk back and erase is literally what backtracking means.

That is the entire chapter. Everything from [[backtracking/subsets-permutations-combinations]] to [[backtracking/n-queens]] to [[backtracking/word-search]] is just this hotel, just with different rules for what counts as a dead end.

## Why this hotel keeps showing up

In [[recursion]] we met the lazy boss. The boss says "I will do one tiny piece, my intern will do the rest." Backtracking is that same boss, but now the boss is an explorer. He does not have one intern. He has one intern per hallway.

At each intersection he tells every intern "you go explore your hallway and report back." Each intern reaches another intersection and does the same thing. That is recursion + branching. It is also the same deep walk you saw in [[graphs/bfs-vs-dfs]], just on a tree you are building as you walk, not a tree someone gave you.

The tree is called the decision tree. Every node is a choice you made so far. Every edge is a new choice. The root is "I have chosen nothing yet." Leaves are "I cannot go further," either because you found the party or you hit a wall.

## Brute force vs backtracking - the eraser makes you smart

Plain brute force would list every single possible full path, then at the end check if it is valid. That is like walking every hallway to the very end even when you can already see it is a dead end from far away.

Backtracking is lazier and smarter. You check early. The moment you know this hallway can never lead to the party, you stop, erase, and turn back. That early stop is called pruning. It is the same early exit idea from [[foundations/core-patterns]] where we said "leave the party when you found your friend."

- Need to place queens but two already attack each other in [[backtracking/n-queens]]? Dead end. Erase and try next column. No need to place the other 6 queens.
- Building brackets in [[backtracking/generate-parentheses]] and you already have more closes than opens? Dead end. Erase.
- Adding numbers in [[backtracking/combination-sum]] and your sum already passed the target? Dead end.

You still might explore a lot. Worst case the hotel is huge and you do explore everything. But in practice the eraser saves you from wandering forever.

## The two questions that tell you it is this hotel

If a problem says any of these, your brain should whisper backtracking hotel:

1. "Find all possible..." or "Generate all..." - they want every leaf that reaches the party. See [[backtracking/subsets-permutations-combinations]] and [[backtracking/generate-parentheses]].

2. "Does there exist a way..." or "Count the ways..." with choices and constraints - they want to know if any path reaches the party or how many do. See [[backtracking/word-search]] and [[backtracking/n-queens]].

If they also give you a small `n` like `n <= 10` or `n <= 20`, that is the interviewer telling you "exponential is okay, just explore the hotel." If `n` was 100000, they would expect [[dp]] or [[greedy]], not this.

## What you carry in your pockets

While you walk, you only ever carry one bag. Call it `path` or `current` or `bag`. It holds the arrows you have drawn so far. When you go deeper you add one arrow to the bag. When you backtrack you remove that same arrow from the bag. One shared bag, one pencil, one eraser. Every problem reuses that bag.

The next chapter [[backtracking/choose-explore-un-choose]] will give that dance a name. Remember the hotel and the bag and you will never forget which line comes before the recursive call and which line comes after.

Next up, we learn the three-step dance you do at every single intersection.
