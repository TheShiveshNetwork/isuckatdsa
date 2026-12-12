---
title: "Flood Fill"
description: "Spreading paint outward from a starting point."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["matrix"]
isPinned: false
growthStage: "growing"
chapter: "11.1"
---

### Overview

Cold open, the mural. Across the street from the stakeout window, a mosaic wall in nine weathered tiles is keeping a secret in its pattern, and Maya has acquired, by means she will not be detailing, a bucket of paint the exact colour of the starting tile. "One spark," she says, loading the roller while the grey man's successors pretend not to watch. "Paint spreads to touching tiles of the same old colour and stops at every border. If it works, the wall tells us where its regions end. If it does not, we repaint the whole street by hand and I will know whom to blame."

First walk on the city map from [[matrix]], and Maya is holding a bucket of paint. The cafe's street-facing wall is a mosaic of coloured tiles, and one connected patch of tiles, all the same old colour, is getting repainted today. She dips the roller at one starting tile and says the rule that defines this room: paint spreads outward from the start to every touching tile of the same old colour, and stops dead the moment it reaches a different colour. That spread is flood fill, the paint bucket tool in every drawing program, and on the map it is the plainest depth-first walk you own: stand on a tile, repaint it, walk to its four street neighbours, repeat wherever the old colour matches.

The order of operations inside the walk is the entire safety story, and it fits in one breath: check the tile, paint it, then step. Check means inside the map and still wearing the old colour. Paint before stepping anywhere, because the new colour is now your visited mark, the permanent chalk from [[matrix]], and any neighbour walk that wanders back sees a tile that no longer matches the old colour and turns away. No separate visited grid is needed. The paint is the visited list. Skip the paint-first step and neighbours repaint each other forever in a cheerful infinite loop around the block.

The roller touches the starting tile with a wet, decisive squeak, and Maya watches the paint claim the region the way floodwater claims a valley, stopping dead at every colour border like it had read the map first.

```js
// repaint the connected region of the starting colour - one deep walk, paint as visited
function floodFill(image, sr, sc, newColor) {
  oldColor = image[sr][sc]
  if newColor == oldColor:
    return image // repainting a colour with itself would loop forever, walk away
  rows = image.length
  cols = image[0].length
  function paint(r, c) {
    if r < 0 or r >= rows or c < 0 or c >= cols:
      return // stepped off the map, dead end
    if image[r][c] != oldColor:
      return // different colour at the border, paint stops here
    image[r][c] = newColor // paint first: this is also the visited mark
    paint(r + 1, c) // down
    paint(r - 1, c) // up
    paint(r, c + 1) // right
    paint(r, c - 1) // left; diagonals are not streets here
  }
  paint(sr, sc)
  return image
}
```

Try it on Maya's mosaic, start at row `1`, column `1`, repainting `1` to `2`:

```
1 1 1        2 2 2
1 1 0   ->   2 2 0
1 0 1        2 0 1
```

The paint spreads from the start across every touching `1`, up, left, down the first column, and stops at both `0`s, which keep their colour and, more importantly, keep the `1` in the bottom-right deleted from this region entirely, surrounded by zeros, untouched. That isolated corner tile is the lesson: flood fill repaints a region, not a colour. Same colour elsewhere on the map, unreachable without crossing a different colour, stays exactly as it was. Connectivity, not the palette, decides what changes.

Two guards deserve naming because both are one-line bugs with whole-room consequences. The same-colour early return at the top is not politeness. Repaint `1` with `1` and the paint-as-visited trick collapses, painted tiles still match `oldColor`, neighbours wander back, and the walk circles the region forever until the call pile from [[recursion/call-stack-visualization]] overflows. And the recursion depth is real on big maps: a corridor-shaped region one tile wide forces one waiting frame per tile, the pile from [[stack]] standing as deep as the corridor is long. The identical walk with an explicit queue from [[queue]] instead of recursion, breadth-first ringing outward, avoids the deep pile and is often the production choice on huge grids. Same paint, same visited-by-colour trick, different waiting room.

Maya rolls the last stroke up to the `0` border and stops, exactly as promised. Whenever a problem starts at one cell and spreads through matching cells, flood the region cell by cell: check inside, check colour, paint first, step to street neighbours. One spark, one region, no tile painted twice. Next room keeps the walking and the permanent paint, but trades the roller for a satellite photograph and a counting problem in [[matrix/number-of-islands]].

Post-credit scene: the mural's region stands repainted, its borders sharp as chalk lines, and Maya is already unrolling a satellite photograph with three landmasses circled in grease pencil. "Regions were for painters," she says. "This one is a census."
