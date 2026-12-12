---
title: "Lowest Common Ancestor"
description: "Finding the closest shared relative of two nodes."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["trees"]
isPinned: false
growthStage: "growing"
chapter: "13.6"
---

### Overview

Cold open, two fingers on Dev's chart from [[trees/invert-binary-tree]]. Maya puts one fingertip on the `5` node and the other on the `1` node, direct branches of the root, and asks the question families have asked over dinner tables since charts existed: where do you two share an elder? "Lowest common ancestor," she says. "Not just any shared relative. The deepest one, the junction where your two lines first join." Nisha, arriving with coffee for exactly this, studies the chart like a logistics board. "Routes join at junctions," she says. "Find the junction. Everything else is walking."

The walk that finds a junction is postorder in spirit, from [[trees/tree-traversals]]: each branch reports whether it found either target below, and the first node where the reports split changes character. Search down from a node. If the node is one of the two targets, or the seat is empty, report that upward immediately, there is nothing deeper to find in that direction. Otherwise ask both branches. If the left branch found one target and the right branch found the other, this node is the junction, the deepest shared elder, because the two lines arrive from different sides and join exactly here. If only one side found anything, that side's answer passes upward untouched, the junction is higher. If neither side found anything, report empty. Trust the smaller subtree, as ever, with the reports being "found p", "found q", "found both", or "found nothing", encoded by simply returning the node that matched.

```js
// deepest node that is an ancestor of both p and q, a node counts as its own ancestor
function lowestCommonAncestor(root, p, q) {
  if root == null or root == p or root == q:
    return root // empty seat reports nothing, a match reports itself upward
  leftAnswer = lowestCommonAncestor(root.left, p, q)
  rightAnswer = lowestCommonAncestor(root.right, p, q)
  if leftAnswer != null and rightAnswer != null:
    return root // one target down each side, the junction is here
  if leftAnswer != null:
    return leftAnswer // only the left branch found anything, junction is up there
  return rightAnswer // only the right, or nothing at all, either way upward
}
```

Run it on the chart `3` with `5` and `1` below, `5` holding `6` and `2`, `2` holding `7` and `4`. Ask for `5` and `1`: the root asks both sides, the left reports `5`, the right reports `1`, both non-null, the root is the junction, answer `3`. Ask for `5` and `4`: down the left side, node `5` itself matches one target at the door and reports itself the moment the question arrives, the `4` under `2` reports itself from deep in the same branch, and at node `5` both answers are present from its own person and its subtree, so `5` is correctly returned as the deepest shared ancestor, one target being its own descendant. Ask for `7` and `4`: both reports climb from under `2`, one from each of `2`'s children, and `2` is declared the junction without the walk ever needing to go higher. Lowest means deepest, and deepest is exactly where the two reports first coexist at one node. Depth itself is never measured, [[trees/depth-diameter-and-balance]] can stay on the shelf for this room.

One shortcut exists when the chart obeys the filing law from [[trees/bst-property]], and Nisha insists on naming it because shortcuts that are not named get reinvented badly at 2 a.m. On a binary search tree, both targets smaller than the current node means the junction is down the left branch, both bigger means down the right, and the first node where the targets split to different sides, or one target equals the node, is the ancestor. That walk never explores a branch it cannot use, the shelf logic from [[binarysearch]] again. The general postorder search above is the honest version for any binary tree, BST or not, and on a filed chart it still works, merely visiting more of Dev's relatives than the shortcut does. Know which chart you are holding before choosing which walk to trust.

Maya lifts her two fingers off the `5` and the `1` and rests them, lightly, on the root. "Junctions found," she says. "Next room, a chart arrives claiming the filing law holds everywhere, and I do not believe charts on principle. We check its manners node by node, agent, with bounds coming down from the elders like chaperones." Nisha is already reaching for a wider clipboard.
