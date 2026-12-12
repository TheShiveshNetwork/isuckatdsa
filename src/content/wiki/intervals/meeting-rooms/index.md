---
title: "Meeting Rooms"
description: "How many rooms you need so nobody's meeting overlaps."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["intervals"]
isPinned: false
growthStage: "growing"
chapter: "12.2"
---

### Overview

Cold open, the door policy meeting. Nisha has chalked a timeline across the function room wall and stationed herself at the minute where Kabir's marathon standup ends exactly as Sana's next booking begins, watching the doorway the way she once watched a safehouse handover. "Leaves before arrivals," she announces to the room at large, and Dev, mid-stretch, nods like a man witnessing a sacrament. "One room turns over clean. The other room is for the hour Kabir is being Kabir. Count the peak, trainee, and bring me a number I can build on."

The calendar from [[intervals]] now shows busy blocks honestly, thanks to [[intervals/merge-intervals]], and Nisha faces the question the cafe owner actually pays her for. The cafe has a function room, singular, one room, and Dev, Kabir, and Sana keep booking it at overlapping times. Maya asks how many rooms the cafe would need so that nobody is ever double-booked. Not how many rooms are used at some point in the day, but the peak: the largest number of bookings happening at the same instant, because that peak is the room count that never makes anyone wait in the corridor. This room, meeting rooms, counts simultaneous overlaps, and its method is a timeline walk with a counter, the sweep line, which sounds fancier than it is: Nisha walks the day from morning to night once, pinning a `+1` when a booking starts and a `-1` when a booking ends, and the counter's highest reading is the answer.

The timeline view dissolves the booking list into events, and the ordering rule at equal times is the whole subtlety of the room, so learn it with the door story. Kabir's meeting ends at `20`, Dev's starts at `20`. Are they ever in the room together? No. One leaves, the other enters, the room never holds both, and one room serves both bookings back to back. On the timeline that means at any shared timestamp, ends are processed before starts: the `-1` lands before the `+1`, the counter dips, then rises, and the peak never registers a phantom crowd that existed only at an exact instant between two heartbeats. Process starts first at a shared time and the counter briefly claims both meetings coexist, demanding a room the cafe does not need. Same bookings, same timeline, one ordering choice, different answer. Nisha writes "leaves before arrivals" at the top of the sweep like a door policy, because it is one.

The timeline ticks forward through the little wall clock of chalk marks, arrivals climbing the counter, departures dropping it, and at the `20` minute mark Nisha raises one finger like a conductor stopping an orchestra precisely on the beat.

```js
// fewest rooms so nobody waits - sweep the timeline, peak counter wins
function minRooms(intervals) {
  events = []
  for booking in intervals:
    events.push([booking.start, +1]) // arrival: one more room occupied
    events.push([booking.end, -1]) // departure: one room freed
  events.sort by time, and at equal times -1 before +1 // leaves before arrivals
  inUse = 0
  peak = 0
  for event in events:
    inUse = inUse + event.delta
    if inUse > peak:
      peak = inUse // busiest instant so far sets the room count
  return peak
}
```

Walk today's bookings through Nisha's timeline. Kabir's long standup `[0, 30]` arrives first, counter `1`. Sana's intro call `[5, 10]` arrives, counter `2`, peak so far `2`. Sana leaves at `10`, counter `1`. Dev's booking `[15, 20]` arrives, counter `2`. Dev leaves at `20`, and Sana's next booking `[20, 25]` arrives at the same timestamp, leaves processed first by house rule, counter dips to `1` then back to `2`, never `3`. Sana leaves at `25`, counter `1`, and Kabir's marathon finally ends at `30`, counter `0`. The peak the counter recorded along the way is `2`, and two rooms is the honest answer the cafe needs, one for Kabir's marathon overlapping everybody, one rotating through the short bookings. No booking ever waited, and no third room was built for a crowd that existed only at a shared minute boundary.

The sweep view has a popular cousin worth recognising on sight, because interviewers swap between them freely. Sort all start times into one list and all end times into another, then walk the starts with a pointer into the ends: each new start either reuses a room whose earliest ending has already passed, advancing the ends pointer, or demands a new room. Same peak, same door policy, `start >= earliest end` meaning the room is free, back-to-back reuse included. Sweep events or twin sorted lists, both are the timeline walk wearing different coats, and both cost O(n log n) for the sort and O(n) for the walk, after which the answer is one counter's peak. What neither method needs is the merged blocks from [[intervals/merge-intervals]], useful for showing busy time, useless for counting simultaneity, since merging erases exactly the overlap counts this room lives on. Do not merge first here. Sweep raw bookings.

Nisha chalks the peak number onto the calendar's corner and starts negotiating for a second room's key. Whenever a problem asks for the maximum number of things happening at once, rooms needed, concurrent downloads, peak load of any kind, and durations are intervals on a shared timeline, stop looking at the bookings and start walking the timeline: `+1` on arrival, `-1` on departure, leaves before arrivals at shared instants, answer hiding in the counter's highest reading. Next room, Sana arrives with one brand-new strip and a calendar that is already merged, and asks where it fits without redoing the whole day.

Post-credit scene: the peak `2` is chalked in Nisha's corner, two room keys hang by the door, and Sana bursts in with a brand-new strip already half pinned. Nisha catches it mid-air without turning around. "New movement," she says to you. "Walk it in. Three phases. Do not rebuild the whole day."
