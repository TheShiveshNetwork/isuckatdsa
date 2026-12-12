---
title: "Insert Interval"
description: "Dropping a new event into an already-sorted calendar."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["intervals"]
isPinned: false
growthStage: "growing"
chapter: "12.3"
---

### Overview

Cold open, Sana, breathless, strip in hand, arriving exactly like an asset being inserted into a live schedule at the worst possible minute. Nisha takes the strip without looking up from the calendar, the way handlers take glass off tables, and Maya watches from the doorway with her arms folded and that particular smile. "Already merged," Nisha says, running one finger down the busy blocks. "Already sorted. So we do not rebuild the day, trainee. We walk it in three phases, and the new movement grows teeth exactly where it belongs."

Sana arrives at Nisha's calendar from [[intervals]] with a brand-new strip in her hand, `[4, 8]`, a rehearsal she swears is urgent. The calendar itself is already perfect: yesterday's merging work from [[intervals/merge-intervals]] left it sorted by start and squished into busy blocks, `[1, 2]`, `[3, 5]`, `[6, 7]`, `[8, 10]`, `[12, 16]`. The question of this room is small and specific: drop the new strip in, keep the calendar merged, and do it without re-sorting or re-merging the whole day from scratch. Insert interval is the calm room of the chapter, because the calendar arrives pre-sorted, and pre-sorted input is a gift you should spend carefully: one walk, three phases, done.

The three phases are the whole method, and Nisha recites them like a door routine. Phase one, before: copy every busy block that ends strictly before the new strip starts, untouched, they cannot interact with it. Phase two, absorbed: every block that overlaps or touches the new strip gets swallowed by it, the new strip growing its start down to the smallest swallowed start and its end up to the largest swallowed end, while the walk continues through however many blocks the growing strip now reaches, which can be several, because swallowing one block can extend the strip into the next block's territory. Phase three, after: copy every remaining block untouched, and the grown new strip belongs exactly at the seam where phase two ended. House rule from [[intervals/merge-intervals]] applies throughout: touching counts as overlapping for calendar blocks, so a block ending exactly at the new start, or starting exactly at the new end, gets swallowed into one continuous busy block.

Sana's strip slides into the calendar's seam and Nisha's hand follows it block by block, swallowing neighbours at exactly the pace the growing strip reaches them, Maya counting silently from the doorway.

```js
// drop one strip into an already merged calendar - before, absorbed, after
function insert(intervals, newInterval) {
  out = []
  newStart = newInterval[0]
  newEnd = newInterval[1]
  for block in intervals:
    if block.end < newStart:
      out.push(copy of block) // phase one: entirely before, untouched
    else if block.start > newEnd:
      out.push([newStart, newEnd]) // phase three begins: publish the grown strip first
      newStart = block.start // the current block becomes the strip to carry onward
      newEnd = block.end
    else:
      newStart = min(newStart, block.start) // phase two: swallowed, grow to cover it
      newEnd = max(newEnd, block.end)
  out.push([newStart, newEnd]) // final strip, grown or never overlapped
  return out
}
```

Walk Sana's `[4, 8]` through the merged calendar. Block `[1, 2]` ends at `2`, strictly before `4`, phase one copies it untouched. Block `[3, 5]` overlaps, starts at `3 <= 8` and ends at `5 >= 4`, swallowed, strip grows to `[3, 8]`. Block `[6, 7]` now overlaps the grown strip, swallowed, still `[3, 8]`. Block `[8, 10]` touches the grown end exactly at `8`, house rule says touching merges, swallowed, strip grows to `[3, 10]`. Block `[12, 16]` starts after `10`, phase three publishes `[3, 10]` at the seam and carries `[12, 16]` onward. Final calendar: `[1, 2]`, `[3, 10]`, `[12, 16]`. One new strip, three blocks absorbed, and the two untouched bookends never needed a second look.

The discipline that makes this room easy to reconstruct under pressure is naming the strip you are carrying. There is always exactly one strip in flight, the new one, growing as it swallows. Blocks before the seam are history, copied. Blocks after the seam are future, copied. The strip only grows during phase two, and phase two ends the first time a block starts strictly after the grown end, at which point the strip is published and the walk turns into plain copying. If a draft solution finds itself re-sorting, comparing all pairs, or publishing the new strip more than once, it has lost the seam. One walk, one growing strip, one publication point.

Nisha pins Sana's strip in, now visibly fused with two neighbours, and initials the seam with a satisfying tick. Whenever a calendar, timeline, or sorted list of blocks is already merged and one new interval must join it, do not rebuild the day. Walk it once in three phases: copy what ends before, swallow what overlaps or touches while growing, copy what starts after, publishing the grown interval at the seam. Next room breaks Nisha's first law for the first time, because some calendars cannot be merged at all, and the only cure is tearing strips off the wall.

Post-credit scene: Sana's strip sits fused into one long busy block, initialled at the seam, and Nisha is staring at Kabir's all-day monster booking with the expression handlers reserve for landmines with paperwork. "Some strips cannot be merged," she says. "Tomorrow we tear some off. Fewest possible. Watch the finish times."
