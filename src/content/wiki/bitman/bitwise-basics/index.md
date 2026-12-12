---
title: "Bitwise Basics"
description: "AND, OR, XOR, and shifts explained without the jargon."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["bitman"]
isPinned: false
growthStage: "evergreen"
chapter: "19.1"
---

### Overview

Cold open, the board is wired and humming. Maya flips two rows of lamps up side by side, `1100` and `1010`, decimal `12` and `10` in street clothes, and challenges you to predict the result of every gesture before her thumb moves. "AND first," she says. "A lamp survives only if both rows voted for it. Intersection, agent. The overlap is the answer." She thumbs the switches, `1000` stays lit, `8` in decimal, and Nisha, scoring on her clipboard like a judge: "Correct. OR next, and try to keep the streak alive."

Each operation is a per-lamp rule applied independently down the whole row, which is why the truth tables are four lines long and the operations never argue with each other. AND, written `&`, lights a position only when both inputs light it: `1100 & 1010 = 1000`. OR, written `|`, lights a position when either input does: `1100 | 1010 = 1110`, decimal `14`. XOR, written `^`, lights a position when exactly one input does: `1100 ^ 1010 = 0110`, decimal `6`, the symmetric difference, lamps where the rows disagreed. NOT, written `~`, flips every lamp in the fixed-width row, which is why its results look alarming in decimal for negative numbers under two's complement, the representation Nisha flagged in [[bitman]]: on a fixed-width board, NOT of `12` lights every dark lamp including the sign lamp in most modern languages, producing a large negative-looking value rather than a friendly small one. Stay with non-negative inputs and masks tonight, and NOT becomes a scalpel for building masks, flip all lamps then clear what you do not want, rather than a result you read directly.

```js
// the four gestures on the board, lamp by lamp
a = 12; // 1100
b = 10; // 1010
a & b; // AND:  1000 = 8,  lit only where both rows lit
a | b; // OR:   1110 = 14, lit where either row lit
a ^ b; // XOR:  0110 = 6,  lit where exactly one row lit
a << 1; // shift left:  11000 = 24, every lamp walks one place up, value doubles
a >> 1; // shift right: 0110 = 6,  every lamp walks one place down, value halves, floor
```

Shifts are the row sliding as a whole. Left shift by one moves every lamp to the next higher place, zeros pouring in at the bottom, exactly multiplying by two, lamps walking off the top edge are lost in fixed-width land. Right shift by one moves lamps down, flooring the division by two for non-negative numbers, zeros pouring in at the top for the logical flavour most languages use on non-negative values. Shifting by `k` multiplies or divides by `2^k`, which is why `1 << n` builds the mask with only lamp `n` lit, the switch-flipping tool [[dp/bitmask-dp]] borrowed for visited sets, and why `x >> k` extracts the high part of a number while `x & ((1 << k) - 1)` isolates its low `k` lamps, a mask of `k` ones built by shifting.

Two board habits prevent most beginner damage. The lowest lit lamp of a number has a name and a gesture: `x & -x` isolates it, because in two's complement the negation flips bits and adds one, leaving only the lowest `1` standing, a trick [[bitman/power-of-two-and-set-bits]] spends immediately. And masks are values, not vibes: to test lamp `i`, AND against `1 << i` and check non-zero, to set it OR against that same power, to clear it AND against its complement. The set-flipping chapter [[bitman/bitmask-as-a-set]] formalises those three gestures as the set operations they always were.

Maya kills the board except for one lamp, glowing in the dark like an exit sign. "Four gestures, four truth tables, one row," she recites. "Next room spends them. A number tells you whether it is a power of two by flickering exactly one lamp, if you know which switch to pull." Nisha is already reaching for the counter, because counting lit lamps is, professionally, data entry she respects.
