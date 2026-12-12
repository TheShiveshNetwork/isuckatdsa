---
title: "Simple Sorts"
description: 'Bubble, selection, and insertion sort - the "obvious but slow" methods.'
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["sorting"]
isPinned: false
growthStage: "sprouting"
chapter: "9.1"
---

### Overview

Cold open, 5:41 a.m. Maya prods the nearest jar with one gloved finger and it rocks, label-less, smug. "First principles," she says, in the tone of a woman about to make a trainee earn lunch. "Before the clever room, the obvious room. Three ways a human being sorts jars by hand, three promises, and every single one of them will insult your patience by breakfast. Watch the promises, not the jars."

The delivery jars from [[sorting]] are on the storeroom floor in glorious disorder: heights `5, 1, 4, 2, 8`. Before any clever method, Maya makes you earn it with the three obvious ones, the sorts you invent yourself the first time someone hands you a messy shelf. All three are O(n²) in the worst case, because all three are built from staring at pairs and positions one at a time. What separates them is the promise each one keeps after every pass, the pinky promise or invariant from [[foundations/core-patterns]]. Learn the promise and the code is just the promise, repeated.

Bubble sort lets the biggest jar float to the end. Walk the shelf comparing neighbours. Whenever a taller jar stands left of a shorter one, swap them, small jar-steps left, and the tallest jar in the unsorted region keeps swapping right until it bubbles all the way to the end of the pass. That pass guarantees one thing: the last slot now holds the tallest remaining jar, in its final place forever. Shrink the shelf by one from the right and repeat. The picture is a spirit level in a fizzy drink, the biggest bubble always finds the top. One upgrade worth the two lines it costs: if a whole pass makes no swaps, the shelf was already sorted, stop early. Sorted input then costs O(n), not O(n²).

The first jar resists, rolls half a turn, and then goes where the promise says it goes. Maya watches your hands the way coaches watch footwork: the promise is the footwork, the jars are just where the feet land.

```js
// bubble sort - neighbours swap, biggest bubbles to the end each pass
function bubbleSort(a) {
  for end in a.length - 1 down to 1:
    swapped = false
    for i in 0 .. end - 1:
      if a[i] > a[i + 1]:
        swap a[i] and a[i + 1] // taller jar steps right, out of order pair fixed
        swapped = true
    if swapped == false:
      return a // a silent pass means the shelf was already sorted
  return a
}
```

On `5, 1, 4, 2, 8` the first pass swaps `5` past `1`, past `4`, past `2`, and stops at `8` it cannot pass, leaving `1, 4, 2, 5, 8`. The `8` is home. Promise kept, shelf shrinks from the right, next pass bubbles `5` to its seat, giving `1, 2, 4, 5, 8`. Bubble sort is stable, neighbours swap only on strictly greater, so equal jars never cross each other.

Selection sort is bubble sort's bossy cousin. Instead of floating the biggest jar home one swap at a time, scan the whole unsorted shelf, crown the smallest jar, and swap it once into the front slot of the unsorted region. Promise: after each round, the prefix up to that slot is finished forever, smallest jars in final places, and the unsorted rest shrinks from the left. The scan is the expensive part, every round compares every remaining jar, so comparisons stay O(n²) on every input, sorted, reversed, or shuffled. The consolation prize is almost no moving: at most one swap per round, `n - 1` swaps for the whole shelf, the fewest swaps of any sort here. If moving jars is expensive and looking at them is cheap, selection sort is your room. It is not stable, though: swapping the crowned smallest jar with the front jar can jump it over an equal jar sitting in between, reordering equals without anyone noticing.

```js
// selection sort - crown the smallest remaining jar, swap it into place
function selectionSort(a) {
  for i in 0 .. a.length - 2:
    smallest = i // champion so far starts as the front jar of the unsorted shelf
    for j in i + 1 .. a.length - 1:
      if a[j] < a[smallest]:
        smallest = j // a smaller jar challenges, champion updated
    swap a[i] and a[smallest] // one swap per round, the front slot is finished
  return a
}
```

Insertion sort is the one you already do with a hand of cards, and it is the surprise of this room. Hold the shelf's left part sorted always, like cards fanned in your hand. Take the next jar from the unsorted side. It belongs somewhere inside the sorted hand. Slide every taller jar in the hand one slot right to make room, strictly taller only, then drop your jar into the gap. There is no swapping pairs and no scanning the future. Promise: after each jar is inserted, the prefix including it is sorted, though later smaller jars will push into it and shift things right without breaking its internal order. And here is the twist that makes insertion sort worth keeping in your pocket long after this room: on nearly sorted input, most jars are already almost home, the sliding costs almost nothing, and the whole sort runs in O(n). The clever `n log n` sorts in [[sorting/efficient-sorts]] cannot beat that on friendly input, which is exactly why real libraries use insertion sort for small and nearly sorted runs inside their bigger algorithms. It is stable too, because sliding only moves strictly taller jars.

```js
// insertion sort - take the next jar, slide taller ones right, drop it in the gap
function insertionSort(a) {
  for i in 1 .. a.length - 1:
    jar = a[i] // the newcomer, in hand
    j = i - 1
    while j >= 0 and a[j] > jar:
      a[j + 1] = a[j] // taller jar slides one slot right
      j = j - 1
    a[j + 1] = jar // the gap, drop the newcomer home
  return a
}
```

Three promises, one shelf, and a cheat sheet worth pinning inside the storeroom door. Bubble sort promises the suffix is finished, biggest first from the right, and stops early on sorted input, O(n) best case. Selection sort promises the prefix is finished, smallest first from the left, always O(n²) comparisons but at most `n - 1` swaps, and it is the unstable one of the three. Insertion sort promises the prefix is sorted after every jar, runs O(n) on nearly sorted input and O(n²) on reversed input, and is the one real-world libraries actually reach for on small runs. All three are staring at roughly `n²` pairs on a bad day, which on a delivery of ten thousand jars means a hundred million stares. Maya looks at the shelf, looks at the clock, and reaches for the room next door, where the dolls from [[recursion/divide-and-conquer-mindset]] finally get put to work.

Post-credit scene: five jars stand sorted, the wagon still groans with ten thousand, and Maya is already reaching for the recursion dolls taped to the wall. "Promises kept," she says. "Now we stop promising and start dividing."
