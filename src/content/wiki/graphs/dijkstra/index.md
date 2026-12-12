---
title: "Dijkstra"
description: "GPS navigation - shortest path when all roads cost something positive."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["graphs"]
isPinned: false
growthStage: "blooming"
chapter: "16.5"
---

### Overview

Cold open, the getaway route, priced by the minute. Maya's map from [[graphs/union-find]] now has numbers on its edges, minutes or money or risk, every road charging toll, and her demand is a driver's demand: cheapest route from the cafe block to the grey-coated man's safehouse, and no, wandering the scenic corridor from the DFS walk in [[graphs/bfs-vs-dfs]] does not count as a route, it counts as a tour. "Positive costs only in this room," Nisha says, because she has read the warning label. "Every road charges something. Then the greedy rule is safe, agent: always settle the closest unsettled block next, because by the time anything could beat its recorded price, the road would have to charge negative money, which cities famously refuse to do."

Dijkstra's algorithm is that greedy rule made mechanical, with the priority queue from [[heap]] as its memory of the frontier. Keep a best-known distance for every node, infinity except the start at zero. Keep a min-heap of frontier entries, estimated total cost to reach a node, ordered by that estimate. Repeatedly take the cheapest frontier entry, that node is settled, its distance is final, because any alternative route to it would have to leave the settled region through a frontier entry already costing at least as much and then pay a positive road on top, ending strictly worse. From the settled node, relax every outgoing road: if going through this node improves a neighbour's best known distance, record the improvement and push the neighbour into the heap with its new estimate. Stale heap entries, superseded by cheaper estimates for the same node, are skipped on arrival, the distance check recognising them as outdated gossip. When the target settles, its recorded distance is optimal, and the walk can stop early with proof in hand.

```js
// cheapest routes with positive costs: settle the closest unsettled node, every round
function dijkstra(adj, start, n) {
  dist = array of n infinities
  dist[start] = 0
  frontier = min-heap of [distance, node] pairs // the heap chapter's champion board
  frontier.push([0, start])
  while frontier is not empty:
    [d, u] = frontier.pop() // cheapest unsettled estimate currently known
    if d != dist[u]:
      continue // stale gossip, a cheaper estimate for u was recorded later
    for [v, cost] in adj[u]: // weighted adjacency: neighbour plus road price
      if d + cost < dist[v]:
        dist[v] = d + cost // relaxation: the road through u improves v
        frontier.push([dist[v], v])
  return dist
}
```

Run a pocket city. Cafe at `0`, safehouse at `3`, roads `0-1` cost `1`, `0-2` cost `4`, `1-2` cost `2`, `1-3` cost `5`, `2-3` cost `1`. Frontier settles `0` at `0`, offers `1` at `1` and `2` at `4`. Pop `1` at `1`, settled cheapest, relaxes `2` down to `3` via `1` (a stale `4` entry now circulates) and offers `3` at `6`. Pop `3` at `3` for node `2` from the heap, settled, relaxes `3` down to `4`. Pop `3` at `4`, settled, safehouse reached at total cost `4`, route `0-1`, `1-2`, `2-3`, every road positive, every settlement final the moment the heap crowned it. Observe what the heap bought over the [[queue]] from [[graphs/bfs-vs-dfs]]: the frontier is no longer ordered by arrival or by hop count, it is ordered by accumulated price, and that single reordering, queue replaced by heap, is the entire upgrade from BFS to Dijkstra. Unweighted graphs are the special case where every road costs `1`, and there the plain queue already pops in distance order for free.

The positive-cost warning is not fine print, it is the load-bearing wall. A negative road can improve a node after the heap has settled it as final, because leaving the settled region cheaply and arriving via a money-back road can undercut the crowned price, and [[graphs/bellman-ford]] exists precisely for cities where roads pay you. Costs in minutes, money, fuel, and risk are naturally positive, which is why Dijkstra runs the world's routing. Costs that can go negative are an accounting fiction with real algorithms attached, next room, and considerably worse tempers.

Nisha chalks the winning route along the grease pencil with a handler's satisfaction. "Settled is settled," she says. "Greedy with a proof, for once." Maya is already smudging one road's price into negative territory with her thumb, eyes gleaming. "Now break the proof on purpose, agent. Roads that pay you back. I want to watch the heap get humble."
