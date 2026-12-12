---
title: "Serialize & Deserialize"
description: "Flattening a tree into a string and rebuilding it later."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["trees"]
isPinned: false
growthStage: "growing"
chapter: "13.8"
---

### Overview

Cold open, the radio problem. Dev's chart from [[trees/validate-bst]] is back on the wall, the cafe phone is dead, and the only link to the north branch of the family is a crackly field radio with a coverage window of about one shouted sentence. Maya grabs the handset with the confidence of a woman who has transmitted stranger things from worse rooftops. "Names and gaps, agent," she says. "Every relative, every empty chair, in an order I can rebuild the whole chart from. And Nisha here will take it down at the other end and argue with the shape until it matches." Nisha is already uncapping her pen, because receiving dictated family trees is, apparently, a former professional skill.

Serialization is flattening a tree into a string that remembers enough to rebuild the identical tree, and the traversal that does it is preorder from [[trees/tree-traversals]], for a reason worth saying out loud: preorder speaks the root first, so a reader rebuilding the chart always knows which node it is currently standing on before descending. Every node, real or missing, gets a token in the string. A real node contributes its value, an empty seat contributes a null marker, here the letter `N`. The null markers are not decoration. Without them, the shorthand value sequence `1, 2, 3` could be a chain bending right, a chain bending left, or a root with two children, three different families wearing one shouted sentence. With markers, the sentence `1, 2, N, N, 3, N, N` is unambiguous: root `1`, its left subtree is `2` with both seats empty, its right subtree is `3` with both seats empty. Length grows, certainty is total. That trade, a few extra tokens for an unambiguous rebuild, is the whole design.

Rebuilding, deserialization, runs the preorder walk backwards with one shared index into the token list, the place-keeper from [[backtracking]] in a radio costume. Read the next token. If it is a null marker, this seat is empty, return `null` to the caller and consume nothing more. If it is a value, create that node, then rebuild its left subtree from the following tokens, then its right subtree, exactly mirroring how the string was produced. The index only moves forward, each token consumed exactly once, and when the root call returns, the chart stands rebuilt to the token, shape and values both, because preorder plus markers is a complete description of a binary tree.

```js
// flatten the chart: preorder values with N for every empty seat
function serialize(root) {
  out = []
  function walk(node) {
    if node == null:
      out.push("N") // the empty chair gets a token too
      return
    out.push(node.val)
    walk(node.left) // preorder: node, then left subtree, then right subtree
    walk(node.right)
  }
  walk(root)
  return out joined by commas
}

// rebuild the identical chart: consume tokens in preorder, index only moves forward
function deserialize(data) {
  tokens = data split by commas
  index = 0 // one place-keeper, shared by every recursive call
  function build() {
    token = tokens[index]
    index = index + 1 // this token is spent, whoever reads next gets the next one
    if token == "N":
      return null // empty seat, nothing below it to rebuild
    node = { val: token as a number, left: null, right: null }
    node.left = build() // left subtree consumes the following tokens first
    node.right = build() // then the right subtree takes its turn
    return node
  }
  return build()
}
```

Shout Dev's small chart across the room and catch it at the other end. The chart `1` with `2` left and `3` right, `3` holding `4` and `5`, serialises as `1,2,N,N,3,4,N,N,5,N,N`. Rebuilding reads `1`, creates the root, descends left, reads `2`, descends left, reads `N`, empty seat done, descends right, reads `N`, empty seat done, `2` complete. Back at the root, descends right, reads `3`, and reconstructs `4` and `5` with their empty chairs exactly where the chart had them. The rebuilt family matches the original node for node, which a test in your head can verify by serialising the rebuild and comparing strings: identical sentences, identical charts. That round-trip property, serialize then deserialize then serialize landing on the same string, is the correctness proof you can run anywhere, no referee required.

Two choices in this room deserve naming because interviewers probe both. Preorder is the rebuilding-friendly order, root before branches, and level-order serializations exist, the judge's favourite format in many problems, but they spend their tokens floor by floor and need the same empty-seat markers to stay unambiguous. And the null markers are the price of shape: a string of bare values in any traversal order loses which seats were empty, and with the shape gone, rebuild guesses. Tokens are cheap. Guessing families is not.

Nisha finishes writing, looks up, and reads the rebuilt chart back to Maya with the satisfaction of a woman whose transcription has never once been wrong. "Shape preserved," she confirms. "Next room, the chart gets one last question, the oldest one in the family book: which routes from the ancestor down to the youngest generation add up to a target worth naming?" Maya is already chalking a path down the wall. "Sums, agent. Bring the bag from the costume trunk."
