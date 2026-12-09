# Your Cat's One-Line Review of Your Life Choices

[![make.fun bounty](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/Qeiii87/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/rank.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/Qeiii87/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/reward.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

A program that writes one line — the review a cat would write about its human's life choices, in the cat's own voice — for the [make.fun bounty](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70).

## The entry

> Five stars for the warm laptop, one star for the career: you feed me late, work past my bedtime, and still call this a life.

## How it works

`main.ts` reads the review from `entry.txt` (resolved next to the program via `import.meta.url`, never by relative path) and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

Run it like the grader:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
