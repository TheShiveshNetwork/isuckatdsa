---
title: "Number of Islands"
description: "Counting separate landmasses hidden in a grid of water and land."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["matrix"]
isPinned: false
growthStage: "growing"
chapter: "11.2"
---

### Overview

Cold open, the photograph arrives by courier tube at midnight: a satellite shot of the coastline beyond the city, land in pale green, water in carnival blue, and Maya already circling blocks with her grease pencil like a general. "Safehouses," she says. "Land tiles, agent. Separate landmasses the courier team can actually reach without swimming. Count them, sink each one the moment you land on it, and for heaven's sake, the diagonal landmasses at the corner of the photo are not holding hands just because they look friendly."

The paint bucket is put away, and Maya unrolls a satellite photograph of the coastline outside the city from [[matrix]]. The photo is a grid of `1` for land and `0` for water, and her question is a counter's question: how many separate islands are in this picture? For the photo below the answer is `3`, and the walk that finds it is flood fill with a new job description. The `paint` from [[matrix/flood-fill]] becomes a sinking: every time the survey walk lands on land it has not accounted for, that is a new island, count it, then sink the whole island, every connected land tile, down to water so no later scan can count the same island twice.

The grease pencil lands on the first pale-green block and Maya circles it once, hard, before the sinking begins. Somewhere in the blue, two landmasses are touching at a corner and pretending, very unconvincingly, to be one.

```
1 1 0 0        islands: the top-left block of four,
1 1 0 0                 the single land at row 2 column 2,
0 0 1 0                 and the single land at row 3 column 3
0 0 0 1
```

Notice the two loners in that picture, at rows `2` and `3` on the diagonal from each other. They touch only at a corner. Corners are not streets, from the address rules in [[matrix]]: land connects up, down, left, right, and the diagonal neighbours are separate islands despite looking adjacent on the photograph. Counting diagonally connected land as one island is the single most common wrong answer in this room, and it comes from the human eye loving corners. The map does not. Streets decide, and streets here run four ways only.

```js
// count separate landmasses by sinking each one found - O(rows * cols) time
function numIslands(grid) {
  if grid is empty:
    return 0
  rows = grid.length
  cols = grid[0].length
  count = 0
  function sink(r, c) {
    if r < 0 or r >= rows or c < 0 or c >= cols:
      return // off the map
    if grid[r][c] != 1:
      return // water, or land already sunk and counted
    grid[r][c] = 0 // sink this tile before stepping on, visited forever
    sink(r + 1, c)
    sink(r - 1, c)
    sink(r, c + 1)
    sink(r, c - 1)
  }
  for r in 0 .. rows - 1:
    for c in 0 .. cols - 1:
      if grid[r][c] == 1:
        count = count + 1 // unvisited land found: a whole new island starts here
        sink(r, c) // sink every tile of it, four streets wide, before scanning on
  return count
}
```

The double scan is the whole counting logic, and it is worth saying slowly because underestimating it is the usual failure. The outer scan, row by row, is a census taker walking every block of the photograph. It does nothing but look for surviving land. The inner sink walk, flood fill from [[matrix/flood-fill]] with water as the paint, clears everything connected to the tile the census just found. So when the census reaches the second single loner at row `3`, column `3`, the first loner at row `2`, column `2` is already water in the photo, and the diagonal that tempted your eye turns out to be two separate census finds, two separate counts, correctly. Every land tile is sunk exactly once, so every tile is examined a constant number of times, and the whole survey costs O(rows × columns).

That census-then-sink rhythm generalises past islands, and recognising its shape is the transferable skill. Connected components problems all wear it: regions of matching cells, groups of connected people, clusters in a grid. Find one unvisited cell that starts a component, flood the whole component marking it done, count or collect it, resume the scan. The flood fill room gave you the marking walk. This room adds the only new idea, that the outer scan plus a counter turns a marking walk into a component census. If a problem asks how many groups, how many regions, how many separate somethings live in a grid, census and sink is the shape, and the diagonal question, streets or corners, is the first thing to settle before writing a line.

Maya rolls the satellite photo closed with `3` islands circled in grease pencil. "The trick was never finding land," she says. "Anybody can find land. The trick was believing the photograph the first time you sink it." Next room keeps the grid and the flood, but lights many fires at once, and asks not how many, but how long, in [[matrix/rotting-oranges]].

Post-credit scene: three safehouses circled, the diagonal loners correctly separated, and Maya wheels in a crate whose smell announces the next briefing before she does. "Compromised fruit next door," she says. "Many sparks this time. Bring the queue."
