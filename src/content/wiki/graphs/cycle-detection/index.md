---
title: "Cycle Detection"
description: "Figuring out if you can walk in a circle and end up where you started."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["graphs"]
isPinned: false
growthStage: "blooming"
chapter: "16.2"
---

### Overview

Cold open, the grey-coated man is back, walking the same four blocks in the same order for the third time tonight, and Maya watches him the way she watches everything that loops. "A cycle," she says, without looking away from the window. "He returns to a block he has not finished with yet. In a directed city, that is the whole crime: following arrows, you arrive at a node that is still upstream of you, still being explored, still on the current walk." Nisha makes a note in the margin. "Three colours, trainee. White unvisited, grey on the current path, black finished. Grey is where loops hide."

In a directed graph, a cycle is a closed arrow loop, and depth-first search from [[graphs/bfs-vs-dfs]] with three colours spots it by watching the recursion pile's ancestry. Paint every node white at the start. Entering a node paints it grey, it joins the current walk, the pile of ancestors from [[recursion/call-stack-visualization]] wearing colours. Leaving a node, all its outgoing roads explored, paints it black, finished forever. Now follow any arrow. If it points at a white node, descend, normal exploration. If it points at a black node, that branch finished cleanly earlier, no loop through here. If it points at a grey node, the arrow runs back into the current walk itself, into an ancestor still on the pile, and that is a back edge, a closed loop, a cycle, proven on the spot. No grey target, no cycle reachable from this start, and the walk must restart from every remaining white node, because a city graph is rarely one connected piece, as [[matrix/number-of-islands]] taught the map to admit.

```js
// directed cycle hunt: grey means on the current walk, an arrow back to grey is a loop
function hasCycle(adj, n) {
  colour = array of n whites // 0 white unvisited, 1 grey on path, 2 black finished
  function visit(u) {
    colour[u] = 1 // enter: grey, join the current walk
    for v in adj[u]:
      if colour[v] == 1:
        return true // arrow back into the walk itself, cycle confessed
      if colour[v] == 0 and visit(v):
        return true // a loop was found somewhere below
    colour[u] = 2 // leave: black, finished, arrows into here are safe
    return false
  }
  for node in 0 .. n - 1:
    if colour[node] == 0 and visit(node):
      return true
  return false
}
```

Walk the grey-coated man's four blocks, arrows `0 -> 1 -> 2 -> 3 -> 1`. White `0` turns grey, descends to `1`, grey, to `2`, grey, to `3`, grey. From `3` the only arrow points at `1`, and `1` is grey, upstream on the current walk, cycle confessed before the fourth lap is even walked. Break the loop, say `3`'s arrow points at a fresh block instead, and the walk finishes it black, unwinds painting `3`, `2`, `1`, `0` black in reverse, the pile closing like [[stack/valid-parentheses]] tickets. The same three colours also settle course schedules in [[graphs/topological-sort]] and [[graphs/graph-classics]], where a cycle is precisely the reason no valid order exists.

Undirected graphs need one extra rule, stated once so it never ambushes you: a neighbour already visited is only a cycle if it is not the parent you arrived from, because in an undirected city every street walked forward can be walked straight back, and that trivial return is not a loop worth reporting. Directed graphs have no parent exception. The street direction is the whole difference, and Nisha underlines it twice, because in her old work a one-way arrow was the difference between a route and a trap.

Maya finally turns from the window as the grey coat completes a fourth lap for the theatre of it. "Loops confessed," she says. "Tomorrow we use the same colours in reverse, agent: not to find the loop, but to order the city so loops and prerequisites stop arguing altogether."
