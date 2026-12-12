---
title: "Union-Find"
description: "Tracking friend groups and who's connected to who."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["graphs"]
isPinned: false
growthStage: "blooming"
chapter: "16.4"
---

### Overview

Cold open, the safehouse ledger. Maya has a list of addresses that are connected to each other by trusted couriers, a new link announced every hour, and her question never changes shape: are these two addresses in the same network yet, or are they still strangers who happen to share a city? Nisha, the handler, refuses to redraw the whole map per announcement. "Families," she says, opening a fresh ledger page. "Every address belongs to a family headed by one representative. Find the head, you know the family. Join two families, one head steps down and points at the other. The ledger remembers, agent, so the map never has to."

That ledger is union-find, also called disjoint set union: a forest of family trees where every node points at its parent, roots point at themselves, and the root of a node's tree is its family's representative. Each address starts as a family of one, its own parent. Union links two families by pointing one root at the other. Find walks parent pointers to the root, and the entire optimisation of this room lives in how those walks are kept short. Path compression rewires every node on the walk to point directly at the root once found, so the second, third, and hundredth query for the same address is nearly instant, the ledger learning where the head lives from the first asking. Union by rank or size attaches the shallower or smaller tree under the deeper or bigger one, so heights stay logarithmic even before compression helps. With both tricks the amortised cost per operation is effectively constant, close enough to O(1) that interviewers accept the word almost, and the ledger can absorb a city's worth of announcements without ever redrawing the map.

```js
// families with representatives: find the head, join two heads under one roof
function makeUnionFind(n) {
  parent = [0, 1, 2, ... n - 1] // everyone starts as their own representative
  rank = array of n zeroes // tree height estimate, keeps unions shallow
  function find(x) {
    if parent[x] != x:
      parent[x] = find(parent[x]) // path compression: point straight at the head
    return parent[x]
  }
  function union(a, b) {
    ra = find(a)
    rb = find(b)
    if ra == rb:
      return false // already one family, nothing to join
    if rank[ra] < rank[rb]:
      swap ra and rb // the taller tree keeps the headship
    parent[rb] = ra // smaller family's head bows to the bigger one
    if rank[ra] == rank[rb]:
      rank[ra] = rank[ra] + 1
    return true
  }
  return { find: find, union: union }
}
```

Ledger tonight: addresses `0` through `4`, couriers link `0-1` and `1-2`, so `0`, `1`, and `2` share a head, and separately `3-4` share theirs. Ask whether `0` and `2` are connected: find both heads, same answer, connected, and the walk compresses `0` to point straight at the head for every future asking. Ask whether `2` and `4` are connected: different heads, strangers, until a courier links the families and one head bows. The number of families at any moment is whatever the ledger says, maintained by counting successful unions from the start, and connectivity questions become two finds and an equality check, which is the entire room in one line: same head, same family, done.

Union-find earns its place in the saga by showing up exactly where "are these connected, and connect them now" is the moving part: the cheapest-road problem in [[graphs/minimum-spanning-tree]] joins components until one family remains, dynamic connectivity problems stream links and queries interleaved, and friend-group questions from the homework version of this chapter are the ledger with names instead of addresses. What it never does is walk paths or count steps. It knows groups, not routes. For routes, Maya is already chalking road costs onto the map's edges. "Families ledgered," she says. "Now the expensive question, agent: cheapest way through the city, with every road charging by the minute."
