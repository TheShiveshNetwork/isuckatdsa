---
title: "Min Stack"
description: "A pile of plates that also remembers its lightest plate at all times."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["stack"]
isPinned: false
growthStage: "sprouting"
chapter: "5.5"
---

### Overview

Final scene, 10:32 p.m. The dinner service is over, the stakeout has folded, and Maya is doing the last chore with the energy of someone burning a very specific bridge: saucers, and a question that has followed you all night indoors. "Smallest plate in the pile. Right now. Again right now. And again after that one leaves." She is smiling in the way that means the test has already begun and you are, as usual, the only one who did not get the memo. Welcome to the lightest-plate problem, agent. Try to keep up.

Last job of the night. The last pile of plates by the sink is not dinner plates, it is saucers, and Maya has a problem that has nothing to do with washing. While the cafe is open she needs to know, at any second, the smallest number on the pile, and plates keep arriving and leaving while she asks.

Scanning the whole pile for the smallest plate every time somebody asks works, until it does not. Say the pile from bottom to top is `-2, 0, -3`. The smallest is `-3`, sitting on top, easy tonight but not every night. The moment that `-3` plate is taken away, Maya asks again, and now the answer is `-2`, buried at the bottom, and finding it means looking through the whole pile. Rescanning on every question works, but it gets slower with every plate on the pile, and it is exactly the habit this chapter exists to break. The pile rule from [[stack]] says you may only touch the top plate, so a scan that digs for the minimum is not even playing with our plates.

The fix is to never let the answer get buried. Every plate carries a sticky note, stuck on when the plate goes on the pile. The note says: the smallest plate in the pile from the bottom up to and including me. The bottom plate's note is its own value. Each new plate asks the current top plate for its note, takes the smaller of itself and that note, and writes that down as its own note. Then the answer to "what is the smallest right now" is always the note on the top plate, readable in O(1), no digging.

Maya writes the smallest number so far on a sticky note and presses it to the bottom saucer, then the next, and the next, each note smaller or equal to the one below. "There," she says. "Now ask me anything. The pile already knows."

```js
// each plate remembers the minimum from the bottom up to itself - all ops O(1)
function makeMinStack() {
  pile = [] // plates with sticky notes: { val, minSoFar }
  function push(x) {
    if pile.length == 0:
      minSoFar = x // first plate on an empty pile is its own minimum
    else:
      topMin = pile[pile.length - 1].minSoFar
      if x < topMin:
        minSoFar = x // I am smaller, my note says so
      else:
        minSoFar = topMin // the note below me is still the smallest
    pile.push({ val: x, minSoFar: minSoFar })
  }
  function pop() {
    return pile.pop().val // note goes with the plate, previous note resurfaces
  }
  function top() {
    return pile[pile.length - 1].val
  }
  function getMin() {
    return pile[pile.length - 1].minSoFar // top plate's note IS the answer
  }
  return { push: push, pop: pop, top: top, getMin: getMin }
}
```

Run tonight's saucers through it. Push `-2`: note says `-2`. Push `0`: note compares `0` with `-2`, writes `-2`. Push `-3`: note compares `-3` with `-2`, writes `-3`. `getMin` reads the top note and says `-3`, instantly. Now pop the `-3` plate and its note goes with it. The new top plate is the `0`, whose note still says `-2`, and that is exactly right: after the `-3` leaves, the smallest remaining plate really is `-2`. Nobody rescanned anything. The previous answer was stored on the plate underneath the whole time, waiting for its turn on top.

That stored note is the same state trick from [[foundations/core-patterns]]: carry the answer with the element, so removing it costs nothing. The price is honest and small, one extra number per plate, O(n) space for a pile of n plates, in exchange for every operation staying O(1).

Two ways people build this, both fine, pick one and stay with it:

- One pile of plates with sticky notes, as above. One push, one pop, everything in one place.
- Two piles side by side: the main pile, and a second smaller pile holding only the notes, the running minimums. Push the note only when the new plate beats or matches the current minimum (decide matching on purpose, it changes duplicate handling), pop the note pile only when a plate carrying that minimum leaves.

## Closing Time

Maya flicks the kitchen light. The whole night was one pile wearing different aprons. Plates showed you the rule: last on, first off, top only. Tickets on the spindle showed you matching in reverse order. The height-sorted pile showed you waiting things getting answered by the first bigger arrival, and the guest book turned that into days until warmer. The skyline turned it sideways into boundaries and widths. And the saucers showed you that a pile can remember an answer on every plate, so asking costs nothing.

So tomorrow, when a problem hands you nested pairs, a next bigger thing, a distance to a warmer day, a width between shorter neighbours, or a minimum that must survive pops, you will not reach for a fresh idea. You will reach for the sink pile. Push, pop, peek at the top, and ask what the top plate already knows.

Maya locks the door, hands you the last warm saucer as your tip, and says the cafe opens again tomorrow. The pile will be waiting by the sink. It always is.

Post-credit scene: the light clicks off over the sink, and in the dark Maya's voice, amused: "You kept the lightest plate known at all times, cleared a spindle in reverse order, sorted a waiting pile, read a skyline, and did not once reach under a pile. Tomorrow the cafe opens at dawn, there will be a line at the door, and the line, agent, plays by opposite rules."
