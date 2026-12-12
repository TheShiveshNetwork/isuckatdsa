---
title: "Topological Sort"
description: "Ordering tasks so nothing runs before its prerequisites."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["graphs"]
isPinned: false
growthStage: "blooming"
chapter: "16.3"
---

### Overview

Cold open, Nisha's clipboard changes dimension. The calendar from [[intervals]] could only tell her what overlapped. Tonight she has a course board for the new trainees Maya keeps acquiring, and it is a wall of prerequisite arrows: this class before that one, that workshop only after the other, everything pointing backwards at something that must happen first. "Order the wall," she says, handing you the chalk like a verdict. "Nothing runs before its prerequisites. If the arrows themselves argue in a circle, agent, bring me that news first and bring it gently." Maya, from the doorway, with the air of a woman who has seen gentle news survive exactly nowhere: "Cycles are tomorrow's confession. Order today."

Topological sort is that ordering for directed acyclic graphs, DAGs for short: a linear order of nodes where every arrow `u -> v` places `u` before `v`, prerequisites before dependents. The cleanest construction is Kahn's algorithm, breadth-first from [[graphs/bfs-vs-dfs]] wearing a counter. Count indegrees, how many arrows point into each node, its outstanding prerequisites. Every node with indegree zero is free to run right now, a course with nothing left blocking it, and Nisha queues exactly those. Emit a free node into the order, then walk its outgoing arrows and decrement each neighbour's indegree, one prerequisite satisfied. Any neighbour whose counter hits zero joins the free queue. Repeat until the queue drains. If the emitted order holds every node, it is a valid topological order, and the queue's fairness guarantees prerequisites always precede dependents, because a node cannot enter the queue until every arrow into it has been emitted by its source. If the order comes up short, the leftover nodes are locked in a prerequisite cycle, the loop confessed in [[graphs/cycle-detection]], and no ordering exists.

```js
// order tasks so prerequisites come first: indegrees freed one emission at a time
function topoSort(adj, n) {
  indegree = array of n zeroes
  for u in 0 .. n - 1:
    for v in adj[u]:
      indegree[v] = indegree[v] + 1 // v owes one prerequisite to u
  free = queue holding every node with indegree 0 // runnable now, nothing blocking
  order = []
  while free is not empty:
    u = free.popFront()
    order.push(u) // emitted: all its prerequisites already stand before it
    for v in adj[u]:
      indegree[v] = indegree[v] - 1 // u satisfied, one debt cleared
      if indegree[v] == 0:
        free.pushBack(v) // newly unblocked, joins the runnable line
  return order // shorter than n means a cycle, no valid order exists
}
```

Run a tiny course board. `Algebra` is prerequisite for `Algorithms`, which is prerequisite for `Databases`, and `Cooking` depends on nothing but `Algebra`'s timeslot being free in a different sense, keep it simple: arrows `A -> B -> D` and `A -> C -> D`, four courses where `A` blocks everything, `B` and `C` block only `D`. Indegrees start `A` zero, others positive, free queue holds `A`. Emit `A`, `B` and `C` drop to zero and queue, in either order the queue feels like. Emit both, `D` drops to zero, emit `D`. Order `A, B, C, D` or `A, C, B, D`, both valid, because topological orders are rarely unique and the queue's tie-breaking is the free choice. Add one rogue arrow `D -> A` and the walk stalls forever with every indegree positive, order comes back short, cycle announced, exactly the grey-node confession from [[graphs/cycle-detection]] translated into scheduling language.

Two framing facts keep this room honest under questioning. Topological order is a directed-graph concept only: undirected edges have no before and after, and asking for one is asking the city to respect a direction the streets do not have. And a depth-first postorder, node appended after both subtrees from [[trees/tree-traversals]], reversed at the end, computes the same orders, which is the recursion-pile version of Kahn's queue. Two walks, one scheduling truth: prerequisites first, dependents after, cycles make the whole thing impossible.

Nisha reads the finished order twice and initials it like a movement plan she would have trusted with her life. "Courses ordered," she says. "Next, the safehouse network itself needs bookkeeping, agent: which groups are actually connected, which clusters only pretend. We are going to teach the map to remember its own families."
