---
title: "Array/String Signals"
description: "Clues that point to sliding window, two pointers, or prefix sum."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["recognition"]
isPinned: false
growthStage: "evergreen"
chapter: "22.1"
---

### Overview

Cold open, the whiteboard's left panel, arrays and strings in Maya's smallest handwriting. She taps the first cluster of clues with her chalk like a detective connecting photographs with string. "Sorted array, pair summing to a target," she reads. "Two pointers walking in from the ends, [[arrays/two-pointers]], because sortedness lets the sum steer the walk. Sorted array, single target to locate, binary search from [[binarysearch]] by the same logic. Repeated phrases about contiguous stretches, at most this many distinct characters, longest substring obeying a window rule: the sliding window from [[arrays/sliding-window]], expanding and shrinking a frame whose rule can be repaired by moving its left edge. And sums over stretches asked again and again, especially with negatives allowed where windows break: prefix sums and their hashmap cousins from [[arrays/prefix-sum]] and [[hashing/prefix-sum-plus-hashmap]], because a running total answers any stretch by subtraction." Nisha, reading over her shoulder with a red pen: "Sorted is a gift. Contiguous is a window. Repeated questions are a notebook. Approved."

The tells arrange themselves by what the problem whispers about order. Sorted input is the loudest tell in this neighbourhood: pairs steering by sum, single-value searches, first and last occurrences, rotations, and peaks all spend sortedness to discard half the world per step, the [[binarysearch]] family in full. Unsorted but contiguous wording, anywhere in the statement phrases like "subarray", "substring", "contiguous", "at most k distinct", points at the sliding window, with one fine-print fork: if the window's measure stays monotone as the frame shrinks, expand and repair; if negatives are allowed and sums must hit exactly `k` anywhere, windows break because shrinking can enlarge the sum, and the prefix-plus-hashmap notebook takes over. Strings follow the same tells with letters in place of numbers, the window camera from [[arrays/sliding-window]] photographing characters, frequency tallies from [[hashing/frequency-map]] counting anagrams and groupings, and palindromes split by whether random access exists to walk from both ends, true for strings, false for the linked trails in [[recognition/linked-list-signals]].

Constraints confess the rest. `n` up to `10^5` with a pair or window question expects a linear or logarithmic walk and quietly executes every nested-loop draft. Mention of duplicates, frequency, first repeat, or complement pairs points at the hash neighbourhoods, seen-before sets and complement lookups from [[hashing]], which turn rescans into O(1) notebook glances. A target sum with three numbers rather than two asks for sorting discipline plus a fixed first pick, still two-pointer powered. And an unsorted array asking for the k-th largest with no order needed is the heap-versus-quickselect trade from [[heap/kth-largest-smallest]] and [[sorting/quickselect]], named by its constraint: streaming data or small `k` votes heap, a stored array with average-case freedom votes partition.

Maya strings the last photograph to the board with satisfying firmness. "Sorted, spend halves. Contiguous, slide the frame. Repeated, write the notebook," she recites. "Next panel, agent. The trails with arrows, where every clue is a pointer problem wearing a trench coat."
