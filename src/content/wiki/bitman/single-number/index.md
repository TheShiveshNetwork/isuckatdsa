---
title: "Single Number"
description: "Using XOR to find the one thing that doesn't have a pair."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["bitman"]
isPinned: false
growthStage: "evergreen"
chapter: "19.3"
---

### Overview

Cold open, a crowd scene on the light board from [[bitman/power-of-two-and-set-bits]]. Maya has lit the lamps for a hundred values in a row, every value appearing exactly twice except one shy number standing unpaired in the middle of the crowd, and she is watching it the way she watched the grey-coated man, for the one figure not moving in a pair. "Find the single one," she says. "No notebook. No tally sheet from [[hashing/frequency-map]]. One pass, one running lamp row, and the pairs cancel themselves if you let XOR do the introductions." Nisha, scandalised on principle: "Without a frequency map? In this economy of clerks?" Maya smiles. "XOR is the clerk, Nisha. It just forgets in pairs."

XOR forgets in pairs because of its two algebraic manners, lamp by lamp from [[bitman/bitwise-basics]]: `x ^ x = 0`, identical rows cancel lamp for lamp, and `x ^ 0 = x`, an all-dark row changes nothing. XOR is also associative and commutative, order is irrelevant to the final row, which together make the crowd trick inevitable. Fold the entire array into one running XOR: every duplicated value appears twice, its two appearances annihilate each other wherever they sit in the fold, and the single unpaired value is the only row left standing in the accumulator at the end. No sorting, no hashmap tally, no notebook at all. One pass, O(n) time, O(1) space, the cheapest room in this chapter by a margin Nisha finds faintly offensive to her profession.

```js
// every value twice except one: fold with XOR and the pairs erase themselves
function singleNumber(nums) {
  acc = 0 // the running lamp row, starts dark
  for x in nums:
    acc = acc ^ x // identical values cancel in pairs, the single one survives the fold
  return acc
}
```

Fold `[4, 1, 2, 1, 2]` by hand. `0 ^ 4` lights the `4` row. XOR `1`, row becomes the lamp pattern of `5` in that row's terms, addition without carries being exactly what lamp columns do independently. XOR the second `1`, its lamps cancel the first `1` entirely, row falls back to plain `4`. XOR `2`, then the second `2` cancels it, and the accumulator closes on `4`, the unpaired resident, having met every other value exactly twice and forgotten all of them on schedule. Shuffling the crowd changes nothing, because XOR's commutativity means the fold's destination never depended on the visiting order, a property the frequency map from [[hashing/frequency-map]] spends O(n) memory to buy and this fold gets for free from algebra.

The limits deserve their sentence because interviews mutate this problem on purpose. Every other element exactly twice is the load-bearing assumption: a value appearing three times survives the fold partially, `x ^ x ^ x = x`, indistinguishable from the single one, and the room's variant with every value thrice needs counting lamp columns modulo three, a harder machine built from the same gestures. Knowing exactly which pairing law the crowd obeys is the whole design question, stated before the fold, like every convention in this saga.

Maya dims the unpaired lamp at last and the crowd scene empties into darkness. "Pairs cancel, singles confess, notebook unwritten," she recites. Nisha is already flipping the board's switches in combinations, whole subsets lighting and darkening in sequence. "Last room of the board," she says. "Sets as switches, trainee. You will enumerate every submask of a crowd without ever listing its members twice."
