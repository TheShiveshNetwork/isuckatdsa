---
title: "Valid Parentheses"
description: "Making sure every opening bracket finds its matching close."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["stack"]
isPinned: false
growthStage: "sprouting"
chapter: "5.1"
---

### Overview

Cold open, 9:03 p.m. The grey-coated man has ordered nothing, eaten nothing, and written down every licence plate on the street, including yours. Maya, without looking up from the ticket spindle, murmurs: "Orders in this kitchen nest. A plate for the inner order cannot leave before the ticket under it is cleared, and a ticket coming off the spike had better match the plate going out." She is still talking about brackets. She is also not only talking about brackets.

Back in the kitchen from [[stack]], Maya points at the order spindle by the stove. It is the spike where cooks impale tickets as orders arrive. Every new ticket goes on top of the spike, and when a plate goes out, the top ticket comes off. The newest ticket is always the one staring at you. That spike is a pile of plates in disguise, and tonight's tickets are brackets.

Maya's rule for the closing clear-out: an opening bracket `(`, `[`, or `{` is a fresh order clipped onto the spike. A closing bracket `)`, `]`, or `}` says the newest order is served, so its ticket must come off the top. But the ticket on top has to be the matching kind. If the top ticket is a `[` and a `)` shows up, something is very wrong: the `[` order was never finished, yet a plate for the `(` order is trying to leave. Wrong ticket on top means invalid, no debate.

That reverse-order rule is the whole shape of nested brackets. In `{{[]}}` the inner `[` must close before the outer `{` can, exactly like plates: last ticket on, first ticket off. And in `([)]` the `)` arrives while `[` is still on top, which can never happen in a real kitchen or a real bracket string.

So the check is one walk with a pile:

- Opening bracket? Push it on the pile.
- Closing bracket? The pile must not be empty, pop the top, and it must be the matching opening bracket. Any mismatch, stop, invalid.
- End of the string: valid only if the pile is empty. Leftover tickets mean orders that were never served.

Maya clips a ticket, then another, and does not look at the window once. "Newest order on top," she says. "Oldest order served last. Sound familiar?" It should. It is the pile rule with handwriting on it.

```js
// one walk, top ticket must always match - O(n) time, O(n) space
function isValid(s) {
  pairFor = { ")" : "(", "]" : "[", "}" : "{" } // closing bracket -> its opening ticket
  pile = []
  for ch in s:
    if ch == "(" or ch == "[" or ch == "{":
      pile.push(ch) // new order, clip it on top of the spike
    else:
      if pile.length == 0:
        return false // a plate with no ticket at all
      topTicket = pile.pop() // newest order must be the one leaving
      if topTicket != pairFor[ch]:
        return false // wrong ticket on top, orders crossed over
  return pile.length == 0 // no unserved orders left on the spike
}
```

Walk `"{[]}"` through the kitchen once: `{` goes on, `[` goes on top of it, `]` arrives, top ticket is `[`, match, off it comes. `}` arrives, top is now `{`, match, off. Pile is empty at the end, every order served in reverse order, valid. Now walk `"([)]"`: `(` on, `[` on top, then `)` arrives asking the `(` ticket to leave while `[` is still sitting on the spike. Pop gives `[`, expected `(`, mismatch, invalid. You never needed to look deeper in the pile. The top ticket tells the whole story.

Two traps catch everyone the first time they cook this dish:

- Forgetting the empty check. A closing bracket on an empty pile is not a mismatch, it is a plate trying to leave a kitchen that never took the order. Check length before you pop, or the pop crashes.
- Forgetting the final check. `"(()"` pops cleanly the whole way and still is not valid, because one `(` ticket is left on the spike at the end. Empty at the end is half the rule.

Whenever a problem shows opening and closing pairs that must nest properly, one partner at a time, in reverse order, clip tickets on a spindle. Push on open, pop and match on close.

Post-credit scene: the tickets all clear, exactly in reverse order, and Maya finally glances at the window. The newspaper is gone. "Nested orders," she says, unclipping the last ticket with enormous satisfaction. "Anything that opens must close in reverse. Remember that when the plates start sorting themselves, which they are about to do."
