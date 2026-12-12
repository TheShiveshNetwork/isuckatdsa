---
title: "Non-Overlapping Intervals"
description: "Removing the fewest events so nothing overlaps anymore."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["intervals"]
isPinned: false
growthStage: "growing"
chapter: "12.4"
---

### Overview

Cold open, triage. Kabir's all-day `[1, 100]` booking hangs over the calendar like a rival agency's signature move, one giant movement swallowing the whole day, and Nisha is standing before it in the silence of a woman reading a declaration of war. "Some days cannot be merged," she says at last, reaching for the strips by their finish times instead of their starts, rebellion in the gesture. "Some days you choose what survives. Fewest tears, trainee. Earliest finishers get to live." Maya, in the doorway, adds the only review that matters: "She is better at this than I am. Watch and learn."

The last room of Nisha's calendar chapter from [[intervals]], and the mood changes. Some days the strips cannot all stay. Kabir has pinned an all-day monster booking `[1, 100]` over the entire calendar, Sana holds `[11, 22]`, Dev holds `[1, 11]`, and Kabir also squeezes in a short `[2, 12]`. One room, one calendar, strips colliding everywhere, and Nisha's job is triage: tear off the fewest strips possible so the survivors never overlap. Fewest removals, maximum survivors, same strips, one question. This room, non-overlapping intervals, contains the chapter's one act of rebellion against Nisha's first law from [[intervals]], because the winning sort here is by end time, not start time, and understanding why the law breaks is the entire lesson.

Feel the rebellion with the monster booking. Sorting by start, as [[intervals/merge-intervals]] taught, puts Kabir's `[1, 100]` near the front, a strip that starts early and devours the day. any greedy walk that protects early starters ends up keeping the monster and tearing off everything it touches, three removals for one man's optimism. Sorting by end flips the power dynamic: the strip that finishes first gets protected, because whatever finishes earliest frees the room earliest for everything else. The greedy rule of the room is one sentence: walk strips in order of finishing time, keep a strip if it starts at or after the last kept strip ends, otherwise tear it off and count the removal. Touching is allowed, a strip starting exactly when the last kept strip ends fits perfectly, in keeping with the back-to-back door policy from [[intervals/meeting-rooms]].

Nisha's hand moves down the finish-ordered strips tearing with surgical calm, Dev's early finisher pinned safe, Kabir's monster lifted off the wall last and held up to the light like evidence nobody will miss.

```js
// fewest removals so no strips overlap - sort by end, keep earliest finishers
function minRemovals(intervals) {
  sorted = intervals sorted by end, then by start // earliest finish first, the rebellion
  removals = 0
  lastKeptEnd = minus infinity // nothing kept yet, the first strip always survives
  for strip in sorted:
    if strip.start >= lastKeptEnd:
      lastKeptEnd = strip.end // kept: room is busy until this strip finishes
    else:
      removals = removals + 1 // overlaps the kept strip, tear it off the calendar
  }
  return removals
}
```

Walk today's wall in finishing order: Dev's `[1, 11]` ends first, kept, room busy until `11`. Kabir's short `[2, 12]` starts at `2`, inside Dev, torn off, removal one. Sana's `[11, 22]` starts exactly at `11`, touching is allowed, kept, room busy until `22`. Kabir's monster `[1, 100]` finishes last in the walk, starts long before `22`, torn off, removal two. Survivors Dev and Sana never overlap, removals `2`, and no one-removal fix exists: tear off the monster alone and Kabir's short `[2, 12]` still collides with both Dev and Sana, while keeping the monster means tearing off all three others. Earliest finishers first is what guarantees this in general: Dev, the strip freeing the room soonest, was never the one sacrificed, and every sacrificed strip collided with a survivor that finishes no later than it would have. Any solution keeping a later-finishing strip in a survivor's place can swap the earlier finisher in without breaking anything after it, since the room frees earlier or equal. That swap argument, one sentence long, is why greedy is optimal here and not merely hopeful, and it is the same earliest-finish idea the [[greedy]] chapter will meet again wearing a scheduling costume.

The tie-breaker in the sort, by end then by start, earns its line on crowded days. Among strips ending together, any single keeper frees the room at exactly the same moment, so the removal count is unaffected either way; sorting the earlier starter first simply makes the walk deterministic when duplicate ends arrive. The load-bearing sort key is the end. Protect the earliest finish, and the calendar maximises survivors automatically, because every kept strip is the one that finishes soonest among all strips that could have taken its place.

## Closing Time

Nisha steps back from a calendar with two holes torn in it, Kabir's ego slightly bruised, and reads the week's rules off the wall for Maya. Sort by start and carry one running block, extending on overlap and publishing on the first real gap, and overlapping strips squish into honest busy time. Walk a timeline of arrivals and departures, leaves before arrivals at shared instants, and the counter's peak tells you how many rooms the day demands. Drop a new strip onto an already merged calendar in three phases, copying before, swallowing while growing, copying after, publishing at the seam. And when strips must be torn off instead of merged, break the first law, sort by end, protect the earliest finisher, and remove everything that collides with a keeper.

Four rooms, one law and one rebellion. Start order answers what is busy and when. End order answers what can survive together. The strips never changed, the calendar never changed, only the question Nisha asked of the left edges, or the right ones. That is the whole chapter in one chalk line, and Nisha writes it under the house rules in her neatest handwriting: "Read the calendar from whichever end the question cares about."

Kabir, to his credit, books his next standup for exactly when Dev's yoga ends, touching but not overlapping, and Nisha initials it without a flicker of surprise. Tomorrow, she tells Maya, the calendar gets a family upgrade. Dev has been sketching relatives on the back of a booking slip, grandparents at the top, cousins branching below, and the whole tree needs sorting out. Maya looks at the sketch and grins. "Family trees tomorrow, then. Bring the calendar. We will need the branches."

Post-credit scene: two strips survive the triage, the monster booking is folded into a paper plane and glided into the bin, and Nisha initials the cleaned calendar while Maya watches with the grudging respect of a rival who has just been out-planned in her own cafe. "Read a calendar from whichever end the question cares about," Nisha recites, and hangs the clipboard back on its hook like a holster. "Tomorrow," Maya says, producing Dev's family sketch from under the counter, "the tree gets sorted out. Bring the branches."
