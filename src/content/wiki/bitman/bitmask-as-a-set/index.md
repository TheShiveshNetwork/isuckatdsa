---
title: "Bitmask as a Set"
description: 'Representing "which items are included" as a row of switches.'
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["bitman"]
isPinned: false
growthStage: "evergreen"
chapter: "19.4"
---

### Overview

Cold open, the board becomes a guest list. Maya flips switches in a pattern, three lit out of six, and reads the lit lamps aloud like names called at a door: stops `0`, `2`, and `4` are on tonight's route, the rest are scenery. "A set, agent," she says. "Not a list, a row. Lit means in, dark means out, and the whole guest list fits in one integer, which is why [[dp/bitmask-dp]] could carry a travelling route in its pocket." Nisha trains her handler's eye on the pattern. "Test, set, clear, toggle," she recites. "Four gestures and the list behaves. Enumerate carefully, trainee: subsets are where amateurs duplicate guests."

The four gestures are the basics from [[bitman/bitwise-basics]] pointed at membership. Test whether item `i` is in the set: AND the mask with `1 << i`, non-zero means lit, in. Set the item: OR with `1 << i`, lit from now on, idempotent if already lit. Clear the item: AND with the complement of `1 << i`, that one lamp forced dark while every other lamp survives the intersection untouched. Toggle the item: XOR with `1 << i`, lit becomes dark and dark becomes lit, the guest flips attendance by showing up to the switch. Set operations between whole masks reuse the same gestures wholesale: union is OR masks together, intersection is AND, difference is AND with the complement of the subtrahend, symmetric difference is XOR. A set written as a row of switches turns [[hashing/seen-it-before]]'s guest list into arithmetic, membership tests costing one AND instead of a hash lookup, at the price of a bounded universe: items need indices, and twenty items is a comfortable board while two million contacts want the hashing chapter's labeled lockers back.

```js
// the guest list as switches: test, set, clear, toggle one item by index i
function has(mask, i) {
  return (mask & (1 << i)) != 0; // lit means invited
}
function add(mask, i) {
  return mask | (1 << i); // light the lamp, already lit is harmless
}
function remove(mask, i) {
  return mask & ~(1 << i); // force lamp i dark, every other lamp survives
}
function toggle(mask, i) {
  return mask ^ (1 << i); // flip lamp i either way
}
```

Submask enumeration is the room's party trick and the reason [[dp/bitmask-dp]] could afford its state census. Given a mask, its submasks are every set contained in it, and the loop `sub = (sub - 1) & mask` walks them all, from the mask itself down to the empty set, each exactly once. Subtracting one clears the lowest lit lamp and lights everything below it, the flicker from [[bitman/power-of-two-and-set-bits]], and AND-ing with the original mask then erases those borrowed lower lamps, leaving precisely the next smaller submask in a strict countdown through subsets. For mask `1011`, decimal `11`, the walk visits `1011, 1010, 1001, 1000, 0011, 0010, 0001, 0000`: eight submasks, `2` raised to the three lit lamps, no duplicates, no omissions, termination guaranteed when the empty set is reached and the loop breaks before underflowing. That countdown is how subset-sum DPs, set-cover searches, and every enumeration over attended stops in the bitmask DP room actually iterate their guest lists, one switch pattern at a time, in hardware's favourite order.

Maya runs the countdown loop with her thumbnail, lamps falling dark in sequence like guests leaving a party in perfect reverse arrival order. "Test, set, clear, toggle, enumerate," she recites. "The board is a set, agent, and sets were the guest list all along." Nisha closes the wiring diagram with the reluctance of a woman whose favourite chapter is ending. "Tomorrow is the recognition wall," she says. "Every problem we have met, filed by its clues. Bring the whole saga, trainee. We are going to learn to smell the pattern before touching the code."
