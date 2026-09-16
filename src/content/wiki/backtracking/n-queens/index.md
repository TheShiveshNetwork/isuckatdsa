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

The snack shop in [[backtracking/combination-sum]] was nice and chill. This one is not. This is the hostel warden level of backtracking. You have an `n` by `n` chessboard and `n` very angry queens. Queens are like hostel wardens with super vision - they see straight across rows, columns, and both diagonals. If two wardens can see each other, someone is getting shouted at. You must place all `n` queens so none sees another.

For `n == 4`, there are two peaceful arrangements among many angry ones. For `n == 1`, it is just one queen. For `n == 2` and `3`, no peaceful arrangement exists at all.

This is still the same hotel from [[backtracking]] and the same three-step dance from [[backtracking/choose-explore-un-choose]]. Only the rule for dead end has become pickier.

## The sneaky insight - one queen per row

You could try placing a queen on any of the `n*n` squares, but that hotel is insane. Use a shortcut: if you place one queen per row, they can never attack along a row. So row `r` gets exactly one queen, you just have to pick which column she stands in.

That turns the whole problem into "for row `0`, pick a column. For row `1`, pick a column. ..." It is exactly the combinations style forward walk, but row is the depth. At depth `r`, you loop over every column `c`.

## What counts as an attack?

With one per row, you only need to worry about three things, and you can picture them like threads:

- Column - same `c` - two wardens in same vertical lane
- Diagonal `\` - same `row - col` - top-left to bottom-right thread
- Anti-diagonal `/` - same `row + col` - top-right to bottom-left thread

That is it. If any of those three threads already has a warden, picking that square is a dead end.

You could check by scanning the whole board each time, but that is O(n) per check and slow. Instead keep three pocket notebooks like the hash sets from [[hashing/seen-it-before]] and [[foundations/core-patterns]] pockets:

- `colSet` - which columns are already occupied
- `diag1Set` - which `row - col` diagonals are occupied
- `diag2Set` - which `row + col` anti-diagonals are occupied

Checking is then O(1). You add to notebooks when you place, you remove when you backtrack.

## The dance on a chessboard

```js
// n-queens - one queen per row, backtrack over columns
function solveNQueens(n) {
  ans = []
  board = makeBoard(n, '.') // n rows of '....'
  cols = new Set()
  diag1 = new Set() // r - c
  diag2 = new Set() // r + c

  function dfs(row) {
    if row == n:
      ans.push(board.map(row => row.join(''))) // one full peaceful hostel
      return

    for col in 0 .. n - 1:
      if cols.has(col) or diag1.has(row - col) or diag2.has(row + col):
        continue // prune - warden already sees this square

      // 1. choose
      board[row][col] = 'Q'
      cols.add(col)
      diag1.add(row - col)
      diag2.add(row + col)

      dfs(row + 1) // 2. explore - next row

      // 3. un-choose - eraser
      board[row][col] = '.'
      cols.delete(col)
      diag1.delete(row - col)
      diag2.delete(row + col)
  }

  dfs(0)
  return ans
}
```

Look at the hug. `add` before `dfs(row+1)`, `delete` after, same indentation. That is the pencil and eraser from [[backtracking]] again. If you forget the deletes, next column in same row thinks all columns are taken and you will find zero solutions and stare at the code for an hour.

## Walk one tiny board in your head

`n = 4`, row 0:

- try col 0, place, go row 1 -> try col 0 blocked (cols), col 1 blocked (diag), try col 2 place, go row 2 -> all columns blocked, dead end, backtrack, erase row1 col2, try col3 ...
- Back in row 0, erase col0, try col1, place, row1 col3 works, row2 col0 works, row3 col2 works -> save `[.Q.., ...Q, Q..., ..Q.]`.

You did not have to explore every `n^n` full board. The prune killed most branches early. That early exit is why backtracking feels like magic on this problem, even though worst case it is still exponential.

## Why this problem is the classic

- It looks like a matrix problem but it is pure decision tree. See [[matrix]] city map vs this hostel. Here you decide depths row by row, not walking neighbours.
- It forces you to find all answers, so you do not `return` after first find. You collect, erase, and keep trying next column.
- It teaches you the fast check trick - three sets instead of scanning board. That same trick shows up whenever you need to check rows/cols/diags quickly.

If you remember three threads - column, `r - c`, `r + c` - and the row-by-row pencil eraser, you can write N-Queens from scratch without peeking.

Next, we step off the chessboard and onto a letter tile floor in [[backtracking/word-search]], where the board is not something you build, it is something you walk on and temporarily scribble over.
