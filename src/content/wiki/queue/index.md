---
title: "Queue & Deque"
description: "A ticket counter line - first come, first served."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["queue"]
isPinned: true
growthStage: "sprouting"
chapter: "6"
---

### Overview

Cold open, 7:58 a.m. The cafe shutter rattles up on a film premiere morning, because the cinema across the street opens its doors at eight and Maya, who has never missed a premiere in her life, has positioned the cafe queue exactly where the ticket line bends past her window. "Contact arrives in the line," she tells you, straightening cups with unnecessary violence. "First face in is the one we serve first. Nobody cuts. Nobody jumps. And the newest arrival at the back waits her turn like everyone else." The line shuffles forward one person. The opposite of last night is about to open for business.

Last night you washed plates in [[stack]], where the last plate on the pile was the first one off. This morning the cafe opens, and there is a line at the door. That line is this whole chapter, and it runs on the opposite rule: the first person to arrive is the first person served. First in, first out. FIFO, the mirror image of the pile.

A queue is a line with exactly two working ends. New people join at the back. The person at the front is served next and leaves. Nobody cuts in the middle, nobody serves the newest arrival first, however loudly they wave. That strict fairness is the entire data structure:

- `enqueue(x)` - join the back of the line, O(1)
- `dequeue()` - serve and remove the front person, O(1)
- `peek()` - look at the front person without serving them, O(1)
- `isEmpty()` - is anybody in line at all, O(1)

Say the two ends out loud every time you use this chapter, because swapping them is the classic queue bug. Enqueue goes to the back. Dequeue comes off the front. If your code adds and removes at the same end, you have built a pile again, and Maya in [[stack]] already owns one of those.

One implementation warning before the rush. Removing the front person from a plain array means everyone behind shuffles one place forward, the same O(n) shuffle from [[arrays]], and doing that for every customer turns a fast line into a slow one. Real queues avoid the shuffle: a head pointer that only moves forward through an array, a linked list in [[linkedlists]] holding both head and tail pointers, or a built-in deque from your language toolbox, which [[foundations/python-stl]] already told you to prefer over a plain list used as a queue. The line is the idea; how you store it just must not make the front expensive.

And a queue has an upgraded cousin waiting in this chapter. A deque, pronounced "deck", is a line with a working gate at both ends. Join at the back, leave from the front, but also join at the front or leave from the back when a problem asks for it. That extra gate sounds small. By the last two notes of the day it is the difference between knowing the biggest value in a moving window and rescanning the whole window for it.

Here is today's order of service:

- [[queue/queue-via-two-stacks]] - faking a fair line using two piles of plates, by pouring one pile into the other at exactly the right moment
- [[queue/monotonic-deque]] - a line of candidates kept in decreasing order, where a strong new arrival kicks every weaker person out of contention
- [[queue/sliding-window-maximum]] - the camera frame from [[arrays/sliding-window]] returns, and the candidates line tracks the biggest value inside it as it slides

Last night belonged to the pile, where the newest thing shouted first. Today belongs to the line, where patience is the whole design. Doors open. First customer, step up.

Post-credit scene: the premiere crowd thins at last, leaving the contact's empty coffee cup and a folded note under the saucer. Maya reads it once, twice, and allows herself one small smile. "Two piles in the kitchen could fake this whole line," she says, to nobody in particular, which is how you know it is an order.
