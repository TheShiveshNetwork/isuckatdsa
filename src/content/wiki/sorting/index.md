---
title: "Sorting"
description: "Organizing a messy room, several different ways."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["sorting"]
isPinned: true
growthStage: "sprouting"
chapter: "9"
---

### Overview

Cold open, 5:40 a.m., storeroom door swinging wide on a scene Maya surveys like a detective arriving second at a crime scene. Ten thousand jars, if the delivery manifest is to be believed, are standing in glorious disorder along every shelf, labels backwards, tall jars hiding short ones, a crime against inventory committed by the supplier her rival agency politely calls Baron von Chaos. "Evidence audit at dawn," Maya says, handing you gloves. "Sort the room, agent. Every method we try, we try on this shelf, with the clock running and the Baron watching from history."

"Sorting tomorrow. Bring snacks," Maya wrote under the chalkboard in [[backtracking]], and tomorrow has arrived with a delivery disaster. The cafe storeroom is a graveyard of unsorted jars, all different heights, because yesterday's suppliers apparently compete in chaos. Maya wants one thing: smallest jar on the leftmost shelf slot, tallest on the rightmost, everything in between in rising order. That is sorting. Not glamorous. Just arranging a messy room so the next person can find anything in seconds, the same promise the [[arrays]] building made with its numbered doors, except now the doors have to be numbered by you.

Every sort in this chapter is a different way Maya and you could shelve those jars by hand. The slow obvious ways work and insult your patience. The clever ways borrow tricks from chapters you already own: the shrinking promise from [[foundations/core-patterns]], the split-and-trust dolls from [[recursion/divide-and-conquer-mindset]], the tally sheet from [[hashing/frequency-map]], and the merging lines from [[linkedlists/merging-sorted-lists]]. By the end you will not memorise seven algorithms as seven facts. You will remember seven shelving methods, each with one picture attached, and the picture will rebuild the code.

Two words before the shelves, because both decide real problems. Sorting ascending means smallest first, the default in this chapter. Stable means equal jars keep the order they arrived in: sort two jars both `10`cm tall and they come out in the order they went in, which matters when the height is only the first thing you care about and the label written on the jar is the second. Some methods are stable, some casually reorder equals while nobody is watching, and knowing which is which is a classic interview trapdoor. Watch for it in every room.

Here is the storeroom tour, in order:

- [[sorting/simple-sorts]] - bubble, selection, and insertion: the obvious ways, each with a one-line promise about what part of the shelf is already done
- [[sorting/efficient-sorts]] - merge, quick, and heap sorts: split the room, trust smaller rooms, or keep a champion on top, all near `n log n`
- [[sorting/sorting-without-comparing]] - counting, bucket, and radix sorts: stop comparing jars altogether and shelve or tally by size and digits instead
- [[sorting/quickselect]] - Maya only needs the third tallest jar for the top shelf, so why sort the entire room? The partition trick that finds one rank and walks away

One honest warning before the first jar is lifted. Sorting is never free, and clever has a price list. The obvious methods cost O(n²) comparisons on a big delivery. The clever comparison methods cost about `n log n`, the fastest any comparing sort can promise in the worst case, and two of them pay extra shelf space or luck for it. The no-comparing methods can beat that only by cheating the rules of the room, small integer heights, nicely spread sizes, sortable digits, and they charge you memory for the cheat. Every room in this chapter is that trade wearing an apron: time, space, stability, worst case. Pick your poison by naming what the room can afford.

Maya cracks her knuckles at the storeroom door. Smallest jar left, tallest right, no jar left behind. Start with the obvious ways, because obvious is where every cleverer idea in this chapter was born: someone, somewhere, watched a jar bubble to the end of a shelf and thought, there has to be a faster way to use that.

Post-credit scene: the audit inspector reaches the storeroom door at dawn, notebook open, and Maya slides one perfectly straight shelf into view like a card trick. "Obvious methods first, agent," she murmurs, while the inspector counts. "We earn the clever rooms."
