---
title: "Bellman-Ford"
description: "GPS that still works even when some roads give you money back."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["graphs"]
isPinned: false
growthStage: "blooming"
chapter: "16.6"
---

### Overview

Cold open, Maya breaks her own map. She redraws one road on the city grid from [[graphs/dijkstra]] with a price of minus one, a toll refund, a downhill alley that pays you to use it, and watches your Dijkstra estimate for the safehouse quietly become a lie. "Settle a node at price four," she says, "and a negative road invented later offers three. Your proof just resigned." Nisha, who has driven roads that pay you in other currencies and dislikes all of them: "Then we relax everything, repeatedly, until the map stops arguing. Round by round, agent. No settling, no crowns, just patience with a detection pass at the end."

Bellman-Ford is relaxation without the heap's greed, and its guarantee comes from counting edges instead of trusting settlement. Any shortest simple route uses at most `n - 1` edges for `n` nodes, visiting no node twice on a shortest path unless a negative cycle makes looping profitable, which this algorithm will detect separately. So run `n - 1` rounds. In each round, walk every edge in the city and relax it: if the route to its tail plus its price improves the head's recorded distance, record the improvement. After round one, every distance is optimal among routes using at most one edge. After round two, at most two edges, and so on, because each round extends every recorded best route by optionally appending one more edge. After `n - 1` rounds, routes of every usable length have been considered, and the distances are optimal, negative roads included, because nothing about the argument required prices to be positive. The price is time: O(V × E) for `n - 1` passes over all edges, against Dijkstra's heap-driven O(E log V), which is why Bellman-Ford is the specialist and Dijkstra the default.

```js
// shortest paths with negative roads allowed: relax every edge, n - 1 rounds
function bellmanFord(n, edges, start) {
  dist = array of n infinities
  dist[start] = 0
  for round in 1 .. n - 1:
    for [u, v, cost] in edges:
      if dist[u] is not infinity and dist[u] + cost < dist[v]:
        dist[v] = dist[u] + cost // one more edge buys a cheaper route to v
  for [u, v, cost] in edges:
    if dist[u] is not infinity and dist[u] + cost < dist[v]:
      return null // still improving after n - 1 rounds: a negative cycle is reachable
  return dist
}
```

Run the pocket city from [[graphs/dijkstra]] with its roads repriced, edges `0->1` cost `1`, `1->2` cost `-1`, `2->3` cost `1`, `0->3` cost `5`. Round one relaxes in edge order: `1` settles to `1`, then `1->2` improves `2` to `0` in the same round, `2->3` improves `3` to `1`, and the direct `0->3` road at `5` loses. Distance to the safehouse is already `1` after round one, the chain through the money-back alley, and rounds two and three confirm nothing improves further. The detection pass then asks the question Dijkstra never could: does any edge still improve its head after `n - 1` rounds? An improvement there means a route can keep gaining by looping, a negative cycle, distances to everything downstream are unbounded below, and the honest answer is null, no shortest path exists. The infinity guard on relaxed tails matters throughout: an unreachable node's infinite distance must never relax its neighbours into arithmetic nonsense, infinity plus a refund is still unreachable.

Maya smudges the negative road back to positive with her thumb, satisfied. "Greedy crowned too early, patience crowned correctly," she says. "Now we stop asking for one route and ask for the cheapest network that touches every block at all. Roads everywhere, loops nowhere, agent. Build me the minimum spanning tree of this city."
