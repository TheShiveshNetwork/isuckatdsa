---
title: "Greedy + Heap"
description: 'Combining "grab the best now" with a priority queue.'
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["greedy"]
isPinned: false
growthStage: "blooming"
chapter: "17.6"
---

### Overview

Cold open, expansion plans, chalked on the storeroom wall. Maya wants a second cafe van and the board shows `k` projects she could still buy this season, each needing a minimum capital to start and returning a profit on completion, projects in any order but at most `k` of them, starting capital `w`. "Greedy alone," Maya says, tapping the board where a huge-profit project demands capital nobody has yet, "drowns at the first locked door. Heap alone has nothing to be greedy about. Together, agent, they run a business. Unlock what you can afford, take the fattest profit unlocked, repeat. Show me capital compounding."

The composite pattern is the [[heap]] chapter's champion board wearing a greedy promise from [[greedy/when-local-best-global-best]]. Sort projects by required capital once. Keep a pointer walking that sorted list, unlocking every project whose capital requirement current wealth satisfies, pushing each unlocked project's profit into a max-heap. Then spend one of the `k` moves: pop the biggest unlocked profit, add it to capital, and that capital growth may unlock the next sorted batch on the following round. Repeat at most `k` times or until nothing affordable remains. Greedy's exchange argument here is the heap's champion logic: among currently affordable projects, any optimal sequence's next pick can be swapped for the maximum-profit affordable one without lowering the capital reachable afterwards, because more capital can only unlock a superset of projects for the remaining moves. The heap exists because "maximum profit among affordable" must be re-asked after every unlock, and a champion board answers in O(log n) while a rescan of the project list answers in O(n) per round. Sort once, unlock in batches, pop champions. Total O(n log n).

```js
// maximise capital in at most k projects: unlock by sorted capital, spend by heap profit
function ipo(k, w, profits, capital) {
  projects = pairs of [requiredCapital, profit] sorted by requiredCapital ascending
  best = empty max-heap of profits // unlocked projects waiting for a move
  unlocked = 0 // pointer into the sorted projects
  money = w
  for move in 1 .. k:
    while unlocked < projects.length and projects[unlocked].requiredCapital <= money:
      best.push(projects[unlocked].profit) // this door opens at current capital
      unlocked = unlocked + 1
    if best is empty:
      break // nothing affordable remains, season over at current capital
    money = money + best.pop() // fattest unlocked profit funds the next round
  return money
}
```

Run a small expansion board. Starting capital `2`, at most `2` projects. Projects need capital and return `[1, 2]`, `[2, 3]`, `[4, 5]` in profit terms of `(required, profit)`. Round one unlocks the first two, heap holds profits `2` and `3`, pop `3`, money becomes `5`. Round two unlocks the `4`-capital project, heap holds `2` and `5`, pop `5`, money finishes at `10`. Two moves, both rounds spent on the fattest unlocked profit, and the locked jackpot project was never greedily grabbed illegally, it was unlocked by compounding, which is the entire difference between this room and a naive biggest-first grab. Skip a round's unlock sweep and the heap offers yesterday's options at today's prices, the composite pattern's favourite stale-ticket bug, cousin to the stale entries in [[graphs/dijkstra]].

Nisha initials the expansion board with the air of a woman reviewing a budget she has privately already approved in her head. "Unlock, champion, compound," she recites. "Greedy needs a board to see its choices, and the board needs a rule to stay honest. Both, together, run the business." Maya caps the chalk and reaches, with enormous theatrical hunger, for the biscuit plate from the chapter's first scene. "Proofs earned, snacks paid for," she says. "Tomorrow we open the notebook. Everything dynamic, agent, is about to get written down so nobody has to solve it twice."
