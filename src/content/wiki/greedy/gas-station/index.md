---
title: "Gas Station"
description: "Finding the one starting point that lets you complete a full loop."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["greedy"]
isPinned: false
growthStage: "blooming"
chapter: "17.4"
---

### Overview

Cold open, the delivery van, one tank, a circular route, and a blame problem. Maya's van must loop the city's petrol stations in order, station `i` gives `gas[i]` litres and the road to the next station costs `cost[i]`, tank starting empty at whichever station she chooses as home. One start completes the whole loop, or none does. "Find the start," she says, spinning the map under one finger. "And when the tank dies mid-loop, agent, do not mourn the station you died after. Blame the next one. That blame is the algorithm." Nisha, clipboard to her chest like a shield: "Blame assignment. My favourite genre."

The blame logic runs on one observation and one total. The total first: sum every station's net gain, `gas[i] - cost[i]`. If the grand total is negative, the whole loop burns more fuel than the city contains, no start exists and the answer is `-1` before any driving happens. If the total is non-negative, exactly one start works, the problem's promise, and the blame walk finds it in one pass. Drive from a candidate start with tank tracking each station's net. The moment the tank goes negative arriving after station `i`, every start from the old candidate through `i` is innocent for a structural reason: starting anywhere in that burned stretch means replaying the same deficit, the tank at `i` will be no higher than it was on this attempt, and it died. So blame forwards, restart the candidate at `i + 1`, reset the tank to zero, and keep driving. Stations before the new candidate are never reconsidered, because the deficit proved no start among them can survive the stretch that just killed the tank.

```js
// the one start that loops the whole circle, found by blaming forward on every stall
function gasStation(gas, cost) {
  total = 0 // whole loop net, negative means no start exists at all
  tank = 0 // fuel since the current candidate start
  start = 0 // candidate home station
  for i in 0 .. gas.length - 1:
    gain = gas[i] - cost[i] // net fuel change at this station
    total = total + gain
    tank = tank + gain
    if tank < 0:
      start = i + 1 // blame forward: no start at or before i survives this stretch
      tank = 0 // restart empty at the next station
  }
  if total < 0:
    return -1 // the city itself is short of fuel, no loop exists
  return start
}
```

Drive the example `gas = [1, 2, 3, 4, 5]`, `cost = [3, 4, 5, 1, 2]`. Total nets `+1`, the loop is feasible in aggregate. Start candidate `0`: tank goes `-2` after station `0`, blame station `1`, restart. Candidate `1`: tank `2 - 4 = -2` after station `1`, blame `2`, restart. Candidate `2`: `3 - 5 = -2`, blame `3`, restart. Candidate `3`: tank `3`, then `5`, then wraps to stations `0` and `1` with fuel to spare, loop completes, answer `3`. Four candidate inquests, one successful start, each failure excluding a whole stretch of starts at once instead of retrying the whole circle per station. The greedy safety is the frontier argument from [[greedy/when-local-best-global-best]] in fuel form: a negative tank is a certificate that every start inside the burned stretch inherits the same deficit, so discarding them loses nothing.

Nisha signs the route sheet with a flourish that suggests she has blamed stations professionally. "Negative total, no start. Negative tank, blame forward," she recites. "The van loops, the city holds still, and the chalk string on the counter is next. Letters, agent. Families that refuse to be separated."
