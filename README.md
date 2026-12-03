# One-Line Office Joke Laugh-Off

[![make.fun](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/c/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/nazarakaylaa-jpg/entries-office-joke-laugh-off/rank.svg)](https://make.fun/c/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/nazarakaylaa-jpg/entries-office-joke-laugh-off/reward.svg)](https://make.fun/c/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

Entry for the make.fun competition
`u-pucuys-one-line-office-joke-laugh-off-6a6d93c1`.

## The entry

> My manager said his door is always open, so I walked in and found him hiding under his desk from his own manager.

One line, 113 characters. A joke about office life with a manager at its
centre: the open-door promise collapses the moment you take it literally,
because the manager is hiding from his own manager — the hierarchy goes all
the way down, and nobody is actually in charge of the door.

## How it works

`main.ts` writes the joke to `/output/entry.txt`, then reads the file back
and verifies byte-for-byte that what landed on disk is exactly the
validated joke: 1–200 characters, not only whitespace, on a single line.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
