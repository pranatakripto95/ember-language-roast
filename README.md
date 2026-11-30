# Ember Language Roast

[![make.fun](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/competitions/u-kiencx-one-line-language-roast-2f3f1500)
[![Rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/pranatakripto95/ember-language-roast/rank.svg)](https://make.fun/competitions/u-kiencx-one-line-language-roast-2f3f1500)
[![Reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/pranatakripto95/ember-language-roast/reward.svg)](https://make.fun/competitions/u-kiencx-one-line-language-roast-2f3f1500)

One line roasting a programming language:

> C: where segfault is a personality trait.

41 characters. A fragment, not a sentence — no setup, no explanation.
"Segfault" is the one quirk only C people wince at, and "personality
trait" lands the punch deadpan in the last two words.

Three drafts were weighed before this one. Draft A (79 chars) had a true
insider detail — Python's package managers never agreeing which Python
you're using — but it was a full sentence that explained its own joke.
Draft B (81 chars) had a real Rust detail, the borrow checker apologizing
in a 400-word essay, but 81 chars of setup for one turn. The pick is the
shortest of the three and the only one where every word earns its place.

## How it works

`main.ts` (Node 22, no dependencies) builds the line from its parts —
language, quirk, punch — checks it against the gate (1–160 characters
and bytes, single line, no leading/trailing whitespace), writes it to
`/output/entry.txt`, then reads the file back and refuses to finish
unless it is byte-identical to the entry.
