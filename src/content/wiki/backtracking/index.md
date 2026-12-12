---
title: "Backtracking"
description: "Exploring a maze with a pencil and an eraser."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["backtracking"]
isPinned: true
growthStage: "sprouting"
chapter: "8"
---

### Overview

Cold open, the morning after the dolls. Maya has unrolled something enormous from a bakery delivery roll: a paper labyrinth the length of the back room, corridors inked wall to wall, and she is taping it up with the focus of a woman defusing something she personally assembled. "Final exam," she announces. "Escape room rules. One pencil, one eraser, one route to the prize in the middle. Dead ends are not failures. Dead ends are information, provided you erase them before lunch." She hands you the pencil with the ceremony of a fencing master offering a foil. "Draw boldly, agent. Erase without fear."

The doll shelf is closed, the chalkboard joke is still up, and Maya is bored. So she announces game night at the cafe: a giant paper maze pinned to the back wall, six challenge rooms inside it, and a prize for whoever reaches the centre. You get exactly two tools. A pencil, to draw your path on the maze. An eraser, to rub a wrong turn away. That maze is this entire chapter, and the pencil and eraser are not decoration. They are the algorithm.

Walk in, choose the left corridor, draw a pencil line so you remember you took it. Another junction, choose the middle, draw again. Then a dead end, a wall, no prize. Most people would cry here. You do not. You erase the last pencil line, step back one junction, and try the next corridor. Draw, walk, erase, try again. That erase-and-retry step is literally what backtracking means, and every note in this chapter is the same maze with a different rule for what counts as a dead end.

You have met the walker before. In [[recursion]] the Lazy Boss from [[foundations/core-patterns]] did one tiny piece and sent a smaller copy of himself deeper. Backtracking is that same boss, now exploring a maze instead of opening dolls: at every junction he does not send one smaller self, he tries hallway after hallway, each one a deeper call. Draw the whole walk as a picture and you get the decision tree: the root is "I have chosen nothing yet", every branch is one choice, every leaf is either the prize or a wall. It is the deep first walk you will meet again in [[graphs/bfs-vs-dfs]], except here you are building the tree as you walk it, not handed one.

What makes backtracking smarter than plain brute force is the eraser used early. Brute force would walk every corridor to its very end and only then check whether the path was any good. You check as you draw. The moment a corridor turns into a visible dead end, you stop, erase, and turn back. That early stop is called pruning, the same early exit from [[foundations/core-patterns]]: leave the party when you already know it cannot work. Two queens already glaring at each other? Dead end, erase the last queen, do not bother placing the remaining six. Sum already past the target? Dead end, erase, next number. Pruning does not change the worst case, a huge maze can still force exploring nearly everything, but it is the difference between wandering forever and finishing the game.

You will know you are in this maze when a problem says any of these:

- "Find all..." or "Generate all..." - collect every leaf that reaches the prize, like [[backtracking/subsets-permutations-combinations]] and [[backtracking/generate-parentheses]].
- "Does there exist a way..." or "Count the ways..." with choices and rules - find one prize path, or count them all, like [[backtracking/word-search]] and [[backtracking/n-queens]].
- Small `n`, often `n` at most `10` or `20` - the problem setter is telling you exponential exploring is acceptable here. If `n` were `100000`, they would expect [[dp]] or [[greedy]], not a maze walk.

While you walk, you carry exactly one bag: your pencil path, called `path` or `current` in code. Going deeper adds one pencil line to the bag. Backtracking removes that same line. One shared bag, one pencil, one eraser, for every room of the maze. Hold that picture and the next note is easy, because it names the three moves you repeat at every junction: choose, explore, un-choose.

Tonight's rooms, in order:

- [[backtracking/choose-explore-un-choose]] - the three-step dance at every junction, hat on, explore, hat off
- [[backtracking/subsets-permutations-combinations]] - the tasting box, the movie van, and the photo line: grouping versus ordering
- [[backtracking/combination-sum]] - the snack counter, exact change with reusable and one-time prices
- [[backtracking/n-queens]] - the chessboard corner, where neighbours glare along rows, columns, and diagonals
- [[backtracking/word-search]] - the letter-tile floor, chalking tiles you may need to reuse
- [[backtracking/generate-parentheses]] - the bracelet craft table, building every balanced string

Draw with the pencil. Erase without fear. The maze looks infinite from the entrance, but every dead end you erase is a hallway nobody has to walk twice.

Post-credit scene: your pencil line snakes through nine corridors, erases four dead ends, and stops one junction short of the prize room, where Maya is waiting with the next drill already unrolled. "Costume trunk," she says, cracking it open like a lid on the exam itself. "Disguises first. Then we talk about boxes and lines."
