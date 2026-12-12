---
title: "Queue via Two Stacks"
description: "Faking a line using two piles of plates."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["queue"]
isPinned: false
growthStage: "sprouting"
chapter: "6.1"
---

### Overview

Cold open, second coffee. The premiere line is forty-deep and moving, and Maya has just realised, with the serenity of a woman watching her own plan detonate, that every tray in her kitchen is a plate pile. Piles serve the newest customer first. The contact is eleventh in line. "We cannot rebuild the counter," she says, already stacking trays. "So the counter gets two piles, a pour, and exactly one chance to get it right."

The morning line from [[queue]] is already at the door, and Maya has a kitchen problem: every tray she owns is a plate pile. Piles serve the newest customer first, the exact opposite of the line she needs. So she does the only trick the kitchen allows. She keeps two piles, and pours one into the other whenever the serving pile runs dry.

Here is the setup. New arrivals go onto the inbox pile, one plate at a time, so the newest arrival sits on top, exactly like [[stack]]. Plates leaving the cafe must come off a serving pile, the outbox. But the outbox starts empty, and a pile that receives plates one by one can only ever serve the newest first. The magic move fixes that: when the outbox is empty and somebody at the counter needs serving, Maya pours the whole inbox pile into the outbox, plate by plate. Pouring a pile onto another pile reverses it. The plate poured first, the newest arrival, lands at the bottom of the outbox. The plate poured last, the first arrival of all, lands on top, ready to be served first. Do not take that on faith, watch the plates.

Walk three tickets through the kitchen. Customers `1`, `2`, `3` arrive, inbox pile bottom-to-top is `1, 2, 3`, with `3` on top. Counter calls for the front of the line, customer `1`, but the outbox is empty, so Maya pours: `3` goes over first, then `2`, then `1` lands on top of the outbox. Outbox bottom-to-top is now `3, 2, 1`. Pop `1`, served, correct first customer. Pop `2`, correct second. Customer `4` arrives meanwhile, onto the empty inbox. Outbox still has `3`, so serving continues from the outbox, `3` goes next, no pouring needed. Only when the outbox is finally empty does the lone `4` get poured over and served. Order served: `1, 2, 3, 4`. A line, built from nothing but piles.

Maya lifts the inbox pile with both hands, the way you lift a tray of evidence you are about to pour into a different box. Somewhere in the line, the eleventh face is watching her do the maths.

```js
// a fair line from two plate piles - amortized O(1) per operation
function makeQueue() {
  inPile = [] // arrivals stack here, newest on top
  outPile = [] // serving stack, oldest served first from its top
  function pour() {
    while inPile.length > 0:
      outPile.push(inPile.pop()) // pouring once reverses the order, piles cancel out
  }
  function enqueue(x) {
    inPile.push(x) // join the back of the line
  }
  function dequeue() {
    if outPile.length == 0:
      pour() // only pour when the serving pile is dry
    return outPile.pop() // serve the front of the line
  }
  function peek() {
    if outPile.length == 0:
      pour()
    return outPile[outPile.length - 1] // look at the front, serve nobody
  }
  return { enqueue: enqueue, dequeue: dequeue, peek: peek }
}
```

That pour looks expensive, like the shuffle from [[arrays]] wearing a disguise. It is not, and the reason is the prettiest accounting trick in this chapter. Yes, pouring `m` plates costs `m` moves in that one moment. But every plate is poured at most once in its whole life: it sits in the inbox, gets poured exactly once into the outbox, and leaves. Charge each pour move to the enqueue that put the plate in the inbox in the first place, and every operation costs O(1) on average. That "on average" is called amortized. One unlucky customer pays for a big pour, everyone else pays almost nothing, and the queue as a whole stays fast.

Two rules keep the line honest:

- Pour only when the outbox is empty. If you pour new arrivals on top of a half-served outbox, those newcomers land above plates that arrived earlier, and the pile behaviour leaks back in: newest served before oldest. The empty check before pouring is the whole fairness guarantee.
- `peek` pours too, and pops nothing. Looking at the front of the line still needs the oldest arrival on top of the outbox, so it triggers the same pour, then reads the top plate without removing it.

Whenever a problem hands you only stack operations, or asks you to build one structure out of the opposite one, remember the two-pile pour. A stack reversed is another stack facing the other way, and two reversals make a line.

Post-credit scene: the line clears in perfect order, contact served eleventh exactly on schedule, and the empty outbox pile sits on the counter like a magician's innocent hat. In the afternoon, Maya starts rebuilding the line for a different kind of surveillance entirely.
