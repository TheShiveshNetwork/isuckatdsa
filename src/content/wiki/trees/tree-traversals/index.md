---
title: "Tree Traversals"
description: "Preorder, inorder, postorder, and level-order - different ways to visit every relative."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["trees"]
isPinned: false
growthStage: "growing"
chapter: "13.1"
---

### Overview

Cold open, Dev's family chart from [[trees]] is taped to the function room wall, and Maya has four coloured pencils in her hand like a duellist choosing weapons. "Every relative gets visited exactly once today," she announces. "The only question is the order, and the order is the entire subject. Nisha will be timing floor by floor. I will be timing card by card. Try to keep up with both." Nisha already has her stopwatch out. She has been timing things professionally since before Dev learned to stretch correctly.

All four colours are the same walk with the node's own card inserted at a different moment. Every visit to a subtree does three things in some order: handle the node itself, walk the left subtree, walk the right subtree. Preorder handles the node first, then left, then right, the ancestor's card read aloud before anyone below speaks. Inorder handles left subtree, then the node, then right subtree, the middle seat, which turns out to matter enormously when the chart obeys the sorted filing rule in [[trees/bst-property]], because inorder on a binary search tree reads values in ascending order for free. Postorder handles both subtrees first and the node last, children reporting before the elder summarises, which is why most questions that combine branch answers upward, like [[trees/trust-the-smaller-subtree]], are naturally postorder. The fourth colour abandons recursion for the room: level order visits floor by floor, root first, then everyone one generation down, then the next, using the queue from [[queue]] as the waiting line of relatives yet to visit.

```js
// node shape everywhere in this chapter: { val, left, right }, null means no child
function preorder(root, out) {
  if root == null:
    return
  out.push(root.val) // node first: briefing before the branches report
  preorder(root.left, out)
  preorder(root.right, out)
}

function inorder(root, out) {
  if root == null:
    return
  inorder(root.left, out)
  out.push(root.val) // node in the middle, between its two branches
  inorder(root.right, out)
}

function postorder(root, out) {
  if root == null:
    return
  postorder(root.left, out)
  postorder(root.right, out)
  out.push(root.val) // node last: summary after both branches reported
}

function levelOrder(root) {
  if root == null:
    return []
  out = []
  line = queue holding root // breadth-first: the [[queue]] chapter's line, now vertical
  while line is not empty:
    node = line.popFront()
    out.push(node.val)
    if node.left != null:
      line.pushBack(node.left) // children join the back of the line, floor by floor
    if node.right != null:
      line.pushBack(node.right)
  return out
}
```

Put the four colours on Dev's chart and watch them disagree, which is the point. The chart is `8` at the root, `4` and `10` below it, `2` and `6` under `4`, and `14` under `10` on the right. Preorder reads `8, 4, 2, 6, 10, 14`, the ancestor announced before the branches speak. Inorder reads `2, 4, 6, 8, 10, 14`, every branch's people gathered around their elder in left-to-right filing order, and on this chart, which happens to obey the search-tree rule, the values come out fully sorted, a preview of [[trees/bst-property]] and its favourite party trick. Postorder reads `2, 6, 4, 14, 10, 8`, leaves reporting upward until the root summarises last. Level order reads `8, 4, 10, 2, 6, 14`, generation by generation, and notice it is the only colour that never needs the recursive dolls from [[recursion]]: the queue remembers the frontier instead of the call pile.

Two habits keep these walks honest. The null check is the base case from [[recursion/base-case-and-recursive-case]] in chart form: an empty seat is visited by doing nothing, and every recursion in this chapter returns there. And the in-order line must be written at exactly its moment between the two recursive calls, not stapled to the top with the others, because moving it is the entire difference between the first three colours. If your inorder output matches preorder, your card is in the wrong seat.

Nisha stops her stopwatch and holds up four fingers. "Four orders, one chart," she says. "Every question in this chapter is secretly one of these walks asking a favour." Maya recaps the pencils. "Next," she says, "we learn the favour itself: ask both branches, combine, report upward. Trust the smaller subtree, agent. It has never once lied to me."
