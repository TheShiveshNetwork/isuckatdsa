---
title: "Task Scheduler"
description: "Scheduling jobs with cooldowns using priority."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["heap"]
isPinned: false
growthStage: "growing"
chapter: "14.6"
---

### Overview

Cold open, the last board of the heap chapter from [[heap/merge-k-sorted-lists-heap-version]], and the chits on the pass have developed tempers. Today's orders are letters, `A`, `B`, `C` and friends, each kind repeatable, with one house rule Maya reads like a restraining order: the same letter cannot be worked within `n` slots after its last use, because the grill slot for that letter needs the gap to cool. Idle slots are allowed when everything is cooling. "Shortest schedule that respects the gaps," Maya says. "Most urgent available letter every slot, cooling ones parked in a waiting line. Heap on the board, queue by the door, agent. Work."

The board is a max-heap of remaining counts, biggest remaining letter always at the root, because the most frequent letter is the scheduling emergency: every slot it sits idle while cooling is a slot the whole schedule stretches. The door is a queue of cooling letters with their release times, the [[queue]] chapter's line doing calendar duty. Each slot, release anything whose cooldown has expired back onto the board, take the champion letter off the board and work it, decrement its remaining count, and if work remains park it in the cooling queue until `current time + n`, the earliest slot it may legally return. If nothing is available when a slot arrives, the clock jumps forward to the next release time, an idle slot spent cooling rather than a letter forced early. Greedy is optimal here by the exchange logic the [[greedy]] chapter will formalise: working the most frequent available letter can never lengthen the schedule, because delaying it only pushes its many remaining copies later against the same gaps.

```js
// shortest schedule with cooldown n: max-heap of remaining counts, queue of cooling letters
function taskScheduler(tasks, n) {
  counts = frequency of each letter in tasks // tally sheet, frequency-map style
  board = max-heap of the counts // root is the most remaining copies
  cooling = empty queue of [releaseTime, remainingCount] // parked letters, in release order
  time = 0
  while board is not empty or cooling is not empty:
    if cooling is not empty and cooling.front.releaseTime <= time:
      board.push(cooling.popFront().remainingCount) // cooled letter rejoins the board
    if board is not empty:
      remaining = board.pop() - 1 // work the champion letter this slot
      time = time + 1 // one slot spent
      if remaining > 0:
        cooling.pushBack([time + n, remaining]) // earliest return is n slots after now
    else:
      time = cooling.front.releaseTime // everything cooling, idle-jump the clock
  return time
}
```

Run `A A A B B B` with gap `n = 2` through the day. Board holds `A` and `B` at three each. Work `A` at time zero, it cools until slot `3`. Work `B`, cools until slot `4`. Slot `2` arrives with both letters cooling, idle, clock jumps to `3`. Work `A`, work `B`, idle, `A`, work `B` last. Schedule `A B idle A B idle A B`, length `8`, and the formula shortcut agrees: with the maximum frequency `3` achieved by `2` letters, `(3 - 1) × (2 + 1) + 2 = 8`, the busiest letter's copies frame the whole schedule and everything else fills the gaps or loses to the total count. The simulation above discovers that length the honest way, slot by slot, which is why it is the version worth writing from memory: the formula is a summary, the heap-and-queue dance is the method.

Two breakages haunt this board and both are bookkeeping, not strategy. Decrementing the champion's count before parking it, `remaining - 1`, not after, or a letter with one copy left enters the cooling queue as a ghost with work nobody assigned. And releasing cooling letters back onto the board before choosing each slot, in release order, or cooled letters steer later slots from the sidelines like uninvited critics. Release, choose champion, work, park with the new release time. Nisha's clipboard order, every slot, no improvisation.

Maya reads the finished schedule off the pass like a train timetable and pins it above the allergy ticket, where it belongs by urgency. "Heap chapter closed," she says, rolling the board away. "Champions on top, bouncers at doors, borders held, heads merged, letters cooled. Tomorrow the dictionary gets a tree of its own, agent. Maya's little black book of contacts is about to stop being alphabetical and start being inevitable." Nisha is already reaching for the phone contacts, because some files she keeps professionally.
