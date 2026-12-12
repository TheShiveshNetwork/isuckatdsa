---
title: "2D DP"
description: "Unique paths, edit distance, and longest common subsequence."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["dp"]
isPinned: false
growthStage: "blooming"
chapter: "18.3"
---

### Overview

Cold open, the notebook grows a second dimension. Maya unrolls the city map from [[matrix]] across the cafe counter and rules a grid of cells over the cafe corner, `3` rows by `7` blocks, destination pinned at the far corner. "Routes only move right or down," she says, dealing the routes like cards. "Count them without walking each one. The state, trainee, is a cell. The answer for a cell is the sum of the answers of the cells that can reach it." Nisha, ruler flat on the map: "Two dimensions, same notebook. Rows ask up, columns ask left. Fill in reading order and nothing is ever asked twice."

Unique paths is the stairs problem from [[dp/1d-dp]] promoted to a grid. State `(r, c)` asks how many routes arrive there, and only two predecessors exist, from above `(r-1, c)` and from the left `(r, c-1)`, because moves only go right and down. Transition is their sum. Base cases are the entire top row and left column, each reachable exactly one way, straight along the edge. Fill in reading order, top-left to bottom-right, every cell's ingredients already written, and the destination cell reports `28` routes for the `3` by `7` map, counted by addition where brute force would walk twenty-eight separate journeys. One rolling row replaces the whole table here, because cell `(r, c)` only ever reads the cell above it, currently being overwritten in this pass, and the cell left of it, just written, the 1D rolling trick from [[dp/1d-dp]] wearing a grid costume.

```js
// edit distance, rolling rows: min of insert, delete, and replace-or-match above-left
function editDistance(a, b) {
  prev = [0, 1, 2, ... b.length] // empty a-prefix edits into b prefixes by insertions
  for i in 1 .. a.length:
    curr = [i] // b empty costs i deletions
    for j in 1 .. b.length:
      cost = 0 if a[i-1] == b[j-1] else 1 // match is free, replacement costs one
      curr[j] = min(prev[j] + 1, curr[j-1] + 1, prev[j-1] + cost)
      // delete from a: prev[j] + 1, insert into a: curr[j-1] + 1, diagonal: match or replace
    prev = curr
  }
  return prev[b.length]
}
```

Edit distance is the same table asked a harder question. State `(i, j)` is the fewest operations turning the first `i` characters of `a` into the first `j` of `b`. Three predecessors make the transition, because three operations exist: delete `a[i-1]` arriving from `(i-1, j)`, insert `b[j-1]` arriving from `(i, j-1)`, or take the diagonal from `(i-1, j-1)`, free if the characters match, costing one replacement if they do not. Base edges are pure insertions and pure deletions, counts along the first row and column. `"horse"` to `"ros"` fills to `3`, and the rolling-row code above keeps only the previous row because every cell reads above, left, and diagonally above-left, all present in two retained rows.

Longest common subsequence runs the same grid with a dumber transition and a prouder question. State `(i, j)` is the longest common subsequence length between the two prefixes. Characters matching extends the diagonal by one. Characters differing takes the better of skipping a character from either string, the max of the cells above and left. No insert-delete-replace accounting, just match-or-skip, and the answer at the corner is the longest sequence both strings share in order, positions free to differ, which is why `"abcde"` and `"ace"` report `3` through the shared `a, c, e`.

Maya taps the destination cell, `28` glowing in the notebook margin like a score. "Cells ask up and left," she recites. "Diagnostics ask three ways. Matches extend diagonals." Nisha is already ruling a second axis labelled capacity beside the grid. "One more dimension disguised as a suitcase, trainee. Packing next, and the loop direction is about to become lawbreaking if you get it wrong."
