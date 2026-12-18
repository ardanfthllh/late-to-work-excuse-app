# Sorry I'm Late — Late-to-Work Excuse App

[![make.fun · u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/ardanfthllh/late-to-work-excuse-app/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/ardanfthllh/late-to-work-excuse-app/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

## About this entry

This repo answers the make.fun Mini [One Line: The Funniest Excuse for Being Late to Work](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61) ($2). The published judge brief scores entries as App Store descriptions for a mobile app, so the entry is a store listing for an excuse-generator app: the benefit lands in the first sentence, the features are concrete and scannable, and it closes with an invitation to download.

## The entry

> Sorry I'm Late turns your worst morning into a boss-ready excuse in ten seconds — one believable line, ready to send before your coffee cools.
> • Pick the culprit: traffic, a silent alarm, your cat, or vanished keys
> • Set the tone: apologetic, funny, or professionally unbothered
> • Tap to copy a fresh excuse — never the same one twice
> Running late happens. Sounding unprepared doesn't have to. Download Sorry I'm Late and arrive late, but legendary.

## What the code does

`main.ts` is standard-library-only Node with no network access. It holds the listing as a list of lines, joins them, and validates the result against the competition gate (UTF-8 text, 1 to 500 characters, not only whitespace) plus two listing checks: the text must open with the app name, and it must keep at least three feature bullets. Any failure throws instead of writing a bad entry. When the checks pass, it ensures the output folder exists (`/output` unless `MAKEFUN_OUTPUT_DIR` overrides it) and writes the entry into `entry.txt`, overwriting the file in place and never deleting the folder.

## Running it

```sh
node main.ts
```

That produces `/output/entry.txt`. To test locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/late-test node main.ts
cat /tmp/late-test/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

---

Entry for [make.fun](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61).
