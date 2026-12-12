---
title: "Greedy"
description: "Always grabbing the best-looking snack right now."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["greedy"]
isPinned: true
growthStage: "blooming"
chapter: "17"
---

### Overview

Cold open, the snack counter, 4 p.m. Nisha has left a plate of the good biscuits exactly at eye level while briefing you, which Maya identifies, correctly, as a hostile act. "Grab the best-looking one right now," Maya says, watching your hand. "That is a greedy algorithm, agent. Locally irresistible. Globally, sometimes brilliant, sometimes a trap with icing on it. This whole chapter is learning to tell the two apart before your hand closes." Your hand closes. The biscuit is excellent. The lesson is on its way.

A greedy algorithm makes the best local choice at every step and never looks back, trusting that a strong enough property of the problem turns local bests into a global optimum. Sometimes that trust is a theorem. Sometimes it is a sugar rush. The difference is never vibes, whatever the snack counter suggests, it is a proof-shaped reason specific to the problem: an exchange argument showing any optimal solution can be swapped to include your greedy first pick without loss, or a monotone frontier that can never shrink, or a total that must stay non-negative around a loop. Every room in this chapter pairs a greedy choice with its reason, because in interviews the choice is ten seconds of code and the reason is the entire answer.

Here is the counter tour, in order:

- [[greedy/when-local-best-global-best]] - the meta-lesson first: when grabbing the best now is provably safe, and a tiny counterexample where it eats a much better future
- [[greedy/activity-selection]] - earliest-finishing events first, the calendar problem from [[intervals]] wearing its greedy crown
- [[greedy/jump-game]] - hopping across the flooded storeroom on stepping stones, tracking the farthest reach instead of enumerating jumps
- [[greedy/gas-station]] - one starting point around a circular delivery route, found by blaming the station after every failed tank
- [[greedy/partition-labels]] - splitting a chalk string into the fewest pieces that never cut a letter's family in half
- [[greedy/greedy-plus-heap]] - cafe expansion projects, where the greedy choice needs a heap to even ask what is affordable, the [[heap]] chapter's board back on duty

One warning before the first biscuit is harmed. Greedy algorithms are the fastest way to write a confident wrong answer ever devised, because they always produce an answer instantly and only sometimes produce the right one. Step one in every room is therefore not code. It is the question Maya asks you with her hand still hovering: _why can nothing better hide behind this local choice?_ If the answer comes with a swap, an exchange, or a frontier that cannot shrink, grab boldly. If the answer is "it feels right", put the biscuit down and fetch [[dp]], whose notebook remembers exactly the futures your hand is ignoring.
