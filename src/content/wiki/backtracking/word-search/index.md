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

Cold open, the floor gives way to tiles. Letter by letter the checkerboard floor of the next room spells nothing sensible yet, and Maya's chalk squeaks once, experimentally, on the first tile. "The word is on your chest, the floor is the maze, and every tile you chalk is a corridor you have sworn not to walk twice," she says. "Finish the word, win the room. Rub out wrong and the floor forgets you were ever there." She tosses you the chalk like a relay baton.

Next room in Maya's maze, and the chessboard is swept away. In its place, a floor of letter tiles, the grid you have walked before in [[matrix/number-of-islands]] and [[matrix/flood-fill]], and a target word taped to your chest: `ABCCED`. The game: spell the word by stepping tile to tile, up, down, left, right only, never stepping on the same tile twice within one walk. You may start on any tile, and tiles may be reused across different attempts, just never inside a single spelling. That one "within one walk" clause is the entire reason this room needs an eraser, and Maya has brought chalk.

Walk it the way the game is played. You stand on a tile holding the first letter. Before stepping anywhere, you chalk an `X` over that tile: I was here, this tile is spent for this walk. Then look at the four neighbours. Any neighbour holding the next needed letter gets chalked and stepped on, and the walk goes deeper from there, chalking as it goes. Finish the last letter and the word is spelled, prize found. Run out of matching neighbours and the walk is a dead end, so you step back and rub the chalk off the tile you are leaving, freeing it for the next attempt that starts elsewhere. That chalk is the pencil line from [[backtracking]] and the bag from [[backtracking/choose-explore-un-choose]], except the bag is the floor itself: choosing a tile means overwriting it, un-choosing means restoring the letter underneath.

Chalk dust puffs at your feet. The tile under your shoe holds exactly the letter you need, the next tile holds it too, and somewhere behind you the floor is already forgetting your footsteps in the right order.

```js
// word search - chalk the tile, walk to neighbours, restore the letter
function exist(board, word) {
  rows = board.length
  cols = board[0].length
  function dfs(r, c, i) {
    if i == word.length:
      return true // every letter matched, prize found
    if r < 0 or r >= rows or c < 0 or c >= cols:
      return false // walked off the floor, dead end
    if board[r][c] != word[i]:
      return false // wrong letter under my feet, dead end, prune before chalking
    temp = board[r][c]
    board[r][c] = '#' // 1. choose: chalk this tile as spent on this walk
    found = dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1) or
            dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1) // 2. explore, four directions
    board[r][c] = temp // 3. un-choose: rub the chalk off, letter restored
    return found
  }
  for r in 0 .. rows - 1:
    for c in 0 .. cols - 1:
      if dfs(r, c, 0) == true:
        return true // try every tile as the first letter
  return false
}
```

Read the guard order, because it is the room's whole safety rule. Bounds first, letter match second, chalk third. Mark before checking the letter and you have scribbled over the very clue you needed to compare, the tile now says `#` forever and no walk can ever use it again. The letter check before chalking is also the prune from [[backtracking]] doing quiet work: a tile holding the wrong letter never gets chalked, never spawns four neighbour calls, dies at the door for O(1). And the restore line after the four neighbour calls is the eraser, unconditional. Found or not found, the chalk comes off before returning, because the next starting tile's walk may legitimately need this exact tile, somewhere in its middle.

The contrast that makes this room stick is with the walks you already know from [[matrix/flood-fill]] and [[matrix/number-of-islands]]. There, painting a tile was permanent on purpose: once a tile was claimed, no later walk would ever need it, so the paint stayed and the walk never looked back. Here the same four-neighbour walk must undo itself, because a tile blocked in one spelling attempt is a perfectly good tile in another. Backtracking is flood fill with an eraser. Same feet, same directions, one extra chalk-rubbing step, and that step is the whole chapter in miniature.

Two mistakes break every first attempt at this floor, and both are eraser mistakes. Forget to restore, and tiles stay chalked after their walk dies, so later starting tiles fail for reasons invisible in the code: the floor looks clean in your head and is secretly full of `X`s. Restore the wrong thing, or skip saving the letter before chalking, and the floor itself gets corrupted, letters replaced by `#` permanently. Save the letter, chalk, explore, restore the saved letter. Four beats, no improvisation.

One memory hook carries the room: right letter? Chalk it. Wrong letter, off the floor, or already chalked? Dead end, step back. Neighbours exhausted? Rub the chalk off on your way out. Start on every tile, because the word's first letter is hiding somewhere and the walk that finds it gets to keep its chalk until every spelling is done. If someday the chest card holds fifty words instead of one, this same chalk walk gets a dictionary shortcut in [[trie/word-search-ii]], chasing many words down the same tiles. Tonight, one word, one piece of chalk, and an eraser that earns its keep. Last room of the maze trades tiles for string in [[backtracking/generate-parentheses]].

Post-credit scene: the word completes under your chalk in a corridor of dust, the maze exhales, and Maya points through the final doorway at a box of beads clicking softly in the dawn. "Last room," she says. "String it balanced, agent. No chalk. Just promises and payoffs."
