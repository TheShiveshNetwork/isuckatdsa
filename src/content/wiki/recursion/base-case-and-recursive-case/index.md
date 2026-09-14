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

Let us keep the lazy boss from [[recursion]] and [[foundations/core-patterns]] but give him a real office this time.

You are the boss on the top floor. Your job is to count how many files are stacked on your desk plus all the desks below you. You could walk down 100 floors yourself, but you are lazy and also very clever. So you invent a rule that every person on every floor will follow.

Rule 1 is for the boring case. Rule 2 is for the normal case. That is literally all of recursion.

## The Base Case - The Smallest Doll That Does Not Open

Imagine you go down and down and finally you reach the ground floor. There are zero floors below. The intern there has no one to delegate to. If he also tries to call another intern, he will call forever and your company goes bankrupt. So for him we need a different instruction.

We tell him: if there is nothing below you, answer 0 and go home. Do not call anyone.

That is the base case. It is the question you can answer without any help. It is the tiniest Russian doll that is solid wood. It is the kid who keeps asking "why" and finally dad says "because I said so" and the chain stops.

No base case means infinite calls. Your tower of interns grows until the computer says "stack overflow" which is just a polite way of saying "your tower fell over and crushed the building."

Every base case is usually one of these:

- empty input, like empty array or empty string
- the smallest possible number, like 0 or 1
- reached the end, like i == length or node == null
- found what you were looking for, so no need to go deeper

## The Recursive Case - One Tiny Step Plus Trust

Now the normal floors. You are on floor 5. You have one file on your desk. You do not count everything yourself. You count your one file, then you shout down the stairwell "hey, how many files are on floor 4 and below?" You trust that the guy on floor 4 will do the same. He will count his one and ask floor 3.

That is the recursive case. It has two parts inside one line: do a little work yourself, and call a smaller version of the same problem.

The key word is smaller. If you ask the intern to count the same size or bigger, you are not getting closer to the ground floor. You are just yelling in a circle. The problem must get smaller every call. One less element, one level deeper in the tree, n minus 1. Otherwise you never hit the base case.

Let us look at the classic doll, factorial. 5! is 5 times 4 times 3 times 2 times 1.

```
function factorial(n) {
  // base case - the tiny solid doll
  if (n == 0 or n == 1) {
    return 1  // you can answer this without any intern
  }

  // recursive case - one step plus trust
  myPiece = n
  rest = factorial(n - 1) // hey clone, what is factorial of one smaller?
  return myPiece * rest
}
```

Read it out loud: "factorial of n is n times factorial of n minus 1, except factorial of 1 is just 1." That is the whole function in plain English. If you can say it in English, you can write it in code.

One more, sum of array from index i, like the boss sum in [[foundations/core-patterns]]:

```
function sum(arr, i) {
  // base case - no more dolls to open
  if (i == arr.length) {
    return 0 // empty slice has sum zero
  }

  // recursive case - handle one, delegate rest
  return arr[i] + sum(arr, i + 1)
}
```

## How to Find Them Without Guessing

Next time you see a problem and you suspect it is recursive, ask two questions in this order:

1. What is the smallest version where I already know the answer without thinking? That is your base case. Write it first. Always.

2. If I had a clone who could magically solve a slightly smaller version, what one tiny thing would I need to do to finish the answer? That is your recursive case.

If you write the recursive case without a base case, your code is a doll that never stops opening. If you write a base case that does not get reached because your recursive call does not shrink, same result.

A small funny check: run your function with the smallest input in your head. factorial(1) should hit the base case and return 1 without making any call. sum([], 0) should hit base case immediately. If it does not, your base case is wrong.

And that is it. Two cases, one tower of clones.

- Base case returns an answer directly. No calls.
- Recursive case does a little work and calls someone smaller.

In [[recursion/call-stack-visualization]] you will actually watch this tower build up and then collapse one floor at a time.

