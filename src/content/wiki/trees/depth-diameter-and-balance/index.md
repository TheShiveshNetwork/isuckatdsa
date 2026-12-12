---
title: "Depth, Diameter & Balance"
description: "Measuring how tall, wide, or lopsided a tree is."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["trees"]
isPinned: false
growthStage: "growing"
chapter: "13.4"
---

### Overview

Cold open, tape measure deployed. Maya is measuring Dev's chart from [[trees/bst-property]] the way Nisha measures a calendar, professionally and without mercy, because a chart can obey the filing rule perfectly and still stand like a ladder with delusions. "Three measurements," she says, chalking them on the wall in a column. "How tall. How wide the longest route runs. And whether any elder down there is leaning because one branch grew and the other did not. Ask both branches, combine, report up. You know the recipe. Measure." Nisha produces a plumb line from her clipboard bag, because of course she does.

Height, also called depth of the whole tree, is the longest root-to-leaf route measured in nodes in this chapter's convention: an empty seat is `0`, a lone node is `1`, and every elder's height is one more than the taller of its two branch heights. It is the trust-the-smaller-subtree recipe from [[trees/trust-the-smaller-subtree]] with `max` as the combining operation, postorder naturally, because an elder cannot report a height until both branches have. Height is also the honesty check on search speed in [[trees/bst-property]]: a balanced filed chart keeps height near `log n`, a degenerate one, each node with only a right child, stands `n` tall and searches like a linked list wearing a costume.

Diameter is the longest route between any two nodes anywhere on the chart, measured in edges, and it may or may not pass through the root. The trick that makes it a postorder problem is noticing where the longest route through a given node lives: it comes up one branch and down the other, so at each node the candidate route length is left height plus right height in edges, and the tree's diameter is simply the largest such candidate over all nodes. One postorder walk computes every height once, offers each node's through-route as a candidate, and reports the maximum candidate upward disguised as a height. Nobody enumerates pairs of relatives. The branches do the travelling.

Balance is the posture check: a tree is balanced when at every single node, the heights of its two subtrees differ by at most one. Note the every-node clause, loudly, because checking only the root is the classic false pass. A chart can look level at the top while one deep elder presides over a cliff on one side and a molehill on the other. The returning-height recipe handles balance in the same walk: heights come up from the leaves, any node whose branch heights differ by more than one flags the whole tree unbalanced, and the flag never clears on the way up even if higher nodes happen to look level, because the damage is below them.

```js
// one postorder walk: height up, diameter candidate taken, balance flagged
function measure(root) {
  bestDiameter = 0 // edges, the longest route between any two nodes seen so far
  balanced = true // stays true unless some node reports a lopsided pair of branches
  function height(node) {
    if node == null:
      return 0 // empty seat, height zero, neutral report
    leftH = height(node.left) // trust the smaller subtree
    rightH = height(node.right)
    if abs(leftH - rightH) > 1:
      balanced = false // one leaning elder condemns the posture of the whole chart
    through = leftH + rightH // longest route passing through this node, in edges
    if through > bestDiameter:
      bestDiameter = through
    return 1 + max(leftH, rightH) // height in nodes, reported upward
  }
  totalHeight = height(root)
  return { height: totalHeight, diameter: bestDiameter, balanced: balanced }
}
```

Measure Dev's filed chart from [[trees/bst-property]] with it. Leaves report `1`, their elders combine upward, the root `8` receives height `2` from the left branch and `2` from the right, reports total height `3`, and its through-route candidate is `2 + 2 = 4` edges, bottom-leftmost `2` up to `8` and down to `14`, the diameter. No node's branches differ by more than one, balanced stays true. Now measure the ladder chart, `1` with only a right child `2` with only a right child `3`: height `3`, diameter `2` edges, and at the root the branch heights are `0` and `2`, difference `2`, balanced correctly condemned. Same three numbers, one walk, and the reason the single walk matters is the [[trees/trust-the-smaller-subtree]] lesson from the last rooms: computing height separately at every node re-walks subtrees all day and turns a linear measurement into a quadratic errand. Ask once, report up, reuse.

Maya writes the three measurements under the chart in her column handwriting: tall `3`, wide `4`, posture true. "A filed chart that stands straight," she says, with the air of a woman awarding cautious marks. "Next we take a chart that stands straight and fold it in half. Mirrors, agent. Bring the tape measure for symmetry."
