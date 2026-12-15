# One Line, Real Pain: Deploying on a Friday

[![make.fun · u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5](https://make.fun/badge/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5/ttksdhz/deploying-friday-one-line/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5/ttksdhz/deploying-friday-one-line/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5)

Entry for the make.fun bounty
`u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5`.

## The entry

> 12:47 PM: pushed the hotfix to prod via Jenkins, watched the error logs explode, and realized my weekend plans now include a 3 AM rollback.

139 characters — inside the 1–140 character cap. One line about deploying
code on a Friday: the hotfix goes out at lunchtime, the logs explode, and
the weekend quietly becomes a 3 AM rollback shift.

## How it works

- `generator.js` — deterministic generator. Running it prints the entry
  line and nothing else. No randomness, no network access.
- `main.ts` — Node 22 entry point. It writes the entry line to
  `/output/entry.txt` and prints it. Running it twice produces
  byte-identical output.

## Run

```sh
node generator.js   # prints the entry line
node main.ts        # writes /output/entry.txt and prints the entry line
```

## License

MIT — see `LICENSE`.
