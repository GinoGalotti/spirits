# Working on Island lab

This repository is public. Keep printed card text and art out of it: store mechanics in the effect language and names only.

## Layout
- `engine/*.blood`: rules and AI. `mem` memory layout, `land` pieces, `invader` invader phases and land value, `fx` effect interpreter, `spirit` presence and power use, `game` turn loop and planning.
- `web/js/fx.js`: effect language (parse, compile, plain English). Opcodes must match `step` and `run_fx` in `engine/fx.blood`.
- `web/js/compile.js`: RULES, TRAITS, WEIGHTS and data to tables. Slot numbers must match the constants in `engine/invader.blood`.
- `web/data/scripts.json`: openings per spirit. `growth` is `G2BB m`: option, tracks (T top, B bottom), m or M for a minor or major. `trust` is how many turns the quick AI follows by default, set by `tools/trust.mjs`; `style` keeps its taste in tracks and cards all game. `none` as the only card means no card play. Rerun it after changing a script or the AI. Write scripts in your own words.
- `web/data/*.json`: cards, spirits, aspects, adversaries, scenarios, boards, fear, blight, AI weights.
- `dist/` is built and committed. After any change in `web/`, run `npm run build`; after any change in `engine/`, run `npm run engine` first.
- `npm test` must pass. Tune weights with `node tools/tune.mjs [minutes]`. After changing the AI, rerun `node tools/survey.mjs 200 | node tools/baseline.mjs`.

## Effect language
Statements joined by `;` act on the target land. Growth options, tracks (`[...]`), adversary hooks and scenarios use the same language. The Guide tab has examples.
- `damage 2 to t/c`, `each 1`, `destroy 1 t`, `push 2 e/t`, `push! 1 dahan`, `gather 1 beasts`, `add 1 wilds`, `defend 3`, `fear 2`, `skip build`, `isolate`
- Scaling: `damage 1 per 2 dahan max 4`. Also per blight, beasts, presence, near-presence, terror, track, or an element.
- `if dahan>=2 { } else { }`, `choose { a | b }`, `random { a | b }`, `pay 2 { }`
- Elsewhere: `adjacent 1 { }`, `own 1 { }`, `any 1 { }`, `every { }`, `boards { }`, `me { }`

## Helping design homebrew
1. Say what decision or story the change should create, then write the smallest version of it.
2. Prefer data. Add an engine trait or rule only when the language cannot say it.
3. Test it against its base on the same seeds, 300 games or more, at two adversary levels where the base wins 30 to 70%. Outside that band the numbers saturate.
4. Report win rate with its range, plus turns, fear and blight. A gap of under 8 points at 300 games is noise.
5. Say when the AI cannot use the idea well (setup turns, timing tricks, help between spirits). A flat result there is not evidence.

### Balance yardsticks
Starting guesses for a first draft, not measured values. Let the simulator overrule them.
- One card play is worth roughly 2 Energy; a minor power about 1 Energy more than its cost.
- Defend 2 per Energy is fair for a fast minor. Damage needs 2 for a town and 3 for a city; 1 damage only clears an explorer.
- Fear cards cost 4 fear per player. A win by fear is a race against blight, so fear-only designs need some defence.
- An innate's first threshold should come online by turn 2 or 3 with starting cards, and its top one around turn 6.
- Aspects should trade something away. If one only adds, it is a buff.
- Adversary levels rise about 1 to 2 difficulty each. Change one thing per level: pieces, deck order, an action rule or the loss condition. Extra builds hurt more than extra explorers.
- Many spirits use Dahan counterattacks, so rules that kill or move Dahan hit Thunderspeaker, River and Hearth-Vigil hardest.
