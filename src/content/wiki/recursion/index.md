---
title: "Recursion"
description: "Russian dolls - each one contains a smaller version of itself."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["recursion"]
isPinned: true
growthStage: "sprouting"
chapter: "7"
---

### Overview

Cold open, 9:12 p.m. Maya comes back from the storeroom carrying something she has not touched in months: a set of matryoshka dolls in a biscuit tin, her grandmother's, still smelling faintly of cedar and secrets. She sets the biggest doll on the cafe counter between the two of you like evidence. "Inside every doll," she says, "is the same doll, smaller. Inside that one, the same again." She twists the biggest one open. Inside, painted in miniature, is the same face. "This," says Maya, "is either a family heirloom or the only training manual you will ever need. Open it."

A regular at Maya's cafe, one of those programmer types who should really order and sit down, has scribbled a joke on the chalkboard: "To understand recursion, you must first understand recursion." Maya refuses to wipe it off. "Leave it," she says. "It is the truest thing on the board. And it is also a lie we are about to fix." Because hiding inside that joke is the whole chapter.

On the shelf behind the counter sits Maya's grandmother's set of Russian dolls, matryoshka. Open the biggest doll, and inside sits a smaller doll, painted the same, ready to be opened the same way. Open that one, and there is a smaller one still. Recursion is that shelf in code: a function that solves a problem by calling itself on a smaller version of the same problem, again and again, until the version is so small the answer is obvious.

You have already met the worker inside these dolls. In [[foundations/core-patterns]] there was the Lazy Boss, who hates doing work, and his intern, who is literally the boss one step later, handling one tiny piece and shouting the rest down the line. A recursive function is the Lazy Boss with a rulebook: do one small piece yourself, hand the rest to a smaller you, and trust the smaller you to hand it back done. That trusting part has a name programmers use behind every doll discussion: the recursive leap of faith. You do not trace every smaller doll by hand. You assume the smaller doll works, because you wrote it to work on anything smaller, and you only have to prove it works on the smallest one of all.

So every recursion you will ever write asks exactly two questions, and if you can answer both out loud, the code almost writes itself:

- When do I stop opening dolls? There must be a smallest doll with nothing inside, answered directly. Miss this and the dolls never end.
- How does each doll get smaller? Every call must move the problem closer to that smallest doll. Same size again means the same doll opening itself forever.

Here is tonight's shelf tour, in order:

- [[recursion/base-case-and-recursive-case]] - the two questions above, made into a recipe you can recite: smallest doll, one layer peeled, trust the smaller you
- [[recursion/call-stack-visualization]] - every open doll waits its turn on a pile, and that pile is last night's sink pile from [[stack]], hidden inside the computer
- [[recursion/divide-and-conquer-mindset]] - some dolls do not contain one smaller doll, they split into two half-size dolls, and the shape changes from a chain to a tree
- [[recursion/recursion-classics]] - the greatest hits on one shelf: factorial, Fibonacci, subsets, and permutations, all the same dolls branching differently

One promise and one warning before Maya lifts the first doll. The promise: by the end of this chapter, recursion will stop looking like magic and start looking like a recipe with three steps. The warning: dolls that never stop opening crash the shelf. In code that crash is called a stack overflow, and [[recursion/call-stack-visualization]] shows you the exact pile that falls over.

Remember the chalkboard joke the right way round. To understand recursion, you do not need to understand all of it at once. You need to understand one doll, and trust the smaller ones. Biggest doll first. Go on, open it.

Post-credit scene: inside the smallest doll, taped to its wooden belly, is a note in Maya's grandmother's handwriting that Maya pretends not to have planted there herself. *Stop when the doll is solid. Shrink every time you ask.* Maya reads it upside down and shrugs, a fraction too innocently. "Family tradition," she says.
