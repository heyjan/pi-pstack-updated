---
name: principle-attack-the-premise
description: "Apply when two or more fixes that share one premise have failed the same gate. Write the premise down and test it directly before you write another fix that assumes it."
disable-model-invocation: true
---

# Attack the Premise

When two or more fixes that share one premise have failed the same gate, suspect the premise, not the fixes.

- Write down the one premise every failed fix assumed.
- Find an observation that would turn out differently if the premise were false. Make that observation before you try another fix. Look at how the failures are distributed, not only at how large they are.
- If the evidence contradicts the premise, look for a pattern it did not predict. If the failures always fall on the same part, change what puts them there instead of adding a workaround.

Do not start the next fix before you write down and test the premise.
