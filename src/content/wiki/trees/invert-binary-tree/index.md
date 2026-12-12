---
title: "Invert Binary Tree"
description: "Flipping a tree into its mirror image."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["trees"]
isPinned: false
growthStage: "growing"
chapter: "13.5"
---

### Overview

Cold open, a mirror arrives at the cafe. Not a metaphorical one, an actual tall mirror Maya leans against the function room wall facing Dev's chart from [[trees/depth-diameter-and-balance]], and she has been standing in front of it for a full minute with her head tilted, studying the reflection the way she studies suspects. "The chart, mirrored," she says at last. "Every left branch becomes a right branch. Every right becomes left. Same family, same heights, opposite handing." She turns to you. "Invert the tree, agent. No redrawing. Swap the chairs in place, all the way down." The mirror suddenly seems heavier than it looks.

Inverting is the trust-the-smaller-subtree recipe from [[trees/trust-the-smaller-subtree]] at its most theatrical: at every node, swap the left and right children, then recurse into both, because the mirror must reach the leaves or it is only a costume. The swap at the root is the visible headline, but the recursion into both subtrees is the work, exactly the postorder-family delegation from [[trees/tree-traversals]] with a swap as the node's own contribution. Order inside the node does not matter, swap before recursing or after, the children themselves get mirrored either way, which makes this the friendliest room in the chapter: there is almost nothing to get wrong except forgetting that both branches need their own mirror.

```js
// mirror the chart in place: swap children at every node, all the way down
function invert(root) {
  if root == null:
    return null // empty seat, mirrors itself trivially
  temp = root.left
  root.left = root.right // right branch takes the left seat
  root.right = temp // left branch takes the right seat
  invert(root.left) // explore: mirror below, trust the subtree
  invert(root.right)
  return root
}
```

Watch it on the chart `4` with `2` and `7` below it, and `1, 3` under `2`, `6, 9` under `7`. The root swap puts `7` on the left and `2` on the right. Down in the new left branch, `7` swaps `6` and `9`. Down on the right, `2` swaps `3` and `1`. Read the mirrored chart in preorder, node then left then right, and it reports `4, 7, 9, 6, 2, 3, 1`, the original reading `4, 2, 7, 1, 3, 6, 9` with every generation reversed in place. Heights are untouched, the filing values are untouched, only the handing changed, which is precisely why this room is the gentlest possible introduction to "modify the tree as you walk it": the walk is the traversals, the modification is one swap per node, and the recursion from [[recursion]] does the travelling.

The one trap in the mirror room is stopping at the headline. Swapping only the root's children produces a chart that looks inverted in a photograph and is wrong in every branch below, the kind of almost that passes eyeballs and fails interviews. The recursion is not decoration around the swap. The recursion is the algorithm, and the swap is its local contribution, the same shape as removing a node in [[trees/trust-the-smaller-subtree]] counts its subtree: node does one honest thing, branches are trusted with the rest.

Maya steadies the mirror and admires the reversed chart without touching it. "Same family," she says. "Opposite handing. Anyone checking heights gets the same answers, which is more than I can say for the next room, where two relatives need their closest shared elder found and the heights are about to matter very personally." She reaches for the chart's top node with two fingers, one for each branch. "Junctions, agent. Where lines meet."
