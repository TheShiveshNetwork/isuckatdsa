---
title: "Word Search"
description: "Hunting for a word by walking letter to letter on a grid."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["backtracking"]
isPinned: false
growthStage: "sprouting"
chapter: "8.5"
---

### Overview

If [[backtracking/n-queens]] was placing wardens on a board, this is walking on the board itself. You have a letter tile floor, like the grid in [[matrix/number-of-islands]] or [[matrix/flood-fill]], and a word like `ABCCED` taped to your chest. Can you spell it by stepping to tiles up, down, left, right, without stepping on the same tile twice in the same walk?

You can start on any tile. You can reuse tiles across different tries, just not within one single spelling walk. That "within one walk" is why you need the eraser again.

## The sneaky mental image - chalk on floor tiles

Walk like this. You stand on a tile that matches the first letter. You take chalk and scribble `#` on that tile so you know "I was here, do not step again on this walk." Then you look at the 4 neighbours. For each neighbour that matches the next letter and is not scribbled, you step there, scribble, go deeper. If you finish the whole word, you found the party. If all neighbours fail, you step back and wipe the chalk off that tile before trying the next starting tile.

That chalk is your pencil and eraser from [[backtracking]]. On the costum shop bag you pushed and popped. Here your bag is the board, and pushing is overwriting the tile, popping is restoring it.

Same three steps from [[backtracking/choose-explore-un-choose]], just painted on floor:

1. Choose - `board[r][c] = '#'` and move to next letter index
2. Explore - recursively try all 4 neighbours
3. Un-choose - `board[r][c] = originalLetter` so next path sees clean floor

## The code you can always rewrite from memory

```js
// word search - find if word exists anywhere on board
function exist(board, word) {
  rows = board.length
  cols = board[0].length

  function dfs(r, c, i) {
    if i == word.length: return true // all letters matched, party found
    if r < 0 or r >= rows or c < 0 or c >= cols: return false
    if board[r][c] != word[i]: return false // tile does not have the letter I need

    // 1. choose - mark visited with chalk
    temp = board[r][c]
    board[r][c] = '#'

    // 2. explore - 4 neighbours like in [[matrix/flood-fill]]
    found = dfs(r + 1, c, i + 1) or
            dfs(r - 1, c, i + 1) or
            dfs(r, c + 1, i + 1) or
            dfs(r, c - 1, i + 1)

    // 3. un-choose - erase chalk so other walks can use this tile
    board[r][c] = temp

    return found
  }

  // try every tile as starting point, like trying every hallway entrance
  for r in 0 .. rows - 1:
    for c in 0 .. cols - 1:
      if dfs(r, c, 0) == true:
        return true
  return false
}
```

That is the entire file. No `used` set, no extra visited matrix. Just borrow the board itself for a second. That saves O(rows * cols) extra space and is a classic interview flex.

## Why this puzzles everyone

Two mistakes break everything and they both are about the eraser:

- **You forget to restore**. Then tile stays `#` and the next starting search thinks that tile is permanently blocked. Your second search fails for no reason.

- **You mark before checking.** You must check `board[r][c] != word[i]` before marking. If you mark first, you lose the letter you needed to compare.

And one optimisation that saves you from wandering:

- **Check before you call.** That `board[r][c] != word[i]` is early pruning like in [[foundations/core-patterns]]. No point scribbling if this tile does not even hold the letter I need next.

## Word Search vs Flood Fill vs Islands

In [[matrix/flood-fill]] and [[matrix/number-of-islands]] you also walk 4 neighbours with DFS, but those walks never need to backtrack because you never reuse a tile in any future walk - once painted, it stays painted. Here you must undo, because the same tile might be part of a completely different spelling that starts elsewhere. Backtracking is flood fill with an eraser.

## To remember forever

Tile with right letter? Chalk it, go to next letter in neighbour, come back and wipe chalk. Start everywhere. If board was bigger or you needed to find many words at once, you would build a [[trie]] and do [[trie/word-search-ii]]. That is the same chalk walk, just chasing many words together.

Next is the most satisfying one - [[backtracking/generate-parentheses]] where your chalk is just counting how many `(` and `)` you have used.
