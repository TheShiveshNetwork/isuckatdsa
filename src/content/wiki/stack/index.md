---
title: "Stack"
description: "A pile of plates - last one on is the first one off."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["stack"]
isPinned: true
growthStage: "sprouting"
chapter: "5"
---

### Overview

Cold open, 8:47 p.m. Rain against the cafe windows. Across the street, under a flickering sign, a man in a grey coat is reading the same newspaper page for the fourth time, and Maya slides into the chair opposite you with two coffees and the calm of a woman who has already spotted him. "Cover job," she says. "Dinner service. You wash, I watch. If anything in this kitchen ever needs to come off in the exact reverse order it went on, it is handled from the top of the pile, and nobody improvises." Then she nods at the sink, where last night's dinner plates are stacked to the ceiling, and the mission briefing begins.

The party is over, [[hashing]] worked, and Maya has the last laugh: she now runs a tiny cafe, and tonight you are helping her close it. Forget lockers and numbered doors for a while. In the kitchen sink there is a pile of plates, and that pile is this entire chapter.

A stack is a pile where you can only touch the top plate. You put a plate on top, that is `push`. You take the top plate off, that is `pop`. You can look at the top plate without taking it, that is `peek`. And that is everything you are allowed to do. You cannot reach the third plate down without first moving the top two plates aside. You cannot sneak a plate into the middle. Top in, top out. That is why people say LIFO: last in, first out. The last plate you put on is the first one that comes off.

That one strict rule sounds useless until you notice how much of life works exactly like that. The last ticket clipped on the kitchen spindle is the first one cleared. The last door you walked through is the first one you walk back out of. Every problem in this chapter is secretly a pile of plates wearing a costume.

In code the pile is usually just the end of an array, where adding and removing at the back is fast, or the head of a linked list, which you met in [[linkedlists]]. Either way, the pile is only ever touched at the top. Keep that picture and the operations come free:

- `push(x)` - put a plate on top, O(1)
- `pop()` - take the top plate off and use it, O(1)
- `peek()` - look at the top plate, leave it where it is, O(1)
- `isEmpty()` - is there any plate left at all, O(1)

Here is tonight's closing routine, in order:

- [[stack/valid-parentheses]] - clearing the ticket spindle, where every ticket must come off in the exact reverse order it went on
- [[stack/monotonic-stack]] - keeping the waiting pile in decreasing order, so the next bigger thing answers everyone it passes
- [[stack/daily-temperatures]] - the guest book diary, how many days until a warmer day shows up for each waiting day
- [[stack/largest-rectangle-in-histogram]] - the skyline across the street, and the biggest rectangular board that fits against it
- [[stack/min-stack]] - every plate carries a sticky note with the lightest plate so far, so the minimum is always known at a glance

One warning before we start washing. A pile is not a line. In a line, the first person to arrive is the first to leave, and you will meet that line in the [[queue]] chapter. A pile does the opposite. If a problem needs the oldest thing handled first, do not bring plates. Bring a line.

Everything tonight is just pushing, popping, and asking the top plate a question. Let us start with the dishes.

Post-credit scene: the grey-coated man never came in, and never ordered, because he was never Maya's target. "He was yours," she says, dealing you a plate towel like a card sharp. "First-night nerves test. You passed." The pile by the sink is the first tool she trusts you with. The ticket spindle by the stove is the second.
