---
title: "Trees"
description: "A family tree, branching downward from one ancestor."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["trees"]
isPinned: true
growthStage: "growing"
chapter: "13"
---

### Overview

Cold open, the morning after the calendar triage. Dev is at the cafe counter having the expression of a man about to be educated, a large sheet of paper under one arm, because somewhere between the yoga bookings and the all-day standup he sketched his entire family on the back of a booking slip and Maya has been holding onto it like evidence. She unrolls it across the counter now, smooths the corners, and unveils the previous chapter's last promise fulfilled: a family tree. One ancestor at the top, everyone else branching below in pairs.

A tree is that chart in data form. Each relative is a node holding a value, here a name or number, plus arrows to a left child and a right child, either of which may be `null`, meaning no relative drawn there. The topmost node is the root, the oldest ancestor with nobody above him. Nodes with no children are leaves, the youngest generation at the bottom edges. A binary tree, the kind in this chapter, gives every node at most two children, left and right, and those two directions matter: a left child and a right child are different seats in the chart, not interchangeable brackets. Everything in this chapter is some way of walking Dev's chart, asking questions of it, rearranging it, or flattening it into a string Maya can radio home.

Two habits from earlier chapters carry the whole tour. First, tree problems are recursion problems wearing a family costume: every subtree is a smaller tree of exactly the same shape, the dolls from [[recursion]] branching instead of nesting, which [[trees/trust-the-smaller-subtree]] turns into an explicit recipe. Second, the ways of walking the chart, before your own card, after your children, between them, or floor by floor, are the [[trees/tree-traversals]] you learn first, because every later room is one of those walks with a question attached. Depth questions, mirror questions, common-ancestor questions, validity questions, all of them are walks with a notebook.

Here is the chart tour, in order:

- [[trees/tree-traversals]] - four ways to visit every relative: preorder, inorder, postorder, and level order, floor by floor with a queue
- [[trees/trust-the-smaller-subtree]] - the recursive recipe: ask both branches, combine at the node, return one answer upward
- [[trees/bst-property]] - the special chart where left is always smaller and right always bigger, searchable like the sorted shelf from [[binarysearch]]
- [[trees/depth-diameter-and-balance]] - measuring the chart: how tall it stands, the longest route between any two relatives, and whether any branch is lopsided
- [[trees/invert-binary-tree]] - flipping the whole chart into its mirror image, left and right swapped at every node
- [[trees/lowest-common-ancestor]] - the closest shared relative of any two people on the chart, the junction where their branches join
- [[trees/validate-bst]] - checking a chart that claims the sorted filing rule, where comparing only parents is the classic trap
- [[trees/serialize-and-deserialize]] - flattening the chart into a string of names and nulls, then rebuilding the exact chart from the string alone
- [[trees/path-sum-problems]] - routes from the root down to a leaf that add up to a target, with the path bag pushed and popped like [[backtracking]]

Nisha, clipboard in hand, studies the chart the way she studies calendars, which is to say she has already spotted three structural problems and is pretending not to enjoy it. "A calendar is a line," she says. "This is a line that learned to branch. Same discipline, agent. Visit order is everything." Dev, wisely, says nothing at all.
