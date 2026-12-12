---
title: "Intervals"
description: "Overlapping events on a shared calendar."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["intervals"]
isPinned: true
growthStage: "growing"
chapter: "12"
---

### Overview

Cold open, file footage, three years ago: a movement plan on a wall in a city Maya will not name, rooms marked, timings to the minute, and a woman with a clipboard running the whole beautiful machine without raising her voice. That woman is Nisha, Maya's old handler, the only person alive who has ever out-planned her, and tonight she walks into the cafe function room with that same clipboard and looks at the wall calendar the way she once looked at an operations board. "Movements," she says, reading Dev's yoga strip as a scheduled asset heading. "Rooms. Timings. You have been running cover bookings the whole time, Maya, you just called them brunch." Maya smiles like someone whose favourite rival just walked into her film. "Then run them properly, handler. Show the trainee."

The city map from [[matrix]] is rolled up, and Maya is hiring. Her new events manager is Nisha, twenty-six, clipboard permanently in hand, double-bookings personally offensive to her. Nisha's kingdom is the cafe function room and its wall calendar, a big paper grid where every booking is a coloured strip pinned from its start time to its end time. Three regulars abuse the calendar daily: Dev books sunrise yoga and then stretches that somehow run an hour long, Kabir books standups that expand like spilled sauce, and Sana books dance rehearsals with the optimism of someone who has never met a clock. Their strips overlap constantly. Intervals is the chapter where Nisha tames them, and the strips pinned to her calendar are the whole data structure: an interval is `[start, end]`, a strip covering every moment from `start` to `end`.

Before the strips multiply, learn the one question every room asks. When do two strips overlap? Two bookings overlap when each starts at or before the other ends, in symbols `a.start <= b.end and b.start <= a.end` if touching counts as meeting, or with strict inequalities if back-to-back counts as free. That endpoint choice, does `end == start` count as collision or as perfect handover, changes answers room by room, so every note in this chapter states its convention out loud like Nisha reads the house rules. Calendar display blocks that merely touch merge into one busy block. Meetings that touch at a doorway can share a room. Same strips, different politics, never mix them.

And learn the one sorting move that powers almost everything, Nisha's first law, chalked above the calendar: sort by start. The moment strips are ordered by their left edge, the whole calendar can be read left to right in one walk, overlaps always involve the strip you are standing on and the next strip coming, and every earlier strip is already settled behind you. The last room of the chapter breaks the law on purpose, sorting by end instead, and knowing why that one exception exists is the difference between memorising and understanding. Three of the four rooms sort by start. The fourth sorts by end. Nisha makes you say which law applies before touching a strip.

Here is the calendar tour, in order:

- [[intervals/merge-intervals]] - squishing overlapping strips into single busy blocks, one left-to-right walk with a running block
- [[intervals/meeting-rooms]] - how many rooms Dev, Kabir, and Sana need at the busiest moment, counted by walking a timeline of joins and leaves
- [[intervals/insert-interval]] - Sana drops one new strip onto an already tidied calendar, three phases, before, absorbed, after
- [[intervals/non-overlapping-intervals]] - the fewest strips to tear off the calendar so nothing overlaps anymore, decided greedily by earliest finishing time

One warning Nisha pins under the house rules: every method tonight starts by sorting, and sorting costs O(n log n) before the walk even begins. That upfront sort is not overhead to apologise for, it is the purchase price of every linear walk after it, the same trade the [[sorting]] room made all chapter. Unsorted strips cannot be swept, merged, or counted in one pass, because chaos has no left edge to start from. Sort first, then walk. Nisha will repeat this until it is carved into the clipboard.

Dev pins a strip starting at `6`. Kabir pins one starting at `5`, overlapping Dev already, clipboard squeaking. Nisha uncaps her pen. "Start times," she says, "are about to become law."

Post-credit scene: Nisha initials the calendar's corner, turns the clipboard around so both of you can read her house rules, and for one frame the rivals stand shoulder to shoulder in lamplight like a poster for a film neither of them will admit to starring in. "Sort by start," Nisha says. "Except when I say otherwise." Maya, delighted: "She always says otherwise. That is the lesson."
