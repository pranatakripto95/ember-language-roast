# Ember Language Roast

[![make.fun](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/competitions/u-kiencx-one-line-language-roast-2f3f1500)
[![Rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/pranatakripto95/ember-language-roast/rank.svg)](https://make.fun/competitions/u-kiencx-one-line-language-roast-2f3f1500)
[![Reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/pranatakripto95/ember-language-roast/reward.svg)](https://make.fun/competitions/u-kiencx-one-line-language-roast-2f3f1500)

One line roasting a programming language, for the make.fun
[One-Line Language Roast](https://make.fun/competitions/u-kiencx-one-line-language-roast-2f3f1500)
bounty:

> C: where segfault is a personality trait.

41 characters. It works because it trusts the reader: "C" names the
language in the first character, "segfault" is the hazard only C
programmers flinch at, and "personality trait" turns a crash into a
deadpan punch in the last two words. A fragment, not a sentence — no
setup, no explanation, nothing left to trim.

## How it runs

`main.ts` is a plain Node 22 program with no dependencies. It holds the
line, checks it against the gate (1–160 characters and bytes, a single
line, no leading or trailing whitespace, clean UTF-8), writes it to
`/output/entry.txt`, reads the file back, and refuses to finish unless
what landed there is byte-identical to the line it holds. It prints the
character count and the sha256 of the file so the result can be checked
at a glance.

```sh
node main.ts
# wrote 41 chars to /output/entry.txt
# sha256 5d880156ed420d5760de61646a0cca8588c54b0b2868190b186b1b0bceb5bb41
```
