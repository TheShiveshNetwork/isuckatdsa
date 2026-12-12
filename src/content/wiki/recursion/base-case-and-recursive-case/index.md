---
title: "Base Case & Recursive Case"
description: "Knowing when to stop opening dolls and when to open one more."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["recursion"]
isPinned: false
growthStage: "sprouting"
chapter: "7.1"
---

### Overview

Cold open, the biscuit tin is open. Maya twists the biggest doll apart on the counter and sets the smaller one beside it, same painted face, same reluctant smile, and taps the solid tiny doll at the centre of the set with one fingernail. "Every nest ends here," she says. "The question that decides whether we finish tonight or open dolls until dawn is not how to open them. Anyone can open a doll. The question is which doll you refuse to open." Undercover patience, agent. Learn it at the counter.

Maya lifts the biggest doll off the shelf from [[recursion]] and sets it on the counter. Inside it, a smaller doll, painted the same. Inside that, smaller again. She asks the only two questions in this chapter: how do you know when to stop opening, and how does each doll get smaller than the one before? Answer those and you have written a recursive function. Dodge either one and the computer opens dolls until it falls over.

The stop is the smallest doll. At the very centre of the set sits a solid tiny doll with nothing inside it. You do not open it, there is nothing to open, you already know what it is. In code that is the base case: the input size where the answer is known directly, no calls needed. Zero is the usual centre. Sum the numbers from `0` is just `0`. An empty list sums to `0`. One item needs no recursion at all.

Everything bigger than the smallest doll is handled by one move, repeated. Open the doll, do the tiny piece that is yours to do, and hand the inside doll to a smaller you. That is the recursive case, and it has three beats, always in this order:

- Answer the smallest doll directly, if you are holding it. Base case first, before any calling.
- Peel exactly one layer: shrink the problem by a step you can name, `n` becomes `n - 1`, a list loses its first item, a string loses its first character.
- Trust the smaller doll. Call yourself on the shrunken problem and use whatever comes back, without re-deriving why it works. That trust is the recursive leap of faith from [[recursion]], the Lazy Boss intern from [[foundations/core-patterns]] doing the rest of the work one step later.

The smallest doll clicks shut under Maya's thumb, solid as a full stop. "There," she says. "Now peel. One layer, your piece of the job, and hand the inside to a smaller you who you are going to trust with your life and your arithmetic.

```js
// sum 1 + 2 + ... + n, one doll layer at a time - O(n) time, O(n) call stack space
function sumTo(n) {
  if (n == 0) {
    return 0; // smallest doll: solid, nothing inside, answer known
  }
  return n + sumTo(n - 1); // my piece is n, the smaller doll handles the inside
}
```

Trace `sumTo(3)` on the counter. The `3` doll peels off its own piece, `3`, and hands `sumTo(2)` inside. The `2` doll does the same, hands `sumTo(1)`. The `1` doll hands `sumTo(0)`. The solid `0` doll answers `0` on the spot. Then the answers travel back out: `1 + 0` is `1`, `2 + 1` is `3`, `3 + 3` is `6`. Notice the smaller dolls were trusted completely. Nobody opened every doll from scratch to check whether `sumTo(1)` really works. It works because the one layer it peels is honest, and the doll inside it is smaller.

Now the two ways shelves die, because both are just the two questions answered badly:

- No smallest doll, or a base case the shrinking never reaches. Call `sumTo(n - 1)` forever with no `n == 0` exit, and the computer keeps opening dolls until the pile of waiting dolls runs out of shelf. That crash, stack overflow, gets its own note next, [[recursion/call-stack-visualization]]. A base case that exists but is never reached, like checking `n == 0` while growing upwards with `n + 1`, crashes the same way.
- The problem never shrinks. Calling yourself with the same `n`, or a bigger one, opens a doll identical to the one in your hands. One identical doll is a bug, infinitely many identical dolls is a crash with extra steps.

A quick self-check before you ever run recursive code, worth saying out loud like Maya checks the shelf: point at the smallest input and say its answer without calling anything, then point at any bigger input and say the one layer you peel before calling. If both sentences come out easily, the dolls will stop. If either one squeaks, fix that sentence first, because the code is only those two sentences wearing brackets.

Whenever a problem can be described as one small piece plus the same problem, smaller, show Maya the smallest doll and the layer you peel. Everything else in this chapter is those two moves, dressed for different shelves.

Post-credit scene: the solid doll goes back into the tin with a tiny wooden click, and Maya slides the whole row of opened dolls toward the sink, where a certain pile is waiting to be recognised. "Now," she says, "let us watch where all these waiting dolls stand while the smallest one works."
