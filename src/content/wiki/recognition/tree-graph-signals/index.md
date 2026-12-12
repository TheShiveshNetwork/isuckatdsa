---
title: "Tree/Graph Signals"
description: "Clues that point to DFS, BFS, or topological sort."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["recognition"]
isPinned: false
growthStage: "evergreen"
chapter: "22.3"
---

### Overview

Cold open, the whiteboard's third panel is chaos cosmetically, a family chart from [[trees]] with roads, arrows, prices, and prerequisites bursting out of every margin, and Maya is delighted by it. "Trees and graphs are one neighbourhood with two accents," she says, drawing a border around the whole mess. "Hierarchies speak of ancestors, descendants, subtrees. Networks speak of neighbours, connections, routes, prerequisites. The nouns appoint the panel, agent. The verbs then choose the walk, and the weights on the roads choose the algorithm. Nisha, interrogate it." Nisha cracks her knuckles like a handler reviewing a suspect's file. "Ancestor language first."

Ancestor, descendant, subtree, depth, root-to-leaf: the tree dialect, answered by the trust recipe from [[trees/trust-the-smaller-subtree]], postorder reports combining upward, with [[trees/tree-traversals]] choosing the visiting order underneath. A question asking for a sum, a count, a height, a diameter candidate, or a balance verdict is asking for a summary returned by every node, one walk, children reporting before parents combine. Level, generation, floor-by-floor, nearest, fewest steps: the breadth-first dialect, queue rings from [[graphs/bfs-vs-dfs]], because levels are distances in an unweighted structure and rings are distances made visible, root-to-leaf shortest paths included. Sorted filing language, everything left smaller and right bigger, appoints the BST room from [[trees/bst-property]], where searches walk down one branch and inorder reads sorted, provided [[trees/validate-bst]] has confirmed the floor plan bounds-first, grandparents included.

Network language splits by its verbs. Connected, components, clusters, islands, groups: reachability questions, answered by a flood walk, DFS or BFS marking visited, or union-find from [[graphs/union-find]] when links arrive as a stream of unions rather than a static map, the ledger-versus-photograph distinction from that room. Order, prerequisites, before-after constraints, course sequences: topological sort from [[graphs/topological-sort]], Kahn's indegree queue, with a short order output confessing a cycle exactly as [[graphs/cycle-detection]] defined it. Cheapest, cost, minutes, distance with prices on the roads: weighted shortest paths, Dijkstra's settled-by-price heap when every cost is positive, Bellman-Ford's patient relaxations when negative roads exist, the price signs in the fine print choosing between them before any code does. Cheapest network connecting everything, minimum total wiring: spanning trees, Prim's frontier growth or Kruskal's sorted edges plus union-find loop tests from [[graphs/minimum-spanning-tree]], the answer being a set of roads, never a single route.

Constraints finish the confession. Deep trees and the call-pile limit from [[recursion/call-stack-visualization]] lurk behind recursive walks on `10^5`-node charts, pushing iterative stacks and queues where depth threatens. Directed language, one-way streets and prerequisite arrows, forbids half the undirected tricks and appoints colour-based cycle checks. And the oldest tell on the panel, worth Nisha's underline: if the structure is a tree but the question mentions levels, reachable sets, or shortest hops, breadth-first is the walk even though the family chart invited depth-first. File by the verb's shape, not by the noun's costume.

Maya circles the whole bursting panel once, chalk squealing happily. "Ancestors report upward. Levels ring outward. Orders free the unblocked. Prices settle by heap or relax by patience," she recites. Nisha is already turning to the last panel, where the whiteboard's handwriting changes into a warning. "The fork," she says. "Notebook versus appetite. The one recognition that has ended more interviews than every other panel combined."
