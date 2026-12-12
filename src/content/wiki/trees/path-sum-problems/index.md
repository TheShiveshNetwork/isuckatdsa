---
title: "Path Sum Problems"
description: "Finding paths through a tree that add up to a target."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["trees"]
isPinned: false
growthStage: "growing"
chapter: "13.9"
---

### Overview

Cold open, the last room of Dev's chart tour from [[trees/serialize-and-deserialize]], and Maya is chalking a single route down the family wall with the ceremony of a woman drawing a finish line. Root to youngest generation, one unbroken line of relatives, values adding as they go. "Target sum," she says, writing `17` at the bottom of the line. "Which routes from the ancestor down to a leaf land exactly on it? One existence proof is enough for the cafe book. Every route, if we are showing off." Nisha, clipboard ready, adds the handler's footnote: "And the routes had better start at the ancestor. Nobody is allowed to begin halfway down somebody else's family in this room." That footnote, root-to-leaf only, is the rule this note lives by, and its one famous exception gets its paragraph at the end.

Path sum problems are the costume-trunk dance from [[backtracking/choose-explore-un-choose]] transplanted onto branches: choose a relative into the bag, explore down one branch, un-choose on the way back, with the running total riding along in the bag. The recursion is preorder with a remaining target instead of a collected list, from [[trees/tree-traversals]]: at each node, subtract its value from what is still owed, and only a leaf, a node with no children at all, is allowed to declare success, and only when nothing is owed. A non-leaf node whose remaining target hits zero mid-chart is not a success, it is a relative with descendants still below, and the route must finish at a leaf to count. That leaf condition is the trap that separates this room from a plain subset sum on the chart's values.

```js
// does any root-to-leaf route add up to target - carry the remaining sum down
function hasPathSum(root, target) {
  if root == null:
    return false // empty seat, no route ends here
  if root.left == null and root.right == null:
    return target == root.val // leaf at last: success only if nothing remains owed
  remaining = target - root.val // this relative spends part of the target, pass the rest down
  return hasPathSum(root.left, remaining) or hasPathSum(root.right, remaining)
}
```

Collecting every qualifying route is the same walk with the bag kept explicitly, the sandwich from [[backtracking/choose-explore-un-choose]] verbatim: push the node, explore both branches, pop before returning, and copy the bag into the answers exactly when a leaf's running total lands on target. The copy matters for the reason that note taught: the bag is shared and will be emptied by pops on the way back up, so a saved route must be a snapshot, not the bag itself.

```js
// every root-to-leaf route that adds up to target, collected with the shared bag
function pathSum(root, target) {
  ans = []
  path = []
  function dfs(node, remaining) {
    if node == null:
      return // empty seat, unwind and let the caller un-choose
    path.push(node.val) // 1. choose: this relative joins the route
    if node.left == null and node.right == null and remaining == node.val:
      ans.push(copy of path) // 2. leaf on target: snapshot the route
    else:
      dfs(node.left, remaining - node.val) // explore down, either branch
      dfs(node.right, remaining - node.val)
    path.pop() // 3. un-choose: route restored for the sibling branch
  }
  dfs(root, target)
  return ans
}
```

Run both on Dev's small chart, root `8`, left child `4` holding leaf `5`, right child `9` standing alone as a leaf. Target `17`: the existence walk subtracts `8`, owes `9`; down the left it subtracts `4`, owes `5`; the leaf `5` owes exactly its own value, success. Down the right, leaf `9` owes `9` before itself... it also succeeds on arrival, `17 - 8 = 9` owed, leaf value `9`, success. Two routes, `[8, 4, 5]` and `[8, 9]`, which is exactly what the collecting walk returns, copied snapshots and all. Target `18` finds neither leaf matching its remainder and honestly reports false and an empty answer list. The remainder arithmetic is the whole accounting: no running sums are stored per node, each call simply owes less than its parent owed, and the leaf check is the audit.

One extension deserves its paragraph because interviewers love it and it reconnects this room to [[hashing/prefix-sum-plus-hashmap]]. The harder cousin asks for paths between any ancestor and descendant, starting anywhere, not necessarily at the root, the count of downward paths summing to a target. Root-to-leaf machinery cannot answer it directly, because the start is free. The cure is the prefix notebook from the hashing chapter, grown down the branches: keep a tally of root-to-current prefix sums along the current route, and at each node ask how many earlier prefixes equal current prefix minus target, each such prefix marking a valid downward path ending here. Same walk, same push-and-pop bag discipline, one extra notebook. Know it exists, know it is a prefix-sum problem wearing a tree costume, and know this room's root-to-leaf version is its honest foundation.

## Closing Time

Maya steps back from the chalked route as Nisha initials the family chart's corner, and the whole tour stands in one frame: traversals visiting relatives in four orders, subtree trust combining answers upward, the filed chart searching like a sorted shelf, measurements taken in a single postorder walk, mirrors flipping every branch, junctions found where two lines first join, bounds chaperoning every grandchild, radio strings rebuilding families from tokens alone, and routes home audited by a shrinking remainder. Ten rooms of one chart, and every room was a walk with a question attached.

"Same chart, ten questions," Nisha says, capping her pen like a closing argument. "I have seen operations plans with less structure and worse handwriting." Maya reaches for the chart's top edge and steadies it against the wall, gentle as a woman straightening a photograph of old friends. "Tomorrow the cafe gets a priority queue shaped like an emergency room," she says. "Triage, agent. Most urgent case first. Bring the chart. We are going to teach it to shout." And somewhere below the counter, a heap is already being built to outrank them all.
