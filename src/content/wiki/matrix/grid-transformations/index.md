---
title: "Grid Transformations"
description: "Spiral matrix, rotate image, and set matrix zeroes."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["matrix"]
isPinned: false
growthStage: "growing"
chapter: "11.4"
---

### Overview

Cold open, dawn, map room emptying. The stakeout is over, the safehouses are counted, the crate is quarantined, and Maya has spread the city map flat one final time with a new glint: she does not want to walk it anymore. She wants to redraw it. "Route first," she says, tapping the border blocks. "Then we rotate the whole surveillance picture a quarter turn without printing a second map. Then we zero out every row and column the compromised blocks ever touched." She caps the marker. "Three redrawings, agent. The map forgives nothing out of order."

Last room of the map tour from [[matrix]], and Maya finally puts the walking shoes away. No region to paint, no islands to count, no rot to time. Tonight the map itself gets redrawn three times, and each redrawing is a classic interview room because the grid stops being a place you walk and becomes a picture you rearrange. Three transformations, three hooks, all of them safe to do in place on the original map if you respect the order of moves. The order is the whole craft in this room, as it was with the chalk in [[backtracking/word-search]]: touch cells in an order that never destroys information you still need.

First redrawing, the spiral route. Maya's delivery van must visit every block on the map exactly once, driving around the outside ring first, then spiralling inward, like peeling an onion from the outside in. For the map `1,2,3 / 4,5,6 / 7,8,9` the route reads `1, 2, 3, 6, 9, 8, 7, 4, 5`. The walk keeps four walls, `topRow`, `bottomRow`, `leftCol`, `rightCol`, the edges of the road still undriven. Drive the top wall left to right, then step `topRow` down, that wall is done. Drive the right wall top to bottom, step `rightCol` left. Drive the bottom wall right to left, step `bottomRow` up. Drive the left wall bottom to top, step `leftCol` right. Repeat while the walls have not crossed. The two guards before the bottom and left drives are the whole subtlety: when the remaining road collapses to a single row or a single column, driving all four walls blindly visits the final cells twice. Check, before the bottom wall, that a bottom row still exists below the top, and before the left wall, that a left column still exists right of the right edge. Four walls, two guards, one ring peeled per lap.

Maya's marker hovers over the border blocks, then over the diagonal, then over the first row, which she is about to promote to notice board duty without asking its permission.

```js
// spiral order - drive four walls inward, guard the collapsing final ring
function spiralOrder(m) {
  if m is empty:
    return []
  topRow = 0
  bottomRow = m.length - 1
  leftCol = 0
  rightCol = m[0].length - 1
  out = []
  while topRow <= bottomRow and leftCol <= rightCol:
    for c in leftCol .. rightCol:
      out.push(m[topRow][c]) // top wall, left to right
    topRow = topRow + 1
    for r in topRow .. bottomRow:
      out.push(m[r][rightCol]) // right wall, top to bottom
    rightCol = rightCol - 1
    if topRow <= bottomRow:
      for c in rightCol down to leftCol:
        out.push(m[bottomRow][c]) // bottom wall, right to left
      bottomRow = bottomRow - 1
    if leftCol <= rightCol:
      for r in bottomRow down to topRow:
        out.push(m[r][leftCol]) // left wall, bottom to top
      leftCol = leftCol + 1
  return out
}
```

Second redrawing, rotating the whole square map ninety degrees clockwise, in place, no second map allowed. Maya's hook for this one is a two-move dance she makes you say before touching the board: transpose, then reverse every row. Transpose means flip the map across its main diagonal, the `\` diagonal from top-left to bottom-right, cell `(r, c)` trading places with `(c, r)`. That mirror move alone turns rows into columns. Then reverse each row left-to-right, and the picture has turned a quarter turn clockwise: `1,2,3 / 4,5,6 / 7,8,9` becomes `7,4,1 / 8,5,2 / 9,6,3`. Order matters and is the usual exam trap: reverse first and transpose second rotates counterclockwise instead, a perfectly good answer to a question nobody asked. The square requirement is real, in-place rotation is a square-map privilege, and swapping only above-diagonal pairs during the transpose is what keeps the flip from undoing itself.

