---
title: "Partition Labels"
description: "Splitting a sequence into the fewest pieces without breaking groups apart."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["greedy"]
isPinned: false
growthStage: "blooming"
chapter: "17.5"
---

### Overview

Cold open, chalk dust everywhere. Maya has written a long string across the cafe menu board, `ababcbacadefegdehijhklij`, letters scattered like confetti, and drawn tape marks where she wants the board cut into pieces. "Rules," she says, capping the chalk with ceremony. "Every letter's appearances must live entirely inside one piece. No family split across a cut. Fewest pieces that respect the families, lengths reported in order. Nisha has opinions about tape. I have opinions about greed. Cut carefully, agent."

The trick is knowing every family's furthest address before cutting anything. One tally pass over the string records, for each letter, its last occurrence index, where that family finally stops appearing. Then the walk extends a current piece boundary greedily: carry `end`, the furthest last-occurrence seen so far inside the piece, as the frontier from the jump game in [[greedy/jump-game]] wearing chalk. At each position, raise `end` to at least that letter's last occurrence. The moment the walker's position reaches `end`, every family started inside this piece also ends inside it, no letter crosses the coming cut, and the piece is safe to tape off at the earliest legal moment. Earliest legal is fewest pieces, because cutting later can only merge families into longer pieces, never split the current piece further without breaking a family that reaches across. Greedy safety here is forced-move logic: at the first position where the frontier closes, any valid partition must cut there or later, and cutting there never harms the rest, the exchange argument from [[greedy/when-local-best-global-best]] in chalk form.

```js
// fewest pieces keeping each letter's family whole: last occurrence is the frontier
function partitionLabels(s) {
  last = {} // letter -> its final index in the string, tallied in one pass
  for i in 0 .. s.length - 1:
    last[s[i]] = i
  out = []
  start = 0 // first index of the piece currently being grown
  end = 0 // furthest reach of any family started inside this piece
  for i in 0 .. s.length - 1:
    if last[s[i]] > end:
      end = last[s[i]] // this letter's family extends the piece's obligation
    if i == end:
      out.push(end - start + 1) // frontier closed, tape here, earliest legal cut
      start = i + 1
  }
  return out
}
```

Walk the menu string. The `a` family last appears at index `8`, `b` at `5`, `c` at `7`, so the frontier runs out to `8` through the opening `ababcbaca` and the first tape lands after index `8`, length `9`, the longest opening family entanglement on the board. What remains, `defegde...`, behaves the same in miniature, its frontier closing at length `7`, then the tail `hijhklij` at length `8`. Answer `[9, 7, 8]`, three pieces, and every letter lives entirely inside exactly one of them. Try cutting the first tape earlier, anywhere before index `8`, and you sever the `a` family mid-string, which the rules forbid, or sever `c`, whose last appearance sits at `7`. The earliest legal cut is not a preference. It is forced, which is why greedy here is not a hope but a deduction.

Nisha runs one finger along the tape marks and nods at the `9` the way she nods at a correctly filed calendar. "Frontiers close, tapes land, families whole," she recites. "Last room of the counter, agent. Greedy stops grabbing snacks and starts spending capital, and it will need a heap to even see its options."
