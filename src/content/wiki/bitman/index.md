---
title: "Bit Manipulation"
description: "A row of light switches, flipped on and off."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["bitman"]
isPinned: true
growthStage: "evergreen"
chapter: "19"
---

### Overview

Cold open, the light board returns. Maya hauls it off the storeroom shelf from [[dp/bitmask-dp]], dusts the switches with her sleeve, and flips the whole row off with one theatrical sweep of her hand. "Last chapter you borrowed these switches to remember visited stops," she says. "Tonight you learn what the switches are made of. Every number you have ever met in this saga, agent, is secretly a row of these lamps, lit and dark, and half the tricks in this chapter are just noticing which lamps are on." Nisha, reading the board's wiring diagram upside down with no visible effort: "Four operations, trainee. AND, OR, XOR, and shifting the whole row. Everything else is costume."

Every integer is a row of bits, binary digits, `1` for lit and `0` for dark, positional like decimal where each place is worth ten times the last, except each bit place is worth double: the `1101` on Maya's board reading right to left is `8 + 4 + 0 + 1 = 13`, the same lamp-thinking as the switchboard in [[dp/bitmask-dp]] with numbers instead of stops. The four operations are the whole wiring manual. AND lights a lamp only where both rows light it, the intersection. OR lights it where either row does, the union. XOR lights it where exactly one row does, the difference, the operation with a photographic memory for pairs cancelling out, which [[bitman/single-number]] exploits ruthlessly. Shifts slide the whole row left or right, multiplying or dividing by powers of two, lamps walking off one edge while zeros pour in the other. On top of those four gestures this chapter builds four rooms: the basics with truth tables and masks, power-of-two and set-bit counting tricks, the XOR unpaired survivor, and bitmasks as sets with submask enumeration.

Here is the board tour, in order:

- [[bitman/bitwise-basics]] - AND, OR, XOR, NOT, and shifts, truth tables, masks, and isolating the lowest lit lamp
- [[bitman/power-of-two-and-set-bits]] - the `n & (n - 1)` flicker that clears the lowest lit lamp, power checks, and counting lit lamps by flicking them off one at a time
- [[bitman/single-number]] - XOR's perfect memory for pairs cancelling, finding the one unpaired value in a crowd of duplicates with no notebook at all
- [[bitman/bitmask-as-a-set]] - sets as switch rows, test, set, clear, and toggle gestures, and enumerating every submask by repeatedly subtracting one

Maya flips the first lamp on with her thumbnail. "Four gestures," she says. "Every trick tonight is those four, wearing different hats." Nisha extends the palpable threat of a wiring diagram. "And sign bits," she adds. "Negative numbers store their rows in two's complement in most languages printed after approximately forever, which rearranges the lamps in ways novices find rude. We will stay in non-negative numbers tonight, trainee, and the board will stay polite."
