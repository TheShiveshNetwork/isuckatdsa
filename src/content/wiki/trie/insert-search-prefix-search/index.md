---
title: "Insert, Search, Prefix Search"
description: "Walking character by character down the dictionary tree."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["trie"]
isPinned: false
growthStage: "blooming"
chapter: "15.1"
---

### Overview

Cold open, binder page `A`, thumb sliding down the shared road. Maya runs her finger from the gate through `a`, `p`, `p` and stops, flag planted, then continues through the same road onward to `l`, `e` and the second flag. "One road," she says, "two residents. The road to `app` is travelled by `apple` every single time, and the book refuses to pave it twice." Nisha, pencil ready, the handler in her auditing a filing system she secretly respects: "Walk it both ways, trainee, before you touch anything. Insert builds. Search verifies. Prefix interrogates the neighbourhood."

All three operations walk the same letter road from [[trie]], and the code is one walk written three ways, which is why this note can afford to show all three without apology. Insert walks and creates missing road segments with a setdefault reflex, arriving at the final node and planting the end-of-word flag. Search walks existing roads only, dies politely the moment a letter has no exit, and at the end of the word insists on the flag, because arriving at a node is not the same as a word ending there: `ap` reaches a real node in a book containing only `apple`, and answering "found" for `ap` would be the binder lying about a resident who merely lives further down the road. Prefix search walks exactly like search but stops caring at the last requested letter: reaching the node is the whole answer, flag irrelevant, because the question was about the neighbourhood, not a resident. Same walk, different finish line, and stating which finish line a problem wants is half of every trie question ever set.

```js
// one road, three walks: build it, verify a resident, interrogate a neighbourhood
function makeTrie() {
  root = { children: {}, endOfWord: false } // the gate, holding no letter itself
  function insert(word) {
    node = root
    for ch in word:
      if node.children has no ch:
        node.children[ch] = fresh node // pave this road segment only if it is missing
      node = node.children[ch]
    node.endOfWord = true // flag planted: a word ends exactly here
  }
  function search(word) {
    node = root
    for ch in word:
      if node.children has no ch:
        return false // road runs out before the word does
      node = node.children[ch]
    return node.endOfWord // arrived is not enough, a resident must end here
  }
  function startsWith(prefix) {
    node = root
    for ch in prefix:
      if node.children has no ch:
        return false // neighbourhood does not exist
      node = node.children[ch]
    return true // reached the last letter, flag or no flag
  }
  return { insert: insert, search: search, startsWith: startsWith }
}
```

File `apple`, `app`, and `ape` in the binder and interrogate it. Search `app` reaches the flagged node three steps in, resident confirmed, even though the road continues onward to `apple`. Search `ap` reaches a live node with no flag and correctly reports no such word, the neighbourhood-without-resident case the flag exists to catch. Search `apples` walks off the end of the `apple` road at the final `s` and fails. Prefix search for `ap` succeeds at step two, flag unseen and unneeded, because `ape`, `app`, and `apple` all live beyond that neighbourhood. Three questions, three finish lines, one road system, and the binder never once stored the shared `app` prefix twice.

Cost is the quiet triumph of the structure: every operation walks the characters of its word and nothing else, O(length) time, independent of how many ten thousand contacts the binder already holds, with memory paid only for genuinely new road segments. That independence is why tries run phone keyboards, dictionaries, and autocomplete indexes in [[trie/autocomplete]], settings where a linear scan of every word would drown in its own binder. Maya closes the `A` page on exactly that thought. "Roads built," she says. "Tomorrow we take the binder onto the tile floor from the word-search exam, except this time the word on your chest is not one word. It is a whole dictionary, and the floor is listening for all of it at once."
