---
title: "Graphs"
description: "A city's road network - places connected by paths."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["graphs"]
isPinned: true
growthStage: "blooming"
chapter: "16"
---

### Overview

Cold open, stakeout night, second shift. The city map from [[matrix]] is back on the cafe counter, but Maya has put down the paint bucket and picked up a grease pencil, because tonight she is not repainting blocks or counting islands. She is tracing connections. "Places are nodes," she says, circling the cafe, the cinema, the storeroom, the rooftops from [[binarysearch/find-peak-element]]. "Roads between them are edges. Tonight the city stops being a grid of tiles and becomes a network of who-knows-whom and how-to-get-there."

That network is a graph, and it is the most flexible picture in this whole saga: anything that holds items and connections between items can be drawn this way, so the same ideas serve road maps, friend circles, prerequisites, phone networks, and the delivery routes Nisha used to plan in her handler years. A graph is nodes plus edges. An undirected edge connects two nodes both ways, like a two-way street or a friendship. A directed edge points one way only, like a one-way street or a prerequisite that must come first. A weighted edge carries a cost, minutes or money, while an unweighted edge is just a connection. Half of solving any graph problem is stating, out loud, which of those three flavours this city uses, because the right algorithm is chosen by the flavour, not by the story.

In code the city is almost always stored as an adjacency list: for every node, a list of its neighbours, and for weighted graphs a list of neighbour-plus-cost pairs. A dict from node to neighbour lists is the same idea for named places. Building that list from a raw edge list is a five-line ritual this chapter will repeat until it is muscle memory: make an empty list per node, then for each edge `(u, v)`, add `v` to `u`'s list, and add `u` to `v`'s list too unless the street is one-way.

Here is the stakeout tour, in order:

- [[graphs/bfs-vs-dfs]] - two ways to walk the network: breadth-first spreading like a rumour in rings, depth-first exploring like a maze-walker down one road at a time
- [[graphs/cycle-detection]] - spotting a route that loops back on itself, grey nodes upstream still being visited
- [[graphs/topological-sort]] - ordering tasks so nothing runs before its prerequisites, the course planner's oldest trick
- [[graphs/union-find]] - tracking which safehouses share a network, with path compression and rank keeping the family tree honest and shallow
- [[graphs/dijkstra]] - cheapest routes when every road costs something positive, settled by a heap champion each round
- [[graphs/bellman-ford]] - the same search when some roads pay you back, relaxing every edge until the distances stop improving or a negative loop confesses
- [[graphs/minimum-spanning-tree]] - the cheapest way to connect every block with roads, no loops allowed, grown by Prim's frontier heap
- [[graphs/graph-classics]] - three field exercises: cloning a network node by node, course schedules as cycle hunts, and word ladders as breadth-first escapes

Nisha studies the circled cafe block with her handler's calm. "In my old job we called these networks assets and links," she says. "You are going to call them nodes and edges, and you are going to be wrong about direction exactly once per problem, in public. Walk carefully, trainee."
