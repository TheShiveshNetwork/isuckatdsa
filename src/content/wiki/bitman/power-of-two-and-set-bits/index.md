---
title: "Power of Two & Set Bits"
description: "Quick tricks for checking and counting bits."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["bitman"]
isPinned: false
growthStage: "evergreen"
chapter: "19.2"
---

### Overview

Cold open, one lamp glowing in the dark from [[bitman/bitwise-basics]], and Maya is shielding it with her hand like a candle in a draft. "Power of two," she whispers. "One lamp lit, every other dark: `1, 2, 4, 8, 16`. The instant a second lamp joins, the number stops being a power and starts being a committee. Tell the committee apart, agent, with one flicker." Nisha uncaps her pen over the counter column. "Counting lit lamps is data entry," she says. "It had better be fast data entry."

The flicker is `n & (n - 1)`. Subtracting one from a number flips its lowest lit lamp off and lights every lamp below it: `12` is `1100`, minus one is `1011`, and AND-ing the two leaves `1000`, only the formerly lowest lit lamp surviving the intersection, because every lower lamp was dark in the original. For a power of two there is exactly one lit lamp to begin with, so that survivor is the whole intersection, and then subtracting one more time... the test reads it directly instead: `n` is a power of two exactly when `n > 0` and `n & (n - 1) == 0`, the single lit lamp clearing itself in the AND and leaving darkness. The `n > 0` guard is not pedantry, since `0 & -1` also reads zero in two's complement arithmetic and zero is nobody's power of two. One AND, one subtraction, constant time, no loop, no logarithm, which is why this trick has ended more whiteboard silences than any logarithm table ever printed.

Counting lit lamps, the set-bit count, spends the same flicker repeatedly. Brian Kernighan's method: while the number is non-zero, AND it with itself minus one and count the rounds. Each round clears exactly the lowest lit lamp and lights the lamps below it, which the next round's AND promptly discards because they were dark in the evolving number... stated plainly, each iteration removes one set bit and no other, so the loop runs exactly once per lit lamp, not once per bit position. A number like `13`, binary `1101`, clears its low lamp to `1100`, then `1000`, then `0`: three rounds, three lit lamps, done, skipping every dark lamp in the row without visiting it. Languages ship a builtin popcount for the same job and hardware executes it natively, which Maya mentions only to dismiss: "Builtins are for production, agent. The flicker is for understanding, and understanding is what interviews bill by the hour."

```js
// one lit lamp or many: flicker the lowest lamp off, count and check the rounds
function isPowerOfTwo(n) {
  return n > 0 and (n & (n - 1)) == 0 // clears the only lamp, leaving zero, iff exactly one was lit
}

function countSetBits(n) {
  count = 0
  while n != 0:
    n = n & (n - 1) // lowest lit lamp off, lower lamps lit by the subtraction die in the AND
    count = count + 1 // one round per lit lamp, dark lamps never visited
  return count
}
```

Two neighbours of the flicker complete the room. The lowest lit lamp itself, `n & -n` from [[bitman/bitwise-basics]], isolates the lamp the flicker would clear next, useful whenever a bit iteration wants the lowest set bit's position or value. And `n & (n - 1)` equalling zero has a sibling test at the other end: a number with exactly two lit lamps satisfies `n & (n - 1) != 0` while clearing both in two rounds, the counting loop above answering the question by its round count for free. Tricks compound like this in bits-land, one gesture unlocking the next room's door.

Maya flips the single lamp off and the board goes properly dark for one beat. "One lamp, one flicker, one count," she recites. Nisha closes the counter column and opens a fresh page headed with a crowd scene: a hundred values, every one duplicated except one shy survivor. "Next," she says, "we find the unpaired lamp's owner without counting anybody. XOR has opinions about secrecy."
