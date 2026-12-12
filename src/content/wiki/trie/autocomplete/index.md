---
title: "Autocomplete"
description: "Why your phone finishes your sentences - a trie in the real world."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["trie"]
isPinned: false
growthStage: "blooming"
chapter: "15.3"
---

### Overview

Cold open, Maya's phone lights up mid-stakeout with a miracle she refuses to find impressive. She types three letters, `hel`, and the keyboard promptly offers `hello`, `helmet`, and `helpline` before her thumb has finished its journey, all while a grey-coated man is pretending to read a menu across the street. "Your phone is not psychic," she says, without looking up. "It is a binder. A trie wearing a glass costume, and you typed three letters down a road it had paved a thousand times before." Nisha, over her shoulder: "And it harvests the neighbourhood in milliseconds. Show the trainee the harvest, Maya, before he starts believing in magic again."

The harvest is two walks from [[trie/insert-search-prefix-search]], and naming them separately is the whole note. Walk one is the prefix walk: descend the trie letter by letter following the typed prefix, exactly the `startsWith` walk, ending at the node where the prefix runs out. If any letter has no road, the neighbourhood does not exist and the phone offers nothing, no harvest attempted. Walk two is the subtree harvest: a depth-first walk of everything below the node where walk one stopped, collecting every end-of-word flag it meets, rebuilding each word from the path taken. Every collected word necessarily starts with the typed prefix, because every harvested path begins at the prefix node, and every dictionary word with that prefix is collected, because the harvest visits the whole subtree without discarding a branch. Walk one costs the prefix length. Walk two costs the size of the neighbourhood, which is the honest price of listing it, and in real keyboards that neighbourhood is pre-pruned by ranking, the subject of the next paragraph.

```js
// every stored word beginning with prefix: walk down, then harvest the subtree
function autocomplete(root, prefix) {
  node = root
  for ch in prefix:
    if node.children has no ch:
      return [] // no such neighbourhood in the binder, offer nothing
    node = node.children[ch]
  out = []
  function harvest here(currentWord) {
    if here.endOfWord:
      out.push(currentWord) // a resident at this node, harvest the whole path
    for letter, child in here.children:
      harvest(child, currentWord + letter) // every road below, no pruning
  }
  harvest(node, prefix)
  return out
}
```

Type `hel` into a binder holding `hello`, `helmet`, `helpline`, and `help`, and walk one stops at the `hel` node. The harvest descends: `p` offers `help` with its flag, then onward roads to `hello` and `helpline` flagged at their ends, `m` offers `helmet`, and the suggestion strip reads back all four, each guaranteed to begin with `hel` by construction of the walk, not by filtering after the fact. Contrast the lazy alternative, scanning a flat word list and testing `startsWith` on every resident, which pays the whole binder's rent for a three-letter question. The trie pays for the road typed plus the neighbourhood harvested, and in a dictionary of millions, that difference is the difference between instant suggestions and a phone heating up in your hand like a captured suspect.

Real autocomplete adds one layer the bare harvest omits, and Nisha names it because ranking is a handler's instinct: order. A phone rarely shows every word under a prefix, it shows the best few, most used, most recent, contextual, which in trie terms means each end-of-word node storing a frequency, and the harvest ranking its finds by that stored weight, or the structure pre-sorting subtree suggestions at build time. The core walk does not change. Descend by prefix, harvest flags below, rank by whatever the binder recorded at those flags. Even the ranking is a trie-native idea, because the flags were always the residents' addresses, and addresses are exactly where you hang a score.

Maya closes the phone with her thumb and the suggestions vanish like they were never magic. "Roads, flags, harvest," she recites. "Your phone has been running this chapter in your pocket since before breakfast, agent, and it never once scanned the whole binder." Nisha, already rolling the city map back out from under the counter, adds the footnote that becomes tomorrow's syllabus: "Roads are about to grow neighbours in every direction, trainee. Words were a tree. The city is a graph, and every block is about to know several blocks by name."
