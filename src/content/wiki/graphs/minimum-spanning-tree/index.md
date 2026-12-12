---
title: "Minimum Spanning Tree"
description: "The cheapest way to connect every city with roads."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["graphs"]
isPinned: false
growthStage: "blooming"
chapter: "16.7"
---

### Overview

Cold open, the mayor's problem, delivered by courier tube at dawn. Maya's city map from [[graphs/bellman-ford]] has every road priced, and the city wants the cheapest possible road network that reaches every block: not a cheapest route to one safehouse, a cheapest set of roads connecting the whole city, with no road wasted on a loop, because a loop connects nothing new and bills the city twice. "Spanning tree," Nisha says, tracing the requirement with one fingernail. "Every block touched. Exactly enough roads to touch them all without a cycle. Minimum total price. Build it greedily, trainee, but greedily where it counts."

A spanning tree of a connected graph is a subset of its edges that touches every node with no cycles, which means exactly `n - 1` edges for `n` nodes, one tree sprawling across the city. The minimum spanning tree, MST, is the cheapest such subset, and both classic constructions are greedy in the same deep way: the cheapest edge crossing any cut, any partition of nodes into two groups, belongs to some MST, because swapping it in for a pricier crossing edge never breaks the tree and never raises the price. Prim's algorithm grows the tree from one start block and always crosses the cut between the grown tree and the city with the cheapest available road, the frontier heap from [[heap]] choosing it every round. Start with any node in the tree, push all its roads into a min-heap by cost. Pop the cheapest road, if its far end is already in the tree the road would close a loop, discard it, if the far end is new, build that road, add its cost, and push the new block's roads. Repeat `n - 1` builds and the city is connected at minimum total price, in O(E log V) heap time.

```js
// Prim: grow the tree across the cheapest frontier road, every single round
function minimumSpanningTree(n, edges) {
  adj = adjacency list of [neighbour, cost] pairs built from edges, both directions
  inTree = array of n false
  inTree[0] = true // the tree starts as one block, the cafe corner
  frontier = min-heap of [cost, neighbour] seeded with every road out of block 0
  total = 0
  built = 0 // roads laid so far, needs n - 1
  while frontier is not empty and built < n - 1:
    [cost, v] = frontier.pop() // cheapest road crossing from the tree outward
    if inTree[v]:
      continue // would close a loop inside the tree, discard
    inTree[v] = true
    total = total + cost
    built = built + 1
    for [to, w] in adj[v]:
      if inTree[to] == false:
        frontier.push([w, to]) // new block's roads join the frontier
  if built < n - 1:
    return null // the city was disconnected, no spanning tree exists
  return total
}
```

Run a pocket city, blocks `0` to `3`, roads `0-1` cost `1`, `0-2` cost `4`, `1-2` cost `2`, `1-3` cost `5`, `2-3` cost `1`. Tree starts at `0`, frontier offers `1` at `1` and `2` at `4`. Build `0-1` cost `1`, frontier gains `2` at `2` and `3` at `5`. Cheapest frontier road is `1-2` cost `2`, build it, tree now `0, 1, 2`, frontier gains `3` at `1` via `2`. Build `2-3` cost `1`. Three roads built, total `4`, every block connected, no loop ever laid, and the expensive direct roads `0-2` and `1-3` were discarded as loop-closers or never crowned. Kruskal's algorithm, the other classic, attacks from the opposite bank: sort every road by cost ascending and build each road unless union-find from [[graphs/union-find]] reports its ends already connected, which is the loop test in ledger form. Same MST total, same cut property underneath, choose by which structure the problem already handed you.

Maya rolls the mayor's courier tube shut with the total circled. "Cheapest network, no loops, every block touched," she recites. "Prim grows, Kruskal sorts and joins, both greedy where the cut property says greedy is provably safe." Nisha is already spreading three exercise sheets across the map. "Classics next, trainee. Clone a network, schedule the courses, ladder the words. Field exercises, all of them, and every one is a room you have already been in."
