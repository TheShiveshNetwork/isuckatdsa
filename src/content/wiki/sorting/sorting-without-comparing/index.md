---
title: "Sorting Without Comparing"
description: "Counting sort, bucket sort, and radix sort."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["sorting"]
isPinned: false
growthStage: "sprouting"
chapter: "9.3"
---

### Overview

Cold open, 6:30 a.m. The efficient room has shelved three hundred jars and Maya is staring at them with the expression of a woman who has just caught the Baron cheating. "We compared every jar somehow," she says. "What if the labels did the work? What if nobody in this room ever has to ask which jar is taller?" She sweeps a row of pigeonholes clean with one forearm. "Refuse the comparison, agent. Make the sizes confess."

Maya's question from [[sorting/efficient-sorts]] hangs over the storeroom: what if nobody compared any jars at all? This room is where the comparisons stop. No jar is ever asked whether it is bigger than another jar. Instead, the jars' own sizes do the shelving, through tallies, pigeonholes, and digits. The catch, stated up front so nobody feels cheated later: these sorts beat the `n log n` comparison limit only by leaning on structure the input promises you. Small whole-number heights. Sizes spread evenly over a range. Fixed-width numbers with sortable digits. No promise, no cheat, back to comparing in the other rooms.

Counting sort is the tally sheet from [[hashing/frequency-map]] wearing a storeroom apron. The jars' heights are whole centimetres in a small known range, say `0` to `k`. Maya walks the delivery once and makes a tick mark for every jar in a row of pigeonholes, one pigeonhole per possible height: three `2`s, five `5`s, and so on. Then she shelves by pigeonhole, lowest first, putting exactly that many jars of each height onto the shelf. Nobody compared two jars. The range did all the work. Cost is honest on both sides: walking the jars is O(n), but the pigeonhole row itself is O(k) space and O(k) scanning even if the delivery is tiny and the range enormous, so counting sort is a bargain only when `k` is not wildly bigger than `n`. Negative heights break the direct version, heights are centimetres so Maya does not care, but in general you shift every value up by the minimum first, which needs to know the minimum, a tally range no longer starting at zero. For plain numbers equal jars are indistinguishable on the shelf, so stability is a non-question here; shelving records with labels needs the slightly fancier stable placement, same pigeonholes, written in delivery order, which is exactly the engine the third method in this room runs on.

A jar drops into its pigeonhole with a soft wooden tick, nobody having asked it anything at all, and Maya nods like a poker player watching a tell she did not have to buy.

```js
// counting sort - tally each value in its pigeonhole, then shelve by tally
function countingSort(a) {
  if a.length == 0:
    return a
  k = largest value in a plus 1 // pigeonholes for 0 .. max, assumes values are >= 0
  tally = array of k zeroes
  for x in a:
    tally[x] = tally[x] + 1 // one tick per jar, frequency-map style
  out = []
  for value in 0 .. k - 1:
    repeat tally[value] times:
      out.push(value) // shelve exactly as many jars as the tally counted
  return out
}
```

Bucket sort is pigeonholes for a wider world. Jar heights now arrive as arbitrary sizes spread over a range, not just small whole numbers, so Maya divides the range into `n` equal buckets, like post office boxes for size bands. Each jar drops into the bucket its size falls in, no comparisons between jars yet. Then each bucket gets sorted internally, by any method at all, insertion sort from [[sorting/simple-sorts]] is the usual choice because buckets are meant to stay small, and the buckets are emptied in order. When sizes spread evenly, every bucket holds about one jar, the internal sorts do almost nothing, and the whole job runs in expected linear time. When all the jars arrive with nearly identical sizes, they all land in one bucket and that bucket's internal sort inherits the whole problem, worst case back to whatever the internal sort costs. Bucket sort does not remove the work, it bets on the spread. Promise the spread, collect the winnings. Promise nothing, and the pigeonholes are just decoration on a slow sort.

```js
// bucket sort - value ranges become buckets, sort inside buckets, empty in order
function bucketSort(a) {
  if a.length == 0:
    return a
  buckets = n empty buckets, one per equal share of the value range
  for x in a:
    buckets[bucket index for x's size band].push(x) // drop the jar in its size band
  out = []
  for bucket in buckets:
    out += insertionSort(bucket) // small internal sorts, done by the insertion shelf
  return out
}
```

Radix sort is the cleverest cheat of the three, and the one with the best party trick. Maya stops shelving jars by total height and starts shelving them digit by digit, from the least important digit to the most: all the ones digits first, then the tens, then the hundreds, until the largest height runs out of digits. Each digit pass is a stable counting sort into ten buckets labelled `0` to `9`, stable meaning jars sharing the current digit keep the order the previous pass gave them. That stability is the entire trick, and the reason the passes run right to left. Watch it on `21, 13, 32`. Ones pass: `21` in bucket `1`, `32` in bucket `2`, `13` in bucket `3`, line becomes `21, 32, 13`. Tens pass, stable: bucket `1` gets `13`, bucket `2` gets `21` then `32`, emptied in their previous relative order, line becomes `13, 21, 32`. Sorted. Had the tens pass been unstable and emptied bucket `2` as `32` before `21`, the final line would read `13, 32, 21`, wrong, because the ones ordering that should break the tens tie was scrambled. Least significant digit first, stability every pass, most significant last. That sentence is the whole algorithm; everything else is bookkeeping. Cost is one counting pass per digit, O(d) passes over `n` jars for `d` digits, linear when digit count is fixed, as it is for ordinary machine numbers. Like counting sort it wants non-negative whole numbers, negatives handled by shifting or by sorting sign separately, a bookkeeping footnote rather than a new idea.

```js
// radix sort - stable counting sort by digit, least significant first
function radixSort(a) {
  if a.length == 0:
    return a
  largest = largest value in a
  place = 1 // current digit: 1 is ones, 10 is tens, 100 is hundreds
  while floor of largest / place > 0:
    tally = array of 10 zeroes
    for x in a:
      tally[digit of x at place] = tally[digit of x at place] + 1
    start = array of 10 zeroes // start[d] = first output slot for digit d
    running = 0
    for d in 0 .. 9:
      start[d] = running
      running = running + tally[d]
    out = array of a.length slots
    for x in a, in order:
      d = digit of x at place
      out[start[d]] = x // stable: equal digits keep their previous order
      start[d] = start[d] + 1
    a = out
    place = place * 10
  return a
}
```

Three cheats, three price tags. Counting sort trades comparisons for a tally row sized by the value range, glorious when heights are small whole numbers, impossible when the range dwarfs the delivery. Bucket sort trades them for a bet on even spread, linear when the bet wins, ordinary when it loses. Radix sort trades them for digit passes, one stable counting sort per digit, unbeatable for fixed-width numbers and the reason the tie-breaking stability rule above is worth memorising word for word. Maya sweeps the last pigeonhole clean. Some rooms, she notes, are won not by working faster but by refusing to do the work in the first place. Which raises the question hanging over the whole storeroom: if sorting every jar is the expensive part, what if Maya only needs one specific jar?

Post-credit scene: the pigeonholes empty in perfect order, the digits settle right-to-left like a combination lock opening, and Maya glances at the clock with two minutes left and a wicked idea. "One jar only," she says. "Third tallest. Clock's running."
