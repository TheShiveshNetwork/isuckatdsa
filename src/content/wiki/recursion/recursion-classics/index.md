---
title: "Recursion Classics"
description: "Factorial, Fibonacci, subsets and permutations - recursion's greatest hits."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["recursion"]
isPinned: false
growthStage: "sprouting"
chapter: "7.4"
---

### Overview

If [[recursion/index]] gave you the doll shop and [[recursion/base-case-and-recursive-case]] gave you the two rules, this page is where you actually use them on the four problems that show up in every interview. Keep the lazy boss and the tower of desks from [[recursion/call-stack-visualization]] in your head. Same tower, four different jobs.

## 1. Factorial - The Straight Line

The simplest doll. 5! is just 5 times 4!. 4! is 4 times 3!. Straight line, one clone at a time.

You already saw it in [[recursion/base-case-and-recursive-case]], but let us watch the tower one more time so it sticks:

```
function factorial(n) {
  if (n == 0 or n == 1) {
    return 1 // base case - smallest doll is solid
  }
  return n * factorial(n - 1) // one piece plus trust
}

// factorial(4) tower:
// 4 * factorial(3)
//   3 * factorial(2)
//     2 * factorial(1) -> 1
//     returns 2
//   returns 6
// returns 24
```

Mental model: a queue token line where each person holds a number and waits for the person behind to answer, then multiplies. No branching, depth is n, time O(n), space O(n) for the waiting line.

When to recognize it: n defined using n minus 1. One recursive call only.

## 2. Fibonacci - The Branching Tree That Teaches You a Lesson

Fibonacci is where recursion gets sneaky. Definition: fib(0) is 0, fib(1) is 1, and for bigger n, fib(n) is fib(n-1) plus fib(n-2). Each boss now hires two interns instead of one. The tower from before becomes a tree.

```
function fib(n) {
  if (n == 0) {
    return 0 // base case one
  }
  if (n == 1) {
    return 1 // base case two
  }
  left = fib(n - 1)   // first clone
  right = fib(n - 2)  // second clone
  return left + right // combine
}

// fib(4) calls:
//       fib(4)
//      /      \
//  fib(3)   fib(2)
//  /    \    /    \
//fib2 fib1 fib1 fib0 ... and it keeps splitting
```

Draw that tree and you instantly see why the naive version is slow. fib(3) gets computed twice, fib(2) three times, even though the answer never changes. You are asking clones to redo work already done by their cousins. That is why time blows up to about O(2^n) even though it looks tiny.

The lesson sticks forever: recursion is beautiful when each subproblem is new. When subproblems repeat, you need a notebook. That notebook is exactly what [[dp]] does - it writes down fib(2) once and reuses it. So whenever you see this branching re-do, think "cache it."

And that is the story you tell in an interview: "yes I can write fib recursively in three lines, and yes it is slow because the tree overlaps, we fix it with memoization or a simple loop."

## 3. Subsets - The Choose or Skip Walk

This one is not math any more, it is decisions, and it is the bridge to [[backtracking]].

You have items [a, b, c]. For each item you have exactly two choices: take it or leave it. That is it.

Picture a fork in a road at every item. At a you go left for take a and right for skip a. At b you fork again. After three items you have hit a leaf, and the path you took spells one subset. The whole tree has 2^n leaves because each of n items doubles the paths.

```
function subsets(arr, i, current) {
  // base case - no more items to decide
  if (i == arr.length) {
    print(current) // one complete subset, leaf reached
    return
  }

  // choice 1 - take arr[i]
  current.push(arr[i])
  subsets(arr, i + 1, current)

  // backtrack to explore other branch, undo the take
  current.pop()

  // choice 2 - skip arr[i]
  subsets(arr, i + 1, current)
}
```

For [1, 2], the walk is:

```
start [] at i = 0
 take 1 -> [1] at i = 1
   take 2 -> [1,2] at i = 2 -> print [1,2]
   skip 2 -> [1] at i = 2 -> print [1]
 skip 1 -> [] at i = 1
   take 2 -> [2] at i = 2 -> print [2]
   skip 2 -> [] at i = 2 -> print []
```

That push, recurse, pop, recurse pattern is exactly the choose, explore, un-choose dance from [[backtracking/choose-explore-un-choose]]. Subsets is the cleanest example of it.

Time O(2^n) because there are that many subsets. Space O(n) for the waiting tower plus the current path. You cannot do faster, you have to print them all.

## 4. Permutations - The Who Goes First Game

Subsets was choose or skip. Permutations is "who has not been used yet, they can go next." For [1,2,3], you have 3 choices for first spot, then 2 for second, then 1 for last. Total 3! leaves.

Imagine you have a row of empty spots and a bag of balls. At each spot you reach into the bag, pick a ball that is still inside, put it down, and pass the smaller bag to your clone.

```
function permutations(arr, current, used) {
  // base case - all spots filled
  if (current.length == arr.length) {
    print(current)
    return
  }

  // try every ball still in the bag
  for i in 0 .. arr.length - 1 {
    if (used[i] == true) {
      continue // already placed somewhere earlier
    }
    // choose
    used[i] = true
    current.push(arr[i])

    // explore with smaller bag
    permutations(arr, current, used)

    // un-choose to try next ball
    current.pop()
    used[i] = false
  }
}
```

Notice the difference from subsets. Subsets moved i forward and never looked back. Permutations loops over all i every time and uses a `used` marker to know what is still in the bag. Same choose explore un-choose rhythm, different bag.

## How to Never Forget Which Is Which

Keep this tiny cheat picture:

- **Factorial** is a line of dolls, one inside one. One call, depth n.
- **Fibonacci** is a tree where branches overlap. Two calls, many repeated leaves. Fix with notebook from [[dp]].
- **Subsets** is a binary fork at each item, take or skip. 2^n leaves, passes index forward.
- **Permutations** is a bag where you pick who goes next from what is still unused. n! leaves, uses a used set and loops.

That is the whole greatest hits album. They all use the same two rules from [[recursion/base-case-and-recursive-case]] and the same tower logic from [[recursion/call-stack-visualization]]. Only the branching changes.

If you can tell the take or skip story for subsets without looking, you are ready for all of [[backtracking]] where the same walk just adds a rule like "stop early if this path breaks the condition."

