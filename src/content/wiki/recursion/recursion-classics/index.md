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

Cold open, 11:58 p.m. The tin is open, the dolls are ranked by size along the counter like a firing squad of grandmothers, and Maya is dealing them into piles the way a croupier deals cards at the end of a long night. "Four shapes left to learn," she says, dealing doll after doll into the lamplight. "A chain. A pile that wakes in reverse. Twins. And branches that multiply faster than Kabir's meetings." She deals the first doll toward you. "Greatest hits. Try not to be repeated by the Fibonacci one. Everyone is, the first time."

Closing time again at Maya's cafe, and the doll shelf from [[recursion]] becomes a cabinet of greatest hits. Every classic below is the same dolls from the last three notes, branching in a different shape. Learn to name the shape and the code is a formality: a chain peels one smaller doll at a time, a splitting doll opens two disjoint halves, a choice doll opens one branch per decision you could make. Factorial is the chain you already climbed in [[recursion/call-stack-visualization]], `4` asking `3` asking `2` asking `1`, so it gets one line here. The other three earn their shelf space the hard way, each by breaking a different naive hope.

Fibonacci first, the cautionary tale. The answer for `n` is the answers for `n - 1` and `n - 2` added, with `0` and `1` as smallest dolls. It looks like divide and conquer from [[recursion/divide-and-conquer-mindset]], two half dolls and one addition. It is not, because the halves overlap: `fib(3)` lives inside both `fib(4)` and `fib(5)`, and naive code reopens it, reopens its children, reopens their children. Computing the tiny `fib(5)`, whose answer is just `5`, takes `15` calls. `fib(6)` takes `25`. The calls roughly multiply as `n` grows by one each step, because almost every doll gets opened again and again instead of read once. Maya's fix, saved for [[dp]], is a notebook: write each doll's answer on its belly the first time, and read the notebook instead of reopening. Same recursion, lifted from explosion to a straight line.

The dealt dolls fan out across the counter: a chain, a pair of twins, a box of branchings. Maya spins the Fibonacci doll between her fingers like a coin she has already decided is rigged.

```js
// fib(5) == 5, computed the expensive way - correct answers, wasteful shelf
function fib(n) {
  if (n <= 1) {
    return n; // smallest dolls: fib(0) is 0, fib(1) is 1
  }
  return fib(n - 1) + fib(n - 2); // two smaller dolls, and their children overlap
}
```

Then the choice dolls, where recursion stops answering one question and starts exploring many. Subsets: Maya is packing today's tasting box from ingredients `[1, 2, 3]`, and for each ingredient there is exactly one decision, in the box or left on the shelf. Walk the ingredients with a position marker as your place in line. At each ingredient, branch twice: exclude it and move on, or include it and move on. When the marker runs past the last ingredient, the smallest doll of this shelf, copy the current box into the answer shelf. Three ingredients, two choices each, `8` boxes, and the whole list of boxes is the answer, order aside.

```js
// every subset: at each item, branch exclude-or-include, copy at the leaf
function subsets(nums) {
  ans = []
  function helper(i, current) {
    if (i == nums.length) {
      ans.push(copy of current) // no ingredients left, this box is complete
      return
    }
    helper(i + 1, current) // branch one: leave nums[i] on the shelf
    current.push(nums[i])
    helper(i + 1, current) // branch two: pack nums[i] in the box
    current.pop() // undo my choice before returning, shelf restored for the caller
  }
  helper(0, [])
  return ans
}
```

Permutations turn the same branching sideways. Now Maya arranges three cups in a row on the counter and wants every order they can stand in. At each position, choose which remaining cup goes next, recurse to fill the rest of the row, then undo the choice so the next branch starts clean. The leaf is a full row, copy it down. Swapping the chosen cup into place and swapping it back is the undo here, and it produces all `6` orders of `[1, 2, 3]`: `123, 132, 213, 231, 321, 312`.

```js
// every ordering: choose the next cup, fill the rest, undo the choice
function permutations(nums) {
  ans = []
  function helper(start) {
    if (start == nums.length) {
      ans.push(copy of nums) // row full, record this arrangement
      return
    }
    for i in start .. nums.length - 1:
      swap nums[start] and nums[i] // cup i takes this position
      helper(start + 1) // fill the rest of the row
      swap nums[start] and nums[i] // undo, cup returns before the next try
  }
  helper(0)
  return ans
}
```

That undo step is the hinge this chapter hands to the next one. Subsets pop the included item back out before returning, permutations swap back, so whichever branch the caller explores, the shelf looks exactly as it did before the call. Recursion exploring choices always travels in pairs: go down a branch, come back and restore the shelf. In [[backtracking]] that dance gets its full name, choose, explore, un-choose, with a pencil and an eraser for exactly this undo.

## Closing Time

Maya shuts the doll shelf and glances at the chalkboard joke from [[recursion]]. "To understand recursion, you must first understand recursion." Underneath it, in smaller chalk, she adds the chapter in one line: "Start with the smallest doll. Trust the smaller you."

That is the whole night. Chains peel one layer and trust the doll inside. Piles of waiting frames open in one order and close in reverse. Splitting dolls halve the problem and glue halves back together. Choice dolls branch at every decision and undo on the way out. Four shapes, one shelf, and every recursive problem you meet later, from walking a family tree in [[trees]] to exploring a maze in [[backtracking]], is one of those shapes wearing a new costume.

Maya wipes her hands, looks at the tiny solid doll in the centre of the set, the one with nothing inside, and grins. "People fear this chapter because the joke on the board sounds deep. It is not deep. It is nested. There is a difference, and now you have opened enough dolls to know it."

Post-credit scene: Maya wipes the chalkboard recursion joke at last, writes "Nested, not deep" beneath it, and locks the cafe on the dolls. "Tomorrow the maze gets an eraser," she says, and somewhere in the dark storeroom a paper labyrinth is already being unrolled for the final exam.
