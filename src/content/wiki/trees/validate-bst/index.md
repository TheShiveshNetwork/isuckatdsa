---
title: "Validate BST"
description: "Checking that a tree actually follows the rules it claims to."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["trees"]
isPinned: false
growthStage: "growing"
chapter: "13.7"
---

### Overview

Cold open, a chart arrives claiming the filing law from [[trees/bst-property]] holds throughout, and Maya receives it the way she receives all claims at the cafe: with a raised eyebrow and a tape measure. Nisha has already stationed herself at the root with a notebook divided into columns, because validating paperwork is a personality trait in her former profession. "Check the children against the parent," somebody helpful suggests from the doorway. "Done," says Maya, without looking up. "Now check the grandchildren against the grandparent, the great-grandchildren against the great-grandparent, and everyone against the ancestor whose branch they were filed under. That is the room." The helpful somebody leaves quietly.

That trap is the entire note, so here it is first, in lights. Comparing each node only with its immediate parent passes charts that break the law wholesale. Consider root `5`, with `6` filed on its right, and `3` and `7` filed under `6` to the left and right. Every parent-child pair looks innocent under the filing law: `6 > 5`, `3 < 6`, `7 > 6`. And yet the chart is invalid, because `3` sits in the right subtree of `5`, where the law demands everything exceed `5`, and `3` does not. Local manners, global crime. The fix is to carry bounds down the walk, the interval of values this subtree is legally allowed to hold, narrowing at every elder: going left tightens the ceiling to the current node's value, going right tightens the floor. A node is valid only while it stands strictly inside the bounds handed to it, and its children inherit the narrowed bounds. The root starts unbounded, minus infinity to plus infinity, and every elder down the chart is a chaperone updating the guest list.

```js
// validate the filing law everywhere: bounds inherited from every ancestor
function isValidBST(root) {
  function check(node, low, high) {
    if node == null:
      return true // empty seat breaks no law
    if node.val <= low or node.val >= high:
      return false // outside the bounds its ancestors handed down, caught
    // left branch must stay under this node, right branch over it, bounds travel down
    return check(node.left, low, node.val) and check(node.right, node.val, high)
  }
  return check(root, minus infinity, plus infinity)
}
```

Run the trap chart through the bounds. Root `5` passes inside the infinite bounds. Its right child `6` inherits floor `5` and ceiling infinity, passes. The `7` under `6` inherits the same floor through its parent, passes. But the `3` under `6` inherits floor `5` from the root through `6`, and `3 <= 5` fails it on the spot. The grandchild is caught by the grandparent's bounds, which is exactly the crime local checking waves through. Carry bounds, catch grandchildren.

Strictness gets one plain sentence because duplicates live here: this chapter's filing law from [[trees/bst-property]] is strict, left strictly smaller, right strictly bigger, so a value equal to any ancestor's bound fails, duplicates anywhere in the chart are invalid under this convention. Systems that file duplicates consistently to one side exist and follow their own validation variant, but a chart mixing conventions validates under neither. Say the convention, enforce the convention.

Nisha closes the notebook on a correctly filed chart with something approaching warmth. "Bounds travel," she says. "Maners at the door are not enough. Everyone answers to every elder above them." Maya rolls the chart up and reaches for a radio handset with the air of a woman about to transmit a whole family by voice. "Next," she says, "we flatten this thing into a string short enough to shout across the street, and rebuild Dev's entire family from the shouting."
