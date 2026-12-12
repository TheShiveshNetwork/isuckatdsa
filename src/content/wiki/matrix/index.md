---
title: "Matrix / Grid"
description: "A city map made of blocks you can walk between."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["matrix"]
isPinned: true
growthStage: "growing"
chapter: "11"
---

### Overview

Cold open, stakeout night. Maya unrolls the city map across the cafe counter the way other people deal a hand they intend to win: every delivery block an address, every street a line, the cafe itself circled in red grease pencil at the corner where your story lives. "Surveillance grid," she says, flattening the curl with one palm. "Every room tonight is a way of walking these blocks without getting made, getting lost, or painting the same corner twice. Addresses first, agent. Row down, column right, and mind the edges of the map like the edges of a roof."

"Tomorrow we leave the storeroom and walk the city map," Maya chalked at the end of [[binarysearch]], and this morning she has unrolled exactly that map across the cafe counter: the delivery area drawn as a grid of blocks. Streets run one way, avenues the other, and every block has an address. That map is this chapter. The sorted shelf let you look jars up in halves. A map lets you walk block to block, and walking a map well, without getting lost, looping, or repainting the same street twice, is a skill with a small set of moves you will reuse in every room.

Learn the address system first, because everything else is just walking with manners. A cell is addressed `grid[r][c]`: `r` is the row, counting down the map from the top row `0`, and `c` is the column, counting right from the leftmost avenue `0`. From any block there are four street neighbours by default: up is `r - 1`, down is `r + 1`, left is `c - 1`, right is `c + 1`. Diagonal blocks are neighbours only when a problem explicitly opens diagonal streets, and assuming they connect when they do not is the classic wrong turn of this chapter, as the islands room will show. Before stepping anywhere, check the map edge: a row below `0` or at least the row count, a column below `0` or at least the column count, is off the map, full stop. Half of all grid bugs live on those four borders.

Walking itself comes in the two flavours you already own. Depth-first walking is the recursion walk from [[recursion]] and the chalk walk from [[backtracking/word-search]]: go deep down one street, mark every block you stand on so you never loop back onto it, and let the pile of waiting frames remember the way home. Breadth-first walking is the queue from [[queue]]: visit blocks in widening rings around your start, every block at distance one before any block at distance two, which is the only honest way to answer "how long until" questions, as the rotting oranges room will prove. Marking visited blocks is the other shared move, and this chapter uses it two ways you must never confuse: permanent marking, painting a block so it counts as done forever, and temporary marking, chalking a block for one walk and rubbing it off before the next, the word-search eraser. Flood fill and islands mark permanently. Word search marked temporarily because its tiles had to be reusable. Same chalk, opposite eraser policy, and the problem statement always tells you which policy the streets allow.

Here is the map tour, in order:

- [[matrix/flood-fill]] - one spark of paint, repainting only the connected region of the starting colour, stopping dead at every different colour
- [[matrix/number-of-islands]] - satellite land and water, counting separate landmasses by sinking each island you land on so it is never counted twice
- [[matrix/rotting-oranges]] - every rotten orange is a spark at time zero, and breadth-first rings measure the minutes until the whole crate turns
- [[matrix/grid-transformations]] - redrawing the map itself: spiral routes around shrinking walls, rotating a square map in place, and zeroing rows and columns with the edges as notice boards

One complexity habit covers the whole map. Walking every reachable block once, marking as you go, costs O(rows × columns) time, one visit per block. Any solution that revisits blocks without marking them can loop forever, walking in street circles, and any solution that rescans the whole map per block quietly pays the square of that. Mark, or erase deliberately afterwards. There is no third option the map respects.

Maya unrolls the last corner and taps the cafe block in the middle. "Every room tonight is just walking," she says. "Different reasons to walk, different chalk policies, one map. Start with the paint."

Post-credit scene: Maya caps the grease pencil, rolls the map to cuff-pressure, and nods at the mural across the street, where one colour is about to become another in front of live surveillance. "Paint first," she says. "One spark. Watch the borders."
