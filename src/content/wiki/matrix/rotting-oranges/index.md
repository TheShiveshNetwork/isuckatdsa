---
title: "Rotting Oranges"
description: "Watching rot spread outward from multiple starting points at once."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["matrix"]
isPinned: false
growthStage: "growing"
chapter: "11.3"
---

### Overview

Cold open, smell first, questions later. The storeroom crate of backdrop oranges, Maya informs you with the gravity of a woman defusing a rumour, has developed a contamination problem: two oranges have turned, loudly, and every fresh orange touching the turned ones is on a clock. "Compromised safehouses," she translates, without looking up from the crate grid she has chalked on the counter. "Rot spreads one ring an hour. Every rotten orange is a starting fire. Tell me the minute the whole crate falls, or tell me honestly which oranges are sealed off forever."

The satellite photo is rolled away, and Maya brings up a crate of oranges from the storeroom, arranged in a grid of crates on the cafe floor. Some oranges are already rotten, and everyone who has stored fruit knows the horror story by smell: rot spreads to the touching neighbours, then their neighbours, one ring per hour. The grid code is a tiny legend: `0` is an empty crate slot where no orange sits, `1` is a fresh orange, `2` is a rotten one. Maya's question: how many minutes until every orange is rotten, assuming each rotten orange rots its fresh street neighbours every minute? For the crate below the answer is `4`, and if some fresh orange is walled off by empty slots from every rotten one, the honest answer is `-1`, it never rots. This room is the multiple-sparks version of [[matrix/flood-fill]], and the spark handler is the queue from [[queue]], because the question is about time, and time in a grid is measured in rings.

Start with the trap this room is built to expose. One rotten orange, one flood walk, depth-first like the islands in [[matrix/number-of-islands]], can tell you whether every orange eventually rots. It cannot tell you when, because a deep walk wanders down one corridor of crates for ten steps while a neighbour in the other direction would have rotted in two. Time questions on grids demand breadth-first order, rings expanding outward minute by minute, and the queue from [[queue/queue-via-two-stacks]] era is the ring machine: front of the line is always the orange that rotted earliest and is due to spread next. The second upgrade is that there is not one spark. Every initially rotten orange joins the queue at time zero, all of them spread simultaneously, their rings merging as they meet. Multi-source breadth-first search, in the language of [[graphs]], though the graphs chapter has not been written yet in Maya's tour, so for tonight it is simply many fires, one queue, measured in rounds.

Two oranges have turned in the night and the whole crate knows it by smell alone. Maya chalks a queue of starting fires at time zero, and the first minute's ring begins to spread like a rumour with excellent word of mouth.

```js
// minutes until every orange rots, all sparks at once - O(rows * cols) time
function orangesRotting(grid) {
  rows = grid.length
  cols = grid[0].length
  queue = empty deque // every rotten orange, in the order it turned
  fresh = 0
  for r in 0 .. rows - 1:
    for c in 0 .. cols - 1:
      if grid[r][c] == 1:
        fresh = fresh + 1 // count what still needs rotting
      if grid[r][c] == 2:
        queue.pushBack(position r, c) // every starting spark enters at time zero
  minutes = 0
  while queue is not empty and fresh > 0:
    for each position currently in the queue: // exactly one minute's worth of spreaders
      spot = queue.popFront()
      for each street neighbour of spot, inside the grid:
        if neighbour holds a fresh orange:
          neighbour becomes rotten // paint it now, its ring starts next minute
          fresh = fresh - 1
          queue.pushBack(neighbour)
    minutes = minutes + 1 // one full ring of spreaders processed, one minute passed
  if fresh > 0:
    return -1 // fresh oranges remain that no ring ever reached
  return minutes
}
```

The level-by-level bookkeeping in that `for each position currently in the queue` line is the heart of the room, and it is the queue-size snapshot trick worth stealing for every timed grid problem. Queue length is read once per minute, then exactly that many oranges are processed, because everyone in the queue at the snapshot rotted in the same minute and spreads during the same next minute. People joining the queue during the processing belong to the following minute and wait their turn in line, [[queue]] fairness doing calendar work. No separate time grid, no timestamps per cell. The queue's own layered order is the clock.

Walk the crate `2,1,1 / 1,1,0 / 0,1,1` in minutes. Minute `1`: the single rotten orange at the top-left rots its two fresh neighbours, top-middle and middle-left. Minute `2`: those two rot top-right and the centre. Minute `3`: the centre rots bottom-middle. Minute `4`: bottom-middle rots the far bottom-right corner, the fresh counter hits zero, and the answer is `4`. The far corner sits four street-steps from the only spark, and breadth-first rings guarantee that the first minute a cell is reached is its shortest street distance from the nearest spark, which is exactly the earliest minute it can rot. Depth-first would find a path and call its length the answer. Breadth-first finds the shortest path for every orange simultaneously, which is the only answer the clock accepts.

Two design decisions deserve naming before you write this room from memory. Painting the neighbour rotten the moment it is discovered, rather than when it leaves the queue, is the visited mark from [[matrix]] doing double duty: a freshly rotted orange enqueued once can never be discovered, counted, or enqueued twice by a second rotten neighbour in the same minute. And the `fresh` counter, counted upfront in the same scan that seeds the sparks, is what turns "the queue empties" into an honest `-1`: the queue going quiet means no more spread is happening, but only the counter can testify whether quiet means finished or means stranded. Skip the counter and isolated fresh oranges behind empty slots pass silently as successes.

Maya waves the crate smell away with both hands. "One spark fills a region. Many sparks fill a clock," she says. "Depth paints, breadth times." Next room stops walking the map entirely and starts redrawing it in [[matrix/grid-transformations]].

Post-credit scene: the last orange turns on minute four, exactly on schedule, and Maya is flattening the city map for the last time tonight with the particular grin of a woman about to redraw it. "Walking's done," she says. "Now the map itself moves."
