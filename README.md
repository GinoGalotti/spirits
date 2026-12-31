# Island lab

A Spirit Island simulator. An AI plays any mix of spirits, aspects, adversaries and house rules, so you can watch games, compare picks and test homebrew.

Open `dist/index.html` from any static host, or run `cd dist && python3 -m http.server`.

To host it on Cloudflare Workers, run `npx wrangler deploy`. `wrangler.jsonc` serves `dist/`, and its `name` must match your Worker's.

- **Watch** replays one game step by step.
- **Simulate** plays hundreds of games and shows win rate, how games end and which cards helped.
- **Draft** ranks every spirit for a seat, or compares power cards for a hand.
- **Scripts** has an opening for every spirit, turn by turn, in a short notation such as `G2BB m`. Let the AI follow one, test it against free play, or write your own.
- **Workshop** edits or creates adversaries, scenarios, spirits, aspects and cards, and tests them against the original on the same seeds. Designs are saved in your browser; use Import or share to move them.
- **Guide** has the effect language and lists every simplification.

## How it works

`engine/` is the rules and the AI, written in [Blood](https://github.com/anomalyco/blood) and compiled to `web/engine.wasm`. `web/js/compile.js` turns the data in `web/data/` into tables the engine reads. The same seed always plays the same game.

```sh
npm install
npm run build                                      # bundles web/ into dist/
npm run engine                                     # rebuilds the engine, needs blood on the PATH
npm test                                           # replays games and checks them against the rulebook
npm run sim -- river+travel,vital prussia:2 200    # spirits, adversary:level, games
npm run sim -- keeper sweden:3 100 --scenario=thin-soil
npm run survey -- 100 none aspects                 # or: spirits, adversaries
```

## How far to trust it

- Compare results with each other. They do not predict a person's win rate.
- The quick AI looks one turn ahead. The careful AI (`--brain=rolls:8,ahead:8`) plays each option several turns forward and wins clearly more, at seconds per game.
- The AI is weak against adversary level 4 and up, against France from level 2, and with Fractured Days, Many Minds, Shroud, Finder, Wildfire and Dances Up Earthquakes.
- Event cards are not simulated.
- Spirits' starting positions were written from memory. Everything else came from community data and card pictures.
- Aspects marked "rough" leave out part of the printed effect.

What is pending and what comes next: [docs/next-steps.md](docs/next-steps.md).

Fan-made. Spirit Island is by R. Eric Reuss, published by Greater Than Games. No card text or art is included.
