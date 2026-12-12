---
title: "Merge Intervals"
description: "Squishing overlapping events into one block."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["intervals"]
isPinned: false
growthStage: "growing"
chapter: "12.1"
---

### Overview

Cold open, Nisha's first inspection. She stands before the pinned strips with her arms folded, Maya's old planning partner conducting a site survey, and taps the wall where Dev's yoga strip runs straight into Kabir's overrun standup like two movements colliding on a route map. "Busy blocks," she dictates, already writing. "Not bookings. Blocks. Squish everything that touches into one honest column of unavailable room, and do it in start order or do not do it at all." She caps the pen. "Read the day left to right, trainee. She taught you that with dolls. I teach it with strips."

Nisha's first job on the shared calendar from [[intervals]] is cosmetic and essential: squish every set of overlapping strips into one solid busy block, so the calendar shows Dev's yoga plus Kabir's overrun not as two strips but as one honest block of unavailable room. Today's pins, once Dev stops reordering them, read as intervals `[1, 3]`, `[2, 6]`, `[8, 10]`, `[15, 18]`, with Sana's rehearsal `[9, 12]` sliding in whenever she remembers to pin it. Sorted by start, the answer is `[1, 6]`, `[8, 10]`, `[15, 18]`, or with Sana, `[1, 6]`, `[8, 12]`, `[15, 18]`. This room is merge intervals, the `sort by start, walk once` pattern in its purest form, and it is the engine the insert room will quietly reuse.

The walk carries exactly one thing: the current busy block, the last strip in the answer so far, still open for extension. Read strips left to right, which is only honest because Nisha's first law sorted them by start in [[intervals]]. Look at the next strip. If it starts at or before the current block ends, it overlaps the block, touching included, so the block swallows it by extending its end to the later of the two ends. That `max` is doing quiet heavy lifting: the next strip might end inside the block, Kabir's standup ending before Dev's overrun does, and the block end must never shrink backwards. If the next strip starts after the current block ends, there is a genuine gap of free room, the block is finished forever, publish it, and the next strip becomes the new current block. Because strips arrive sorted by start, no later strip can ever reach back and overlap a block you already published, which is why one pass suffices and no strip is ever revisited.

Nisha reads the sorted strips the way she once read movement timings, left edge by left edge, pen moving without hesitation. When Kabir's strip runs long she extends the block with one calm stroke and never once looks surprised.

```js
// squish overlapping strips into busy blocks - O(n log n) for the sort, O(n) the walk
function merge(intervals) {
  sorted = intervals sorted by start, then by end // Nisha's first law, left edges in order
  out = []
  for strip in sorted:
    if out is empty or strip.start > last block in out.end:
      out.push(copy of strip) // gap of free room, previous block is finished
    else:
      last block in out.end = max(last block in out.end, strip.end) // swallowed, extend only
  return out
}
```

Walk today's calendar with the running block in hand. Dev's yoga `[1, 3]` opens the first block. Kabir's `[2, 6]` starts inside it, `2 <= 3`, swallow, block end stretches to `6`. Sana's `[8, 10]` starts after `6`, a real gap, publish `[1, 6]`, open a new block `[8, 10]`. Kabir's late call `[15, 18]` starts after `10`, publish `[8, 10]`, open `[15, 18]`, and the walk ends with the last block published by the same rule at the end. Add Sana's sliding `[9, 12]` into the sorted order and it arrives while `[8, 10]` is still the open block, starts at `9 <= 10`, swallowed, end stretches to `12`, exactly the squish the calendar needed. Every strip was extended into or published exactly once, and the block count shrinks precisely where strips overlapped.

Two details decide whether this room's calendar stays honest. The sort is not optional garnish. Feed the walk `[8, 10]` before `[1, 3]` and the running block logic publishes garbage, because the one-pass guarantee, "no later strip reaches back," is bought entirely by the start order. And the touching convention is a choice, stated, not discovered: this room merges when `next.start <= current.end`, so `[1, 3]` and `[3, 5]` become one block `1` to `5`, correct for showing busy time on a calendar. In [[intervals/meeting-rooms]] the same touching strips will happily reuse one room, because a meeting ending at `3` and another starting at `3` never occupy the room together. Same strips, different house rules, different answers, both correct. Nisha writes the rule on the strip itself so nobody argues from memory.

While sorting, a small naming gift for the interview version of this problem: sorting by start, then by end, means strips starting together arrive shortest first, which keeps the running block's start honest and the walk boring in the best way. Boring is the goal. Merge intervals should be the calmest room in this chapter, three lines of logic and a sort, and that calm is exactly why it becomes the engine under [[intervals/insert-interval]], whose calendar starts out already merged by tonight's work.

Whenever strips on a shared timeline overlap and the question is what busy time actually remains, sort by start, carry one running block, extend on overlap, publish on the first real gap. Nisha can now read the day at a glance. Next she has to answer a harder question with the same strips: not when the room is busy, but how many rooms the bookings demand at once.

Post-credit scene: the calendar shows clean busy blocks, `[1, 6]` looming largest, and Nisha is already counting at the doorway where Kabir's marathon and Sana's calls will collide at peak hour. "Blocks are for looking," she says. "Rooms are for counting. Trainee, count the crowd."
