---
title: "Monotonic Stack"
description: 'Keeping a pile that only ever goes one direction, so you can peek at what''s "next bigger."'
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["stack"]
isPinned: false
growthStage: "sprouting"
chapter: "5.2"
---

### Overview

Interlude, 9:19 p.m. While the stakeout drags on, Maya starts tidying the washed plates by height, tallest at the bottom, because (she explains, sliding each plate in without looking) a watched kitchen is a calm kitchen, and a calm kitchen is a sorted one. Across the street the newspaper turns a page. You notice she has been sorting for four minutes without once glancing at the window. The surveillance is the sorting. The sorting is the surveillance.

Tickets cleared, Maya moves to the last chore in the kitchen: the plates from dinner are stacked by the sink in the order they arrived, heights all over the place. She wants them in a neat pile, tallest at the bottom, getting shorter toward the top. A pile kept in one order like that, never going up and down, is called monotonic. Ours only ever decreases as it goes up. Monotonic decreasing. Say that like a tidy rule and not a maths word: the pile always slopes down.

Here is why she bothers. A new plate arrives from the dining room claiming a height. If it is taller than the plates on top of our neat pile, those shorter plates are now in the wrong place, so they come off the pile, one by one. Each shorter plate that comes off gets the same piece of news: you waited, and the first thing taller than you has finally arrived, and it is this new plate. Plates taller than the new one stay put, still waiting for someone taller than them.

That is the entire monotonic stack trick, and it answers a question that shows up everywhere: for each thing in a list, what is the next bigger thing after it? The pile holds only things still waiting for their next bigger thing, in decreasing order. When a bigger thing arrives, it walks down the pile popping everything smaller and handing each one its answer. Everything bigger than the newcomer never gets popped by it, so it stays waiting. Every plate is pushed once and popped at most once, so escaping the naive "for each plate, rescan everything after it" double loop is automatic.

A plate taller than the pile-top arrives from the dining room, and Maya lifts the shorter plates off one by one, handing each the same news in the same flat tone: your taller one has arrived. Down the pile the news travels, nobody argues.

```js
// next greater element for every position - O(n) time, O(n) space
// the pile stores positions, bottom to top in decreasing value order
function nextGreater(nums) {
  ans = []
  for x in nums:
    ans.push(-1) // nobody bigger found yet, -1 means still waiting
  pile = []
  for i in 0 .. nums.length - 1:
    while pile.length > 0 and nums[pile[pile.length - 1]] < nums[i]:
      waiting = pile.pop() // this one just met its first bigger thing
      ans[waiting] = nums[i] // and the new plate is the answer
    pile.push(i) // newcomer now waits on top for its own bigger thing
  return ans
}
```

Try it on `[2, 1, 2, 4, 3]` while Maya stacks. The `2` waits. The `1` goes on top of it, shorter, fine. The next `2` arrives: it pops the `1` (answer `2`), then looks at the waiting `2` underneath, equal height, not smaller, so it stops and the new `2` waits on top. The `4` arrives and pops both waiting `2`s at once, handing each its answer `4`. The `3` waits on top, and at closing time the pile still holds `4` and `3`, who never met anyone bigger. Their answers stay `-1`. Result: `[4, 2, 4, -1, -1]`. Notice the newcomer answered a whole run of waiting plates in one visit. That burst of popping is the signature of this pile.

Keep three details straight and this pattern will not bite you:

- Store positions, not just values. The pile holds indices into the list, because later problems need distances and widths, not only the bigger value. Positions can always look up their value; a bare value cannot tell you where it stood.
- Equal heights do not pop each other here. The rule above pops only strictly smaller waiting plates, so an equal plate stays waiting for something strictly bigger. Some problems want equals popped too, and that one character, `<` versus `<=`, is a decision per problem, never a habit. Decide what "next bigger" means in your problem, then write the condition to match.
- Leftovers are not an error. Whatever is still on the pile at the end never met a bigger thing. Their answers were preset before the walk, `-1` here, `0` in the next note, so closing time needs no extra loop.

Maya taps the neat pile. Whenever a question asks for the next greater, next smaller, previous greater, or "how far until something bigger shows up", do not rescan the list for every element. Keep a decreasing pile of the still-waiting ones and let each newcomer answer everyone smaller than itself.

Post-credit scene: the neat pile slopes down to its shortest plate, and Maya taps it the way she taps a map coordinate. "Everything in that pile is still waiting for its taller one," she says. "Bring me the guest book. Some of those waiting plates have been waiting since Tuesday."
