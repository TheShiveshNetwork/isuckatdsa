---
title: "Monotonic Deque"
description: "A line that kicks out anyone weaker than the newest arrival."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["queue"]
isPinned: false
growthStage: "sprouting"
chapter: "6.2"
---

### Overview

Interlude, 2:14 p.m. The premiere crowd thins, the contact has come and gone (twice, which Maya will explain exactly never), and the special line at the counter changes jobs. Saint-like patience is replaced by a clipboard and one question Maya asks like a bouncer with a memory: "Of the people still standing here, who is the biggest number?" A short line of candidates forms behind her, tallest at the front, and the afternoon air starts smelling faintly of surveillance.

Afternoon at the cafe, and the line at the counter has changed its job. Maya is tracking today's numbers, and she wants one specific person kept at the front of a special line at all times: the biggest number still in play. Not the biggest ever, the biggest among the people currently standing in the group. People join the group at the back as the day goes on, and people leave the group from the front when their time in the group ends. That special line is a deque from [[queue]], a line with a gate at both ends, and Maya keeps it sorted in decreasing order, biggest at the front, shrinking toward the back.

Here is the rule that makes the line magic. When a new number arrives at the back, Maya walks the line backwards from the back gate, kicking out every person weaker than the newcomer. Weaker means smaller or equal here, and here is why they can never matter again, in a group where people leave in the order they joined, which is how sliding windows work: a kicked-out person is smaller than the newcomer, and the newcomer joined later, so the newcomer stays in the group at least as long as the kicked-out person would have. For as long as the kicked-out person is still around, the newcomer is also around, standing in the same group and bigger. There is no future group where the kicked-out person is the biggest, because the newcomer beats them in size and outlasts them in time. Gone is gone, forever, and the line stays short.

That is monotonic deque in one breath: a decreasing line of candidates, where the front is always the current maximum. It is the decreasing pile from [[stack/monotonic-stack]] promoted to a line, and the promotion matters. The pile in Stack could only pop from the top, and only when a bigger arrival showed up. This line can also lose its front person, not because anyone beat them, but because their time in the group simply ran out. Removing from the front when a reign ends, and from the back when a newcomer dominates them, needs both gates. Neither a pile nor a plain queue has both. That is exactly why the deque exists in your pocket from [[foundations/core-patterns]].

A stronger number arrives at the back of the candidate line, and Maya walks it backwards with her ruler, tapping weaker candidates out of contention one by one. Nobody taps back. The ruler has seniority.

```js
// add position i as a candidate, kick out everyone it dominates from the back
// the deque holds positions, front to back in decreasing value order
function offerCandidate(dq, nums, i) {
  while dq.length > 0 and nums[dq[dq.length - 1]] <= nums[i]:
    dq.popBack() // back person is smaller-or-equal and expires no later than i, dominated
  dq.pushBack(i) // newcomer joins the back, still waiting to be the front someday
}
// current maximum is always nums[dq[0]], the front person's value
// when the front person's time expires, dq.popFront() removes them in O(1)
```

Walk the line with numbers `3, 1, 4, 1, 5` arriving one by one. `3` stands alone at the front. `1` joins behind it, smaller, harmless. `4` arrives and kicks `1` out from the back, then kicks `3` out too, because `4` is bigger than both and outlasts both: the line is just `4`. The next `1` joins behind `4`. Then `5` arrives and kicks out both `1` and `4`, taking the front for itself. At every moment the front of the line was the biggest number seen so far in the group, and the line never held anyone who could not someday become the answer.

Three details keep this line honest:

- Store positions, not just values, same rule as the pile in [[stack/monotonic-stack]]. A bare value cannot tell you when its turn expires. A position can always look up its value, and the expiry check is just comparing positions against the current window or group.
- Equals get kicked by the newcomer in this note, `<=`, not just smaller ones. An equal older candidate has the same value as the newcomer and expires no later, so it can never be a better answer than the newcomer. Kicking it changes nothing about the maximum value reported. Other problems may need equals kept, for example when the position of the first maximum matters. That is a per-problem decision, like the `<` versus `<=` choice on the pile. Say it out loud before you code it.
- Implementation matters at the front gate. Removing the front of a plain array shuffles everyone forward, [[arrays]] again, so the front and back operations here are the deque's own, `popFront` and `popBack`, both O(1) in a real deque. Pseudo-code that writes `dq[0]` for the front is reading the head of the line, not asking an array to shuffle.

Maya looks at the short line. Whenever a problem keeps a group that slides, expires, or changes over time, and keeps asking for its maximum or minimum, do not rescan the group. Keep the decreasing candidate line: strong newcomers kick weaker people out of the back, expired people leave from the front, and the front person is your answer. The next note points a camera at this line and lets it slide.

Post-credit scene: the candidate line ends the afternoon three people long, all of them watching the door. Maya picks up the brass camera frame from the storeroom shelf. "Now," she says, "we slide it."
