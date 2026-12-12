---
title: "BFS vs DFS"
description: "Spreading like a rumor vs exploring like a maze-walker."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["graphs"]
isPinned: false
growthStage: "blooming"
chapter: "16.1"
---

### Overview

Cold open, two walkers leave the cafe block on the city map from [[graphs]] at the same minute, and Maya watches them go with the expression of a woman comparing two surveillance styles. The first walker spreads like a rumour: every block she visits tells all of its neighbours next, and the news reaches the whole neighbourhood ring by ring, nearest blocks first. The second walker explores like a maze-walker from [[backtracking]]: down one street as far as it goes, turning only when the road dies, pencil line marking the route. "Same map, same start," Maya says. "Two philosophies, agent. One asks how soon, the other asks how far. Learn to hear which question a problem is asking."

Breadth-first search, BFS, is the rumour. A queue from [[queue]] holds the frontier, the nodes discovered but not yet told. Pop the front node, visit it, enqueue every undiscovered neighbour at the back. Because the queue is first-in-first-out, nodes leave in the exact order they were discovered, which forms widening rings around the start: everything at distance one before anything at distance two. That ring property is the entire reason BFS exists in problem solving. It answers shortest-path questions in unweighted graphs for free, levels in [[matrix/rotting-oranges]] were rings, and it finds the minimum number of steps, minutes, or transformations, because the first time a node is reached is through a shortest route.

Depth-first search, DFS, is the maze-walker. Go deep down one road, mark blocks visited so no street is walked twice in the same exploration, and unwind only at dead ends, the recursion pile from [[recursion/call-stack-visualization]] remembering the way home. DFS answers reachability and structure questions: is this connected, is there a cycle, what order do prerequisites resolve in, where does this flood region end as in [[matrix/flood-fill]]. It finds deep paths fast and says nothing honest about shortest ones, because the first route it stumbles down a corridor is rarely the short corridor.

```js
// both walks on an adjacency list, same map, opposite philosophies
function bfs(adj, start) {
  seen = {start}
  line = queue holding start // rumour frontier, rings widening from the start
  out = []
  while line is not empty:
    u = line.popFront()
    out.push(u)
    for v in adj[u]:
      if v not in seen:
        seen.add(v) // mark at discovery, queues must never hear of a node twice
        line.pushBack(v)
  return out
}

function dfs(adj, start) {
  seen = {}
  out = []
  function visit(u) {
    seen.add(u)
    out.push(u)
    for v in adj[u]:
      if v not in seen:
        visit(v) // go deep first, unwind at dead ends, recursion dolls again
  }
  visit(start)
  return out
}
```

Run both from block `0` on the small map `0` connected to `1` and `2`, both connected to `3`, and `3` onward to `4`. BFS reports `0, 1, 2, 3, 4`, rings intact, block `4` discovered at distance three through `3`. DFS reports `0, 1, 3, 2, 4`, diving `0` to `1` to `3`, finding `2` from `3` after `2` was already discoverable in one step from `0`, and reaching `4` last by a long corridor. Neither walk is wrong. BFS answered "how soon", DFS answered "how far can this road go". Asking a DFS for a shortest path in this map would return a route through `1` and `3` to `2` and call it a day, technically a path, practically a confession.

The choice rule fits on Nisha's clipboard margin: steps, minutes, levels, fewest moves, nearest anything, you want rings, take the queue. Reachability, components, cycles, deep structure, containment, you want corridors, take the recursion. Both mark visited from the moment of discovery, never from the moment of processing, because in a queue a node discovered twice occupies two seats and one of them is a wasted walk around the same block. Mark early, walk once, answer the question the philosophy was built for.
