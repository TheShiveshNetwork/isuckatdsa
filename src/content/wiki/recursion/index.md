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

You already met recursion in [[foundations/core-patterns]] and you probably thought that lazy boss was kind of a genius. Remember him? Someone asks him to add up a whole array and he just looks at the first number, says "I will handle this one," and shouts "hey intern, you handle the rest!" That intern is literally him, just a clone who got a slightly smaller array. That clone does the exact same thing. Handles one, delegates the rest. This keeps going until the last clone gets an empty array and says "zero, boss." Then all the answers float back up the chain.

That is recursion in one image. You are not solving the whole problem. You are solving one tiny piece and trusting a smaller version of yourself to solve the rest.

The classic picture for this is the Russian doll. You see one big doll. You open it. Inside is a slightly smaller doll that looks exactly the same. You open that one, there is an even smaller one. You keep opening until you hit the tiniest doll that cannot be opened at all. That tiniest doll is the answer.

Every recursion problem is just that. A big doll that contains a smaller doll that contains an even smaller doll.

Why would anyone do this instead of just walking with a loop? Because some problems are shaped like dolls. A tree is a doll. Each branch is a smaller tree. A list from position i onwards is a doll, because it is just one element plus the same list starting at i+1. Even a number like factorial is a doll. 5! is just 5 times 4!, and 4! is just 4 times 3! . Once you see the doll shape, writing a loop feels like you are fighting the problem instead of flowing with it.

There are only three things you have to get right every single time, and the next pages are exactly those three plus a greatest hits album:

- [[recursion/base-case-and-recursive-case]] - every doll needs a smallest doll that does not open. That is your base case. And it needs a rule for how to open one doll to find the next. That is your recursive case. Get these two wrong and your dolls open forever.

- [[recursion/call-stack-visualization]] - what actually happens inside the computer. It is a tower of waiting bosses, each at a desk stacked on top of the other, waiting for the intern below to answer. You will literally watch the tower grow and then collapse.

- [[recursion/divide-and-conquer-mindset]] - when one smaller doll is not enough and you need to split the big doll into two or four smaller dolls, solve each, and glue the answers back together. This is how merge sort and friends work.

- [[recursion/recursion-classics]] - factorial, Fibonacci, generating all subsets and permutations. Same tower of bosses, four different jobs, and you will finally see why Fibonacci is beautiful but also kind of dumb if you do it naively.

If you remember one sentence for this whole chapter, remember this: recursion is you doing the smallest possible bit of work and trusting your clone to do the rest. That trust is the whole trick.
