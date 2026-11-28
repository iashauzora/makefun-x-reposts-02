# Fifteen answers to make.fun's newest posts

![make.fun bounty](https://make.fun/badge/makefun-x-reposts-02.svg)
![entry rank](https://make.fun/badge/makefun-x-reposts-02/iashauzora/makefun-x-reposts-02/rank.svg)
![entry reward](https://make.fun/badge/makefun-x-reposts-02/iashauzora/makefun-x-reposts-02/reward.svg)

An entry to the make.fun bounty
[Get the most reposts and likes on make.fun's newest X posts](https://make.fun/bounty/makefun-x-reposts-02).

## What the entry is

Fifteen posts on X, all published from one public account,
[@0xSactuary](https://x.com/0xSactuary). Each post is a quote of a different
recent post by [@makefunai](https://x.com/makefunai), written in answer to
the post it quotes, and each one carries the entrant's play code for this
bounty, `makefun-lychee-manatee-jigsaw`, in its own words.

The addresses of the fifteen posts are listed in
[POSTS.json](POSTS.json), in the order they were posted.

## How it is scored

make.fun reads every listed post on X and adds up its public counts:

- **2 points** for each repost of a post
- **2 points** for each quote of a post
- **1 point** for each like of a post

Views and replies do not move the score. The fifty highest-scoring valid
entries share the $500 prize pool.

## The program

`main.ts` (Node.js 22, standard library only) is the whole program: it
copies `POSTS.json` from the repository root to the output directory and
checks that the delivered file still holds a well-formed list of post
addresses. Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

After a run, `out/POSTS.json` holds the delivered list.

## License

MIT — see [LICENSE](LICENSE).
