---
title: "N-Queens"
description: "Placing queens on a board so none of them can attack each other."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["backtracking"]
isPinned: false
growthStage: "sprouting"
chapter: "8.4"
---

### Overview

Cold open, the chessboard corner, lights low. Eight queens stand on the board in a row like suspects awaiting identification, and Maya reads their rights in the tone of a woman who has read them to furniture before. "They glare down rows, down columns, down both diagonals, and they hold grudges across the whole board. Nobody in this corner sees anybody else. Place them, or the corner keeps them." She sets the ninth piece down, your piece, and steps back from the board like a duellist.

Next room of the maze, and the snack counter is replaced by a chessboard corner. Maya sets down an `n` by `n` board and `n` queens, and explains the house rule with the confidence of someone who has never been glared at by furniture: queens are extremely territorial neighbours. A queen glares straight across her whole row, straight down her whole column, and along both diagonals, as far as anyone can see. If two queens can see each other, somebody is getting shouted at, and Maya allows no shouting. Place all `n` queens so no two can see each other, and list every peaceful arrangement. For `n = 1` there is one queen and complete peace. For `n = 4` there are exactly two peaceful arrangements hiding among many shouting matches. For `n = 2` and `n = 3`, peace is impossible and the correct answer is an empty list, which is itself a result the maze walk must be able to report.

This is still the paper maze from [[backtracking]] and the hat dance from [[backtracking/choose-explore-un-choose]]. Only the dead-end rule got stricter, and strictly more interesting. Before any other trick, one insight shrinks the whole board: place exactly one queen per row. Row attacks then cannot happen by construction, the problem stops being "choose any squares on an `n` by `n` board" and becomes a forward walk where depth means row. At row `r` you choose a column, explore row `r + 1`, un-choose. Every solution has exactly this shape, one queen in each row, so nothing is lost and the search tree shrinks from choosing squares anywhere to choosing one column per level.

With rows settled, a square is a dead end exactly when a queen already placed glares at it, and with one queen per row there are only three ways that glaring can happen. Memorise these three threads and the board has no secrets left:

- Same column: an earlier queen stands in this vertical lane.
- Same `\` diagonal: an earlier queen has the same `row - col`, the thread running top-left to bottom-right.
- Same `/` diagonal: an earlier queen has the same `row + col`, the thread running top-right to bottom-left.

Scanning the whole board to check those three threads every time works and is slow, O(n) per square with an O(n) stare behind it. Instead Maya keeps three pocket notebooks, the guest-list idea from [[hashing/seen-it-before]] in a chess costume: which columns are occupied, which `row - col` diagonals are occupied, which `row + col` anti-diagonals are occupied. Glance at the three notebooks and a square is safe or dead in O(1). Placing a queen writes in all three notebooks, backtracking erases from all three, the sandwich from the costume trunk exactly as before, three erasures wide.

The queen goes down on the board with a soft wooden click, and Maya is already reaching for the second one, watching the threads of the board the way a detective watches a room full of suspects who all know each other.

```js
// n-queens - one queen per row, three notebooks prune every dead end
function solveNQueens(n) {
  ans = []
  board = makeBoard(n, '.') // n rows of dots, queens placed as Q
  cols = new Set()
  diag1 = new Set() // occupied row - col values, the \ threads
  diag2 = new Set() // occupied row + col values, the / threads
  function dfs(row) {
    if row == n:
      ans.push(copy of board as strings) // every row has a queen, nobody glares
      return
    for col in 0 .. n - 1:
      if cols.has(col) or diag1.has(row - col) or diag2.has(row + col):
        continue // prune: a notebook says this square is already glared at
      board[row][col] = 'Q' // 1. choose, place the queen
      cols.add(col)
      diag1.add(row - col)
      diag2.add(row + col)
      dfs(row + 1) // 2. explore, next row down
      board[row][col] = '.' // 3. un-choose, queen leaves the board
      cols.delete(col)
      diag1.delete(row - col)
      diag2.delete(row + col)
    }
  }
  dfs(0)
  return ans
}
```

Walk a tiny board, `n = 4`, the way a player actually walks it. Row `0` tries column `0`. Row `1` finds column `0` taken and column `1` blocked by the `\` thread of the first queen, so column `2` it is. Row `2` now stares at every column blocked: `0` and `2` by the column notebook, `1` by a `/` thread, `3` by a `\` thread. Dead end with two rows still empty, erase row `1` and try its column `3` instead. Row `2` places at column `1`, every notebook clear, but row `3` then finds all four columns blocked, so that branch dies one row deeper and erases back up. Row `0` finally erases column `0` and tries column `1`, and this time the walk survives all the way: row `1` column `3`, row `2` column `0`, row `3` column `2`, saved as `.Q.. / ...Q / Q... / ..Q.`. One of exactly two peaceful boards. Notice what never happened: the walk never placed queens in rows below a visible glare. Most of the `n`-to-the-`n` full boards a brute-force player would draw died at the first or second row, in the notebook check, before the pencil moved. That is pruning earning its keep, with the honest caveat from [[backtracking]] standing behind it: the worst case is still exponential, peace is just rare and early checks are cheap.

Two habits keep this room from shouting back at you. First, forget one erasure and the notebooks poison every later try: a column deleted from the board but still written in `cols` blocks that column for the rest of the game, and the usual symptom is finding zero solutions on a board that has two. The three adds and the three deletes are one move each, never separate thoughts. Second, this room collects all answers, so finding a peaceful board is a save-and-erase, never a stop. Return after the first solution and you have answered a different, easier problem than the one on the board.

If you remember nothing else from the chessboard corner, remember the threads: one queen per row, column, `row - col`, `row + col`, three notebooks, add before recursing, delete after. That sentence reconstructs the whole room from memory, pencil optional. Next room wipes the board clean and writes letters on the floor instead, in [[backtracking/word-search]].

Post-credit scene: the last peaceful board is photographed, filed, and wiped clean in one motion, and Maya is already chalking a checkerboard floor with letters. "Placing queens was standing still," she says. "Now we walk the tiles, and the tiles remember you."
