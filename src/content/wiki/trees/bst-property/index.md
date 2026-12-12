---
title: "BST Property"
description: "Why left is always smaller and right is always bigger."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["trees"]
isPinned: false
growthStage: "growing"
chapter: "13.3"
---

### Overview

Cold open, Dev redraws his chart on a fresh sheet without being asked, which alarms everyone slightly. This time the relatives are filed by a strict house rule Maya can smell from the doorway: everyone in the left branch of any elder is smaller than that elder, everyone in the right branch is bigger, and the rule applies recursively at every node, not just at the root. "A filing system with opinions," Nisha says, clipboard already approving. "Sorted shelf energy. The chart is a binary search tree, and it searches like one." Dev, invited back for exactly one sentence, says his family has always been extremely organised about age. Maya declines to dispute this in writing.

A binary search tree, BST for short, is a binary tree with one extra law written over the whole chart: for every node, all values in its left subtree are smaller than the node's value, and all values in its right subtree are bigger. The law is about entire subtrees, not just the two direct children, a distinction [[trees/validate-bst]] will weaponise later. Two gifts come free with the law. Searching is the guessing game from [[binarysearch]] transplanted onto branches: compare at the node, go left if the target is smaller, right if bigger, done in height-many steps, logarithmic when the tree stays balanced the way [[trees/depth-diameter-and-balance]] will measure. And the inorder walk from [[trees/tree-traversals]] reads the values in fully ascending order, because left branch, then node, then right branch is exactly the filing rule spoken aloud in order.

```js
// search the filed chart: smaller goes left, bigger goes right, like the sorted shelf
function searchBST(root, target) {
  node = root
  while node != null:
    if target == node.val:
      return node // filed exactly here
    if target < node.val:
      node = node.left // smaller values live in the left branch
    else:
      node = node.right // bigger values live in the right branch
  }
  return null // walked off the chart, the value was never filed
}
```

Notice the search is iterative, no recursion needed, because the filing rule turns the tree into the sorted shelf from [[binarysearch]] folded into branches. Each comparison discards a whole subtree the way each guess discarded half a shelf, and the discarded part is guaranteed irrelevant by the law, provided the law actually holds everywhere, which is precisely what [[trees/validate-bst]] exists to police. A tree that breaks the law in one deep corner still searches wrong with total confidence, finding nothing where a smaller value sits misfiled in a right branch. The property is a promise, and promises in this chapter are checked, never assumed.

Duplicates deserve the house rule stated once, plainly: this chapter uses the strict BST convention, no value repeats, left strictly smaller and right strictly bigger. Some real systems file duplicates consistently to one side, left or right, which is a valid variant with its own searches, but mixing conventions inside one chart is how values vanish. Pick strict, say strict, file strict.

Dev's redrawn chart passes inspection with room to spare: `8` at the root, `4` and `10` filed correctly below, `2` and `6` under `4`, `14` under `10`, and the inorder walk reads `2, 4, 6, 8, 10, 14` like the shelf labels it grew up to be. Nisha initials the corner."Height, diameter, and balance next," Maya says, reaching for a tape measure with the gleam of a woman about to judge a chart by its posture. "A filed chart can still stand like a drunk. Let us measure."
