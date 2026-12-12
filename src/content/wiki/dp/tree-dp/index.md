---
title: "Tree DP"
description: "House Robber III - making decisions that ripple up a tree."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["dp"]
isPinned: false
growthStage: "blooming"
chapter: "18.7"
---

### Overview

Cold open, Dev's family chart returns from [[trees]] with an alarm system. Maya has wired every parent-child edge on the chart with a silent alarm: rob a house, and its parent and children must be left unrobbed or the whole street wakes up. Values sit on the houses, `3` at the root, `2` and `3` below, `3` and `1` under the `3`, the classic tempting row. "Maximum haul, no adjacent robberies, anywhere on the tree," she says. "The notebook here does not fill left to right, agent. It ripples upward, one family conversation at a time." Nisha, studying the wiring diagram: "Two answers per house, trainee. Robbed and skipped. Report both upward or report nothing."

Two answers per node is the whole state design, and it is the house robber from [[dp/1d-dp]] promoted from a row to a tree by the trust recipe in [[trees/trust-the-smaller-subtree]]. For every house, return a pair: the best haul in this subtree when this house is robbed, and the best when it is skipped. Robbed forces both children to be skipped, their robbed answers are forbidden, so the robbed total is this house's value plus each child's skipped answer. Skipped imposes nothing, so the skipped total takes each child's better answer, robbed or skipped, whichever hauls more. Empty seats report `(0, 0)`, the neutral pair. The root's answer is the larger of its two reports, and postorder guarantees children report before parents combine, exactly the [[trees/tree-traversals]] order this question was born for.

```js
// house robber III: every node returns (robbed here, skipped here) upward
function robTree(root) {
  function reports(node) {
    if node == null:
      return [0, 0] // empty seat: either way hauls nothing
    [leftRobbed, leftSkipped] = reports(node.left) // left branch reports both ways
    [rightRobbed, rightSkipped] = reports(node.right)
    robbedHere = node.val + leftSkipped + rightSkipped // alarms forbid robbing the children
    skippedHere = max(leftRobbed, leftSkipped) + max(rightRobbed, rightSkipped)
    return [robbedHere, skippedHere]
  }
  [robbedRoot, skippedRoot] = reports(root)
  return max(robbedRoot, skippedRoot)
}
```

Run the wired chart `3` over `2` and `3`, the right `3` holding `3` and `1`. Leaves report paired answers: `2` reports `(2, 0)`, the deeper `3` and `1` report `(3, 0)` and `(1, 0)`. Their elder, the right `3`, robbed takes `3` plus both children's skipped zeroes, total `3`; skipped takes the children's robbed answers `3 + 1`, total `4`, reported upward as `(3, 4)`. The root `3` robbed takes its own `3` plus left child skipped `0` plus right child skipped `4`, total `7`. Skipped takes left robbed `2` plus right best `4`, total `6`. Answer `7`, robbing the root and the deepest `3` on the right while every alarm on every wired edge stays silent, computed without a single global scan, each house deciding locally from two reports arriving from below.

The pattern generalises far beyond robbery, which is why this room is its own note. Tree DP is trustworthy postorder returning a small fixed-size summary per node, diameter's candidates from [[trees/depth-diameter-and-balance]] and the LCA reports from [[trees/lowest-common-ancestor]] being summaries of a different flavour. Design the summary first, the pair, the height, the best route through here, then the combine step is honest bookkeeping. Glue summaries of the wrong size, a single number where a pair belongs, and the parent is forced to reconstruct information the children already threw away, which is how tree solutions go quietly wrong while looking almost right.

Maya folds the wired chart back into a tube with the care of someone defusing her own diagram. "Reports upward, alarms silent, haul maximal," she recites. "Last notebook of the chapter, agent. The state stops being positions and capacities and becomes a row of switches, which sounds like our next chapter arriving early. Bitmask DP. Bring the light board from the storeroom."