```js
// rotate a square matrix 90 degrees clockwise, in place: transpose, then reverse rows
function rotateImage(m) {
  n = m.length
  for r in 0 .. n - 1:
    for c in r + 1 .. n - 1:
      swap m[r][c] and m[c][r] // flip across the main diagonal, each pair once
  for row in m:
    reverse row // every row backwards, the quarter turn completes
  return m
}
```

Third redrawing, the zeroing. Maya's map has some blocks marked `0`, and the new delivery rule is brutal: any block sharing a row or a column with a marked block must itself be zeroed. The naive redraw copies the whole map, marks rows and columns in the copy, then writes the copy back, correct and wasteful. The in-place version is the clever part of this room, and its hook is a notice board. Use the first row and the first column of the map itself as the notice board: when an interior cell is zero, pin a flag at `m[0][c]` and `m[r][0]`, meaning this column and this row are condemned. No extra board needed, the flags live in cells that are themselves about to be judged. One cell cannot serve two flags, though: the top-left corner `m[0][0]` would have to mean both "first row condemned" and "first column condemned", and one of those meanings would be lost. So Maya keeps two separate sticky notes outside the board, `firstRowZero` and `firstColZero`, recorded from the original map before any flag is pinned. Order then does everything: first read all flags from the untouched interior, pin them into the first row and column, apply the flags to the interior, and only then zero the first row and first column themselves according to the sticky notes. Applying flags before recording them would let freshly zeroed cells spawn new flags, and the whole map would zero out from a single mark, one zero row begetting every row. Record, pin, apply, edges last. Say it like a combination lock.

```js
// set zeroes in place - first row and column are the notice board, corner needs help
function setZeroes(m) {
  rows = m.length
  cols = m[0].length
  firstRowZero = any cell in row 0 is zero
  firstColZero = any cell in column 0 is zero
  for r in 1 .. rows - 1:
    for c in 1 .. cols - 1:
      if m[r][c] == 0:
        m[r][0] = 0 // pin a flag: this row is condemned
        m[0][c] = 0 // pin a flag: this column is condemned
  for r in 1 .. rows - 1:
    for c in 1 .. cols - 1:
      if m[r][0] == 0 or m[0][c] == 0:
        m[r][c] = 0 // interior obeys the flags
  if firstRowZero:
    zero every cell in row 0 // edges last, from the sticky notes
  if firstColZero:
    zero every cell in column 0
  return m
}
```

Try the zeroing on `1,2,3 / 4,0,6 / 7,8,9`. The single interior zero pins its row and column flags. Applying them zeroes the centre's whole cross: row `1` across, column `1` down. The edges, whose sticky notes say no original zero lived there, survive. Result `1,0,3 / 0,0,0 / 7,0,9`. One zero, correctly three cells beyond itself condemned, no cascade, because the flags were read from the map as it arrived and never from the map being rewritten.

## Closing Time

Maya rolls the city map up for the last time tonight, grease-pencil flags and all. The tour in one breath: addresses are row-down, column-right, four street neighbours, borders checked before every step. One spark of paint repaints a connected region and stops at colour borders, paint itself serving as the visited mark, with the same-colour guard preventing an infinite repaint. The census-and-sink scan counts islands, sinking each landmass on discovery so it is counted exactly once, diagonals never connecting. Many sparks at time zero turn the walk into a clock, queue rings spreading minute by minute, the fresh counter testifying between finished and stranded. And the redrawings: spiral walls with two guards on the collapsing ring, transpose-then-reverse in that order and only that order, zero flags recorded before they are pinned and applied before the edges obey them.

So tomorrow, when a grid problem arrives, ask the map questions in order. What are the streets, four or eight neighbours? Permanent marks or temporary chalk? One spark, many sparks, or a census? And is the map being walked, timed, counted, or redrawn? Answer those four and the room you are in names itself. The map was never the hard part. The walking rules always were.

Maya taps the rolled map against the counter. "Maps tomorrow stay in the cafe," she says, "because tomorrow we are doing calendars. Overlapping events, shared rooms, the whole street arguing about Tuesday." Underneath, in her smallest chalk: "Intervals. Bring the map. We will need the borders."

Post-credit scene: the redrawn map goes back on the wall spiral-route complete, quarter-turned, zero-crossed, and Maya is pinning a blank calendar beside it with three names already written at the top. "Dev, Kabir, Sana," she reads, "have discovered the function room. Tomorrow, agent, we tame the calendar."
