---
title: "Choose, Explore, Un-Choose"
description: "The three-step dance behind every backtracking solution."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["backtracking"]
isPinned: false
growthStage: "sprouting"
chapter: "8.1"
---

### Overview

Cold open, ten minutes into the exam. You are three corridors deep, the pencil is warm in your hand, and Maya's voice comes through the maze wall, delighted: "Costume trunk, left downturn. Disguises for the next three rooms. Hat on, look in the mirror, hat off. That is the whole training drill, and you will perform it until your arms forget how to do anything else." A trunk lid creaks open in the dark. Somewhere, a smaller you is already trying on the first hat.

Inside the paper maze from [[backtracking]], the first room is a costume trunk, because of course it is. Maya's rule for the room: find every outfit that reaches the prize, using hats from the trunk. There is a mirror, a bag for the outfit so far, and the pile of hats. This room teaches the only dance in the whole chapter. You will perform it hundreds of times tonight, in every room, with different costumes. Learn the steps here and the rest of the night is rehearsal.

At every junction, for every choice you could make, exactly three moves, in exactly this order:

- **Choose.** Pick one hat and put it in the bag. Pencil line drawn. In code: `path.push(choice)`.
- **Explore.** Walk deeper wearing the bag, and let a smaller you handle the rest of the maze from there. In code: the recursive call.
- **Un-choose.** You are back at this junction. Take that same hat out of the bag before trying the next one. Eraser. In code: `path.pop()`.

Hat on, explore, hat off. Pencil, walk, eraser. Say it until it is reflex, because every backtracking solution ever written is those three lines inside a loop, plus a place to decide "am I at the prize yet?" and a place to check "is this corridor already a dead end?"

Hat on. The smaller you in the mirror nods once and heads deeper into the trunk's corridor. You stand at the junction with the eraser ready, counting the seconds until you get to take the hat back off.

```js
// the only template you ever need, costumes optional
function dfs(start, path) {
  if path is already a complete answer:
    ans.push(copy of path) // copy, because the bag will keep changing
    return

  for choice in every choice available from here:
    if choice is not allowed here:
      continue // prune, this corridor is a visible dead end

    path.push(choice) // 1. choose, pencil line drawn
    dfs(nextStart, path) // 2. explore, smaller you goes deeper
    path.pop() // 3. un-choose, eraser, bag restored for the next choice
}
```

Stare at the sandwich. The `push` is before the recursive call, the `pop` is after it, same indentation, hugging the call like two arms. That hug is the whole craft. Forget the pop and the bag never empties: try hats `a`, then `b`, then `c` from an empty bag, and without un-choosing the bag reads `[a, b, c]` with all three hats worn at once, when the second try was supposed to be `[b]` alone. Every "my answers are all wrong subsets of each other" bug is a missing eraser.

The reason the bag must be shared, one bag handed down to every smaller you, is the state idea from [[foundations/core-patterns]]: the bag is everything chosen so far, the pockets of the current walker. Each deeper call needs to see all choices above it, or it cannot know what is already used, what the running total is, or which letters are taken. So choices are added on the way down and removed on the way back up, and at any instant the bag is exactly the path from the maze entrance to where you stand. In [[backtracking/word-search]] the bag will not be a list at all, it will be chalk marks on the board itself, but the sandwich survives: mark before recursing, unmark after.

Two tiny details break more first attempts than the dance itself:

- **Copy when you save.** When the bag is a complete answer, store a copy: `ans.push(copy of path)`. Store the bag itself and later pops will empty your saved answers one by one, because every saved answer was secretly the same bag. The recursion classics note in [[recursion/recursion-classics]] hit the same trap with subsets and permutations, whose solutions also copy at the leaf.
- **Prune before you choose.** Before the pencil touches paper, ask whether this choice can ever reach the prize. A queen placed where another queen already glares, a price that overshoots the target, a letter tile that does not match: all dead ends visible from the junction. Checking first means the smaller you is never sent down a corridor that was doomed at the door.

Maya holds up a hat, puts it on, takes it off. "Again," she says, because she is that kind of game host. Hat on, explore, hat off. Every room from here is this trunk with new rules taped to the lid: [[backtracking/subsets-permutations-combinations]] changes who may be picked, [[backtracking/combination-sum]] adds a running total to the bag, [[backtracking/n-queens]] adds glaring neighbours, [[backtracking/word-search]] swaps the bag for chalk, and [[backtracking/generate-parentheses]] replaces hats with two counters. New rooms, same dance. Learn this page and you have learned eighty percent of the chapter.

Post-credit scene: the last hat comes off, the bag is empty, the mirror is fogged with your breath, and Maya is applauding, slowly, from the doorway of the labyrinth. "Again tomorrow," she says. "Tomorrow the hats come in groups, sizes, and orders. Bring the eraser."
