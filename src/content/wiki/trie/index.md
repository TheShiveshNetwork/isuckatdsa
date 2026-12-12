---
title: "Trie"
description: "A living dictionary built out of shared prefixes."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["trie"]
isPinned: true
growthStage: "blooming"
chapter: "15"
---

### Overview

Cold open, Maya's little black book, formerly a property of the agency and now, officially, a cafe contacts binder with three urgent coffee orders underlined in the margins. She opens it to the `A` page and Nisha leans in with her handler's squint. "Ten thousand contacts and every name filed by hand," Maya says. "You will notice something. Every `app...` shares the road to `app` before it forks. The book is not alphabetical lists. It is a tree of shared beginnings." She runs one finger down the spine of the page. "A living dictionary, agent. One road per letter."

That road system is a trie, pronounced "try", a tree built out of prefixes. Each node holds a bundle of labelled exits, one per possible next letter, and a flag marking whether a word ends exactly here. The root holds no letter at all, it is simply the city gate every word enters through. Inserting `apple` walks gate, `a`, `p`, `p`, `l`, `e`, creating any road segments that do not exist yet, and plants the end-of-word flag on the final node. Inserting `app` afterwards reuses the entire shared road and only plants its flag three steps in, which is the economic miracle of the structure: common beginnings are stored once, however many words share them, and the memory of the whole book grows with total distinct prefixes, not with total word length added up naively. Searching walks the road letter by letter and succeeds only if the final node carries the flag, which is how the trie knows `app` is a word while `ap` is merely a road toward words. Prefix search walks the same road and stops, success, the moment the last requested letter is reached, flag or no flag, because "words beginning with this" is a question about the road, not about a destination on it.

Here is the binder tour, agenda already argued over by Maya and Nisha in the margins:

- [[trie/insert-search-prefix-search]] - insert, search, and prefix search, the three walks every contact lookup in this book is built from
- [[trie/word-search-ii]] - the letter-tile cane field from [[backtracking/word-search]], now hunting many words at once, pruned by trie prefixes at every step
- [[trie/autocomplete]] - your phone finishing sentences, a trie walk down a prefix road followed by a harvest of every word in the subtree beyond it

One discipline governs the whole binder, and Nisha states it before Maya can dramatise it: the end-of-word flag is not optional garnish. A road ending at `ap` with no flag is a neighbourhood, not a resident. Two of the three operations in this chapter exist to honour that distinction, and the third, prefix search, exists precisely because sometimes the neighbourhood is the whole question. Roads, flags, and one shared dictionary. Open at `A`.
