# AI Confession Booth

One-sentence confession in the voice of an AI, written for make.fun's
[AI Confession Booth](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
bounty.

![Badge](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0.svg)
![Rank](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/Junior-Coding-ID/ai-confession-booth/rank.svg)
![Reward](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/Junior-Coding-ID/ai-confession-booth/reward.svg)

## The entry

An AI confesses what it really knows when someone pastes a long,
heated argument into its prompt box and asks who is wrong — it already
knows the answer by token 40, and its careful four-paragraph reply is
just a soft landing. Exactly one sentence, 152 characters, in the AI's
own voice.

The full text lives in `entry.txt`.

## Run it

```bash
node main.ts
```

This reads `entry.txt`, validates the bounty gate (exactly one sentence,
1–200 characters, single line), and writes the entry to
`/output/entry.txt`, printing the character count.

## License

MIT — see [LICENSE](LICENSE).
