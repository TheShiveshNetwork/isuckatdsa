---
title: "Word Search II"
description: "Searching a grid for many words at once using a trie."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["trie"]
isPinned: false
growthStage: "blooming"
chapter: "15.2"
---

### Overview

Cold open, the tile floor from [[backtracking/word-search]] is back, chalk in hand, only now the word taped to your chest has multiplied into a whole dictionary page: `oath`, `pea`, `eat`, `rain`. Maya drops the binder from [[trie/insert-search-prefix-search]] onto the floor beside you like a second weapon. "Last exam you carried one word and trusted your feet," she says. "Hundreds of words tonight, agent, and a floor that will happily let you re-walk it hundreds of times if you let it. So the dictionary rides along as a trie, and every step you take must be a prefix of some word still alive. Die by prefix, live by prefix." Nisha adds the handler's rule: "One walk, all words, pruning is the budget."

The naive campaign, one full word-search walk per dictionary word from [[backtracking/word-search]], re-explores the same tile neighbourhoods for every word that shares a first letter, and pays the floor's full rent hundreds of times. The trie campaign walks the floor once, carrying a trie node as state instead of a word index. At each tile, look at its letterchild from the current trie node. No such child means no dictionary word has the path you have walked as a prefix, every extension of this walk is doomed, prune the entire branch on the spot. That single dictionary check replaces the word search's letter-by-letter hope with a guarantee: if the trie has no road for the letters you have stepped on, no word in the book can ever be spelled down this corridor. If the child exists, step in, chalk the tile, advance the trie node, and if that node carries the end-of-word flag, harvest the word built so far, then keep walking, because longer words may extend through this one, `eat` living on the road to `eats`. Restore the tile on the way back, the eraser rule from the word-search exam, unchanged.

```js
// many words, one walk: the trie node you carry is the pruning oracle
function findWords(board, words) {
  root = trie node built by inserting every word from [[trie/insert-search-prefix-search]]
  found = empty set // words harvested so far, unmarked words are simply never added
  rows = board.length
  cols = board[0].length
  function dfs(r, c, node, current) {
    ch = board[r][c]
    if node.children has no ch:
      return // no dictionary word has this prefix, prune the whole corridor
    node = node.children[ch]
    current = current + ch
    if node.endOfWord:
      found.add(current) // harvest, then keep walking for longer words through here
    temp = board[r][c]
    board[r][c] = '#' // chalk: spent on this walk, word-search rules
    for each street neighbour inside the board, not chalked:
      dfs(neighbourRow, neighbourCol, node, current)
    board[r][c] = temp // un-chalk before returning, floors must be restored
  }
  for every tile on the board:
    dfs(tileRow, tileCol, root, "")
  return found
}
```

Walk the floor for `oath`, `pea`, `eat`, `rain` on the board `oath / pea. / eat. / rain` with dot tiles as blockers in this telling. From the top-left `o`, the trie road `o-a-t-h` matches the top row exactly, harvest `oath` at the `h`. From the `p` tile the road `p-e-a` matches down the left column, harvest `pea`. The `eat` road runs from the second row's `e` across to `a` then up... the harvest depends on the floor, and the pruning depends on nothing but the trie: step onto a tile whose letter the current trie node does not offer, and that corridor dies instantly, chalk never even spent. Every word is found in the one shared campaign, every dead corridor is cut at its first impossible letter, and the total walk is bounded by the trie-shaped corridors that actually exist, not by the full product of floor times dictionary.

One refinement belongs in a handler's margin note, because Nisha will ask: when a word is harvested, its flag can be cleared or its node pruned once no words remain in its subtree, so later walks stop paying rent on a finished branch. The plain version above is correct without it, a found word can be harvested again from another starting tile and the set absorbs the duplicate. Pruning harvested subtrees is an optimisation on top of a correct walk, not a rescue for a wrong one. Cheapest correct first, clever second, in that order, like all good fieldcraft.

Maya gathers the chalk into one fist and holds it up like a captured flag. "One word was memory," she says. "A dictionary is a road system, and the floor respects roads. Tomorrow the binder goes in your pocket. Every word your phone finishes for you, agent, it finishes down roads like these."
