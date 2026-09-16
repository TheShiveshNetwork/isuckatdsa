---
title: "Generate Parentheses"
description: "Building every valid way to balance a set of brackets."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["backtracking"]
isPinned: false
growthStage: "sprouting"
chapter: "8.6"
---

### Overview

If [[backtracking/word-search]] was spelling with floor tiles, this one is making bracelets. You have `n` opening brackets `(` and `n` closing brackets `)`. You must string them into every possible bracelet that is balanced. Balanced means at any point you never close more than you have opened, and at the end total opens equals total closes.

For `n == 2` only two bracelets work: `(())` and `()()`. For `n == 3` there are five. For `n == 1` just `()`.

There is no board, no grid, no shelf. Just a string you build letter by letter. And yet it is still the exact same hotel and the exact same pencil and eraser from [[backtracking]].

## The two counters you carry

While you build, you only need to remember two numbers, like the two counters on a bouncer's clicker from [[hashing/frequency-map]]:

- `open` - how many `(` you have placed so far
- `close` - how many `)` you have placed so far

You start with both at `0` and an empty bag `path` like in [[backtracking/choose-explore-un-choose]].

At every position you have up to two hallways:

- Put `(` if `open < n` - you still have opening brackets left to use.
- Put `)` if `close < open` - you have something waiting to be closed. You cannot close if you have not opened. This is the whole rule. `)()` starts with close, so `close < open` fails at start and that branch is pruned.

No other checks needed. Those two ifs are your entire pruning logic, same early exit vibe from [[foundations/core-patterns]].

## The dance on a string

Same three steps, just the bag is a string:

1. Choose - `path.push('(')`
2. Explore - `dfs(open+1, close)`
3. Un-choose - `path.pop()`

And same for `)` branch.

```js
// generate parentheses - balanced bracelets
function generateParenthesis(n) {
  ans = []
  path = []

  function dfs(open, close) {
    if open == n and close == n:
      ans.push(path.join('')) // full balanced bracelet
      return

    // hallway 1: add '(' if we still have some
    if open < n:
      path.push('(')      // 1. choose
      dfs(open + 1, close) // 2. explore
      path.pop()          // 3. un-choose

    // hallway 2: add ')' only if it would not unbalance
    if close < open:
      path.push(')')
      dfs(open, close + 1)
      path.pop()
  }

  dfs(0, 0)
  return ans
}
```

Walk `n == 2` with the bouncer clicker:

- `""` open0 close0 -> can add `(`
- `"("` open1 close0 -> can add `(` or `)`
  - `"(("` open2 close0 -> can only add `)`
    - `"(())"` open2 close2 -> save
  - `"()"` open1 close1 -> can add `(`
    - `"()()"` open2 close2 -> save

Every dead end was pruned by those two ifs. Without `close < open` you would generate all `2^(2n)` strings and check each at end like brute force. With it you only walk balanced hallways. For `n == 3` you walk 5 leaves instead of 64.

## Why people call this backtracking when there is no explicit check

In [[backtracking/n-queens]] we had `isSafe` check, in [[backtracking/word-search]] we had letter mismatch check. Here the check is folded into the `if` itself. You do not try a choice and then realise it is invalid - you do not even try it. That is the cleanest pruning possible.

If you wanted to write it in choose-explore-unchoose style more visibly, you can loop over the two choices:

```js
for choice in ['(', ')']:
  if choice == '(' and open == n: continue
  if choice == ')' and close == open: continue
  path.push(choice)
  if choice == '(':
    dfs(open + 1, close)
  else:
    dfs(open, close + 1)
  path.pop()
```

Same dance, just loop form. Both pass.

## How to never forget the rule

Say it as a story every time you build: open as long as you have opens left, close only if there is an open waiting to be matched. That is the whole bouncer rule. Tattoo that line next to the choose-explore-un-choose tattoo from [[backtracking/choose-explore-un-choose]].

This page closes the hotel tour. You started at the entrance in [[backtracking]] with pencil and eraser, learned the dance, served tea and lined photos in [[backtracking/subsets-permutations-combinations]], shopped snacks in [[backtracking/combination-sum]], wrangled wardens in [[backtracking/n-queens]], chalked floor tiles in [[backtracking/word-search]], and strung bracelets here. Next time an interviewer says "generate all valid ..." you will already have the string bag and the two counters out before they finish the sentence.
