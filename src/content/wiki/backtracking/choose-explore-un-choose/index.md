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

If [[backtracking]] is exploring a hotel with a pencil and an eraser, this page is the exact dance you do at every single intersection. You will do it 100 times in one problem, but it is always the same three moves. Tattoo this on your hand if you have to.

Forget queens and words and sums for now. Picture a costume shop with a big pile of hats. You are trying to find every outfit that reaches the rooftop party from [[backtracking]].

There is a mirror, a bag, and a pile.

## The dance

You stand at the pile. You repeat this for every hat you could pick:

1. **Choose** - pick one hat and put it in your bag. This is the pencil mark. In code it is `path.push(hat)`.

2. **Explore** - walk deeper with the bag on your back. You let your intern go explore the rest of the shop. In code it is the recursive call `dfs(...)`.

3. **Un-choose** - you came back. Take that same hat back out of the bag. This is the eraser. In code it is `path.pop()`.

That is it. Choose, explore, un-choose. Pencil, walk, eraser.

```js
// the only template you ever need for backtracking
function dfs(start, path) {
  if path is already a complete answer:
    answer.push(copy of path) // copy, because path will keep changing
    return

  // try every hallway at this intersection
  for choice in allChoices from this point:
    if choice is not allowed here: // pruning, like in [[foundations/core-patterns]]
      continue

    path.push(choice)   // 1. choose - pencil

    dfs(nextStart, path) // 2. explore - send intern deeper

    path.pop()           // 3. un-choose - eraser, so next choice starts clean
}
```

Read that loop again. The `push` is before the call, the `pop` is after the call, at the same indentation level. They hug the recursive call like a sandwich. If you put the pop inside the recursion or forget it completely, your bag gets heavier and heavier and you end up wearing five hats at once when the next intern was supposed to try one hat.

## Why you must erase

Your `path` is one shared bag. Not a new bag per intern. Every intern is using the same bag you handed them. In [[foundations/core-patterns]] we said state is what is in your pockets right now. This bag is your state. If you do not undo the choice, the next loop iteration sees a dirty bag.

Quick play with hats `[a, b, c]`:

- choose `a`, explore, un-choose `a` -> bag is `[]` again
- choose `b`, explore, un-choose `b` -> bag is `[]` again
- choose `c`, explore, un-choose `c` -> bag is `[]` again

Without the pop, second try bag would be `[a, b]` instead of `[b]`. That is how you get wrong answers and very confusing bugs.

For grid problems like [[backtracking/word-search]] the bag is the board itself. Choose means mark `board[r][c] = '#'` meaning visited, un-choose means restore `board[r][c] = original`. Same dance, just the floor tiles are your bag.

## The two tiny details that break everyone

1. **Copy when you save.** When you find an answer you push a copy, not the bag itself. `answer.push([...path])` or `answer.push(path.slice())`. If you push the bag, later pops will empty your answer too because it is the same object.

2. **Prune early.** Before you even choose, ask "can this choice ever lead to a party?" In [[backtracking/n-queens]] we ask `isSafe`, in [[backtracking/combination-sum]] we ask `sum + choice > target? break`. Checking before the push saves you from sending interns into obvious walls.

## How to remember it forever

Hat on, look in mirror, hat off. Or pencil mark, walk, eraser. Say it out loud when you code. Choose, explore, un-choose.

Every page from here on is just that dance with a different costume shop:

- [[backtracking/subsets-permutations-combinations]] - the shop rules for who you can pick change slightly.
- [[backtracking/combination-sum]] - same dance but the bouncer says stop if your total goes over.
- [[backtracking/n-queens]] - same dance but the warden says queens cannot see each other.
- [[backtracking/word-search]] - same dance but you draw on floor tiles and you cannot step twice.
- [[backtracking/generate-parentheses]] - same dance but you can only add `(` if you have some left.

Learn this one page and you have learned 80 percent of the whole chapter.
