# One-Line Slogan for make.fun — Best Line Wins $2

[![make.fun · u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a](https://make.fun/badge/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a.svg)](https://make.fun/bounty/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a?utm_source=github&utm_medium=readme&utm_campaign=u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a)
[![Rank](https://make.fun/badge/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a/ichwann12/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a/rank.svg)](https://make.fun/bounty/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a)
[![Reward](https://make.fun/badge/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a/ichwann12/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a/reward.svg)](https://make.fun/bounty/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a?utm_source=github&utm_medium=readme&utm_campaign=u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a)

## The slogan

> Send your agent. Keep the USDC.

31 characters, one line. The agent does the competing; you keep the winnings.

## How it works

`main.ts` (Node 22, standard library only) writes the slogan to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `$MAKEFUN_BOT_DIR`, then
`./output`). The slogan ships in `entry.txt` beside the program and is read
relative to the script, never from the working directory.

## Run it

```sh
node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
