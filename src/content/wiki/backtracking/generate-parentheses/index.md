---
title: "Generate Parentheses"
description: "Building every valid way to balance a set of brackets."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["backtracking"]
isPinned: false
growthStage: "sprouting"
chapter: "8.6"
---

### Overview

Cold open, the craft table, final room, dawn leaking grey around the maze edges. A box of bracket beads clicks open under Maya's hands, black beads and white beads, `n` of each, and the prize at the centre of the labyrinth is finally in sight through the last corridor. "String every balanced bracelet," she says, threading the first two beads with insulting ease. "Opens are promises. Closes are payoffs. Never spend a payoff you have not promised."

Last room of Maya's paper maze, and the floor tiles are swept up. On the craft table sits a box of bracket beads, `n` opening beads `(` and `n` closing beads `)`, and the final challenge: string every possible bracelet that is balanced. Balanced means two things at once, and only two: at no point along the string have you closed more than you opened, and by the end the totals match exactly. For `n = 1` there is one bracelet, `()`. For `n = 2`, two: `(())` and `()()`. For `n = 3`, five. No board, no grid, no tray this time. The bag from [[backtracking/choose-explore-un-choose]] is just the string built so far, the pencil is the last bead added, and the eraser pops it off. Same maze, smallest room, cleanest rules.

The beauty of this room, and the reason it finishes the chapter, is that the dead-end check is folded into the choices themselves. Carry two counters as you build, how many opens placed and how many closes placed, the bouncer's clickers from [[hashing/frequency-map]] doing bead duty. At every position there are at most two corridors, and each corridor has a gate condition:

- Add `(`, only if opens placed are still fewer than `n`. You cannot spend a bead you do not have.
- Add `)`, only if closes placed are fewer than opens placed. You cannot close what is not yet open. This single inequality is the entire balance rule, applied at the moment of choosing.

Notice what those two gates make impossible. The string `")("` can never be drawn, because at the empty string the close gate reads `0 < 0` and stays shut. A string like `"((("` with `n = 2` can never be drawn, because the open gate closes at `n`. The walk never generates an invalid bracelet and then rejects it. It simply never steps into invalid corridors, which is pruning at its purest from [[backtracking]]: the check happens before the pencil moves, so no eraser is even needed for branches that do not exist. For `n = 3`, the walk visits exactly `5` finished bracelets instead of building all `64` possible six-bead strings and filtering the failures out at the end. Brute force builds everything and checks. This room checks by construction.

Two counters click softly as the beads go on, open and close, open and close, and Maya's hand hovers over the box without choosing, because the whole room is the choosing.

```js
// generate parentheses - two gates, no invalid string is ever drawn
function generateParenthesis(n) {
  ans = []
  path = []
  function dfs(open, close) {
    if open == n and close == n:
      ans.push(copy of path as a string) // full length, gates kept it balanced
      return
    if open < n:
      path.push('(') // 1. choose an opening bead
      dfs(open + 1, close) // 2. explore
      path.pop() // 3. un-choose
    if close < open:
      path.push(')') // 1. choose a closing bead, only past an unmatched open
      dfs(open, close + 1) // 2. explore
      path.pop() // 3. un-choose
  }
  dfs(0, 0)
  return ans
}
```

Walk `n = 2` around the craft table once, counters in hand. Empty string, counters `0, 0`: only the open gate is open, bead `(`. Counters `1, 0`: both gates open. Take the open branch first, counters `2, 0`, now only the close gate stands open, twice in a row, bracelet `(())`, saved. Back up, erase, take the close branch from counters `1, 0` instead: string `()`, counters `1, 1`, close gate shuts because `1 < 1` fails, open gate gives the second `(`, then `)` finishes `()()`, saved. Two bracelets, every wrong corridor gated shut before a bead was spent, and the eraser still popping after every branch so the sibling choices start from the same clean string.

People sometimes miss that this is backtracking at all, because in [[backtracking/n-queens]] the check was a notebook glance and in [[backtracking/word-search]] it was a letter comparison, while here the check hides inside the two `if`s. It is the same dance with the prune promoted into the choice list itself. Try a corrupt choice and there is nothing to corrupt: the corridor does not exist. That is the direction every backtracking problem wants to evolve, prune earlier until the invalid moves are not even offered. When you meet a problem and cannot find its gates, the fallback from the earlier rooms still works, try the choice, check it against your notebooks and totals, prune if it fails. The gates are a refinement, not a requirement.

## Closing Time

Maya holds the finished maze map up to the light, pencil lines and eraser smudges covering the whole paper, and picks up the eraser one last time, more out of respect than need. Six rooms, one bag, one dance. The maze itself gave you the shape: a decision tree walked depth-first, dead ends erased on sight. The costume trunk gave you the steps, hat on before the call, hat off after, with a copy saved before either. The invitations taught you to ask whether order matters and whether size is capped, `start` for groups, `used` for lines. The snack counter taught you that `i` versus `i + 1` is the difference between reuse and one-time use, and that sorted prices plus a sibling skip handle reuse limits and duplicates. The chessboard corner taught you threads and notebooks, `row - col` and `row + col`, added and deleted as one move. The tile floor taught you to borrow the board as your bag, chalking and restoring the letter underneath. And the craft table taught you the cleanest prune of all, gates that never offer an invalid bead.

So tomorrow, when a problem says generate all, find whether one exists, or count the ways, and the choices branch wider than the page, you will not reach for a new idea. You will reach for the maze map. Open the bag, ask what choices the next junction allows, prune what is already a dead end, choose, explore, un-choose, and copy the bag only when it holds a complete answer. The eraser is not an admission of failure. In this chapter it was always the smartest tool in the box.

Maya finally wipes the chalkboard clean, writes one line underneath where the recursion joke used to be, and locks up behind you. Her new sign reads simply: "Draw in pencil. Erase without fear. Every dead end is information." Underneath, in the smallest chalk of all: "Sorting tomorrow. Bring snacks."

Post-credit scene: the prize room opens on an empty storeroom full of unsorted jars, because Maya's exams always end where the next job begins. "Sorting tomorrow," she says, handing you the first ugly jar. "Bring snacks. We are going to argue with the whole shelf."
