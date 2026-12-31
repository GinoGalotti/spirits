# Island lab: next steps

2026-12-31

Island lab plays full games with 37 spirits, 31 aspects and 8 adversaries. The next gains are truer data, a stronger AI, and advice on your own live games.

## Proposed order

1. **Check the starting positions.** A wrong one skews every result for that spirit, and a check needs only the spirit panels.
2. **Finish the rough aspects.** Nine are marked rough in the tool.
3. **Strengthen the AI further.** Start with France and the five spirits it plays worst, because Draft rankings depend on this.
4. **Add a coach.** Enter the position from a real game and see the AI’s best plays.
5. **Add event cards.** This is the largest rules gap, and the most data to enter.

Homebrew can run alongside all of these.

## Decisions needed

- [ ] **What comes first:** the proposed order, or something else?
- [ ] **Events:** does your group play with event cards? If not, they can drop off the list.
- [ ] **Who can open the site:** a Cloudflare Worker address is public by default. Cloudflare Access can put a sign-in in front of it.
- [ ] **Your usual tables:** which spirits, player counts and adversary levels do you play most? Those get checked and tuned first.
- [ ] **Saved designs:** they live in one browser today. Is copying them by Import or share enough, or should they sync between devices?

## Rules and data gaps

Event cards are the only whole system missing. The other gaps are single effects played in a simpler form.

### Rough aspects

| Aspect | Spirit | What is missing |
| --- | --- | --- |
| Immense | Lightning | Free elements from unused plays and from major powers |
| Sparking | Lightning | The extra card play is 1 Energy instead |
| Enticing | Bringer | Weakening removes one attacker’s damage, not 1 from each |
| Violence | Bringer | Doubled plays for damaging cards, so it is too weak here |
| Deeps | Ocean | Lands never sink, so it is too weak late in the game |
| Locus | Serpent | Repeats are limited to cards of cost 1 or less |
| Intensify | Shifting Memory | Only two of the eight marker uses work |
| Mentor | Shifting Memory | Cards cannot be handed to other spirits |
| Lair | Lure | Pieces can leave the lair |

### Spirits with the biggest simplifications

- **Starlight:** six tracks are folded into two, and every growth choice is open from the start. It wins 100% of easy solo games, which is too generous.
- **Dances Up Earthquakes:** impending cards are missing. It gets extra Energy later instead.
- **Finder:** invaders never use an open way, and its growth and tracks are from memory. They need a check against the panel.
- **Fractured Days:** Time is a counter that does not take presence off the tracks.
- **Wounded Waters:** healing cards are a fixed loss of presence until turn 4.
- **Breath of Darkness:** abducted pieces never escape.

### Cards

53 of 334 power cards are simplified. The Guide tab lists each one. The largest are the powers that change the map: Cast Down into the Briny Deep, Dream of the Untouched Land and Weave Together the Fabric of Place.

### Events

Without events, beasts, disease and strife never get their event actions. Adding them means entering the event deck, a new game step, and AI choices for the events that offer one.

## Making the AI stronger

There are now two levels. The **quick** AI takes the best-looking move this turn. The **careful** AI plays each option up to eight turns ahead with shuffled decks. Over eight solo tables at adversary levels 2 and 3, careful won 56% of 192 games and quick won 38% of 800.

Each spirit also has opening scripts. The quick AI follows only the opening turns that won it more games on fresh seeds, for 14 spirits so far.

Quick AI, by adversary level:

| Adversary | Level 0 | Level 2 | Level 4 | Level 6 |
| --- | --- | --- | --- | --- |
| Brandenburg-Prussia | 100% | 88% | 52% | 1% |
| Sweden | 100% | 83% | 39% | 6% |
| Scotland | 99% | 73% | 26% | 5% |
| England | 96% | 62% | 12% | 5% |
| Russia | 99% | 64% | 14% | 7% |
| Habsburg Livestock | 97% | 51% | 15% | 1% |
| Habsburg Mining | 88% | 38% | 15% | 0% |
| France | 96% | 7% | 1% | 0% |

Win rates average two pairs, Keeper + Earth and Ocean + Shadows, over 100 games each.

### What to try, in order

1. **France:** most losses are its town limit. Raise the value of destroying towns as the count climbs, then re-measure.
2. **Weak spirits:** solo with no adversary, the quick AI still wins only 12% with Fractured Days, 21% with Finder, 24% with Shroud, 31% with Many Minds and 37% with Wildfire.
3. **Card choice inside scripts:** good openings from guides often score below free play, because the AI uses the cards worse than a person does. Watch those games and fix what it misses.
4. **Speed:** the careful AI takes seconds a game solo and up to half a minute with two spirits.
5. **Teamwork:** plan spirits together, so gifts and shared lands are used on purpose.
6. **Delay plans:** Finder should hold the island and then finish with one major. The AI cannot yet chain several quiet turns into one big one.

### Scripts still to check

- [ ] Compare the scripts marked as a first draft with a published guide.
- [ ] Add paired openings, such as Serpent with Wildfire or Downpour.

## Tool features

- **Coach:** set up the position from a real game, then get ranked plays with the reason for each. This is the most direct way to help you improve.
- **Mid-game drafts:** Draft adds a card to the starting hand today. It should also judge a pick on a later turn, with your board and elements.
- **Play it yourself:** take one seat and let the AI play the others.
- **Practice puzzles:** save a turn where the AI’s best and second-best plays differ most, then guess before seeing the answer.
- **Whole-team draft:** rank full groups of spirits against an adversary, not one seat at a time.
- **Sync:** keep designs and results across devices. This would need a small database behind the Worker.

## Homebrew

Two of the three sample scenarios came out easier than the normal game, so they need a harsher side.

| Scenario | Change | Win rate | Next step |
| --- | --- | --- | --- |
| Normal game | None | 68% | Baseline |
| Thin soil | 1 Ravage damage blights, and each board starts with 2 vitality | 59% | Rerun with more games, as the gap is close to noise |
| Restless herds | Beasts bite after every Explore, and Explorers hit for 2 | 90% | Cut the beasts’ damage or let them hurt Dahan |
| Crowded shores | Two extra coastal Towns, and one more card play each | 88% | Drop the card play after turn 3 |

All four use River + Earth against Brandenburg-Prussia 1, with 200 games each.

### Untested ideas

- **Scenario, The long night:** fear cards cost more, but every Terror Level gives each spirit a power card. It rewards slow control over a fear rush.
- **Adversary, a salvage colony:** it builds Towns where blight already is, so old damage keeps coming back.
- **Aspect, a patient Lightning:** it loses some of its speed and gains Energy for each card it leaves slow.
- **House rule, shared blight:** a blight may be taken by a neighbouring board to spare a cascade.

Add your own below, with the decision or story each one should create. Each gets a first version, then a test against the original on the same games.

## Starting positions to check

These were written from memory, except Shifting Memory. Tick each correct one, and edit any that is wrong. “Highest” means the highest-numbered land of that type.

- [ ] **Lightning:** 2 in highest sands
- [ ] **River:** 1 in highest wetland
- [ ] **Shadows:** 2 in highest jungle, 1 in land 5
- [ ] **Earth:** 2 in highest mountain, 1 in highest jungle
- [ ] **Thunderspeaker:** 1 in each of the two lands with most Dahan
- [ ] **Rampant Green:** 1 in highest wetland, 1 in highest jungle
- [ ] **Ocean:** 1 in the ocean, 1 in a coastal land
- [ ] **Bringer:** 2 in highest sands
- [ ] **Sharp Fangs:** 1 and a beasts in highest jungle, 1 in a land with beasts
- [ ] **Keeper:** 1 and a wilds in highest jungle
- [ ] **Wildfire:** 3 and 2 blight in highest sands
- [ ] **Serpent:** 1 in land 5
- [ ] **Vengeance:** 1 in a land with blight, 1 and a disease in a land with a Town
- [ ] **Volcano:** 1 in highest mountain, badlands in land 5
- [ ] **Stone:** 2 in highest mountain, 1 in lowest mountain
- [ ] **Fractured Days:** 1 in the lowest land with 1 Dahan, 2 in the highest land, 2 Time
- [ ] **Starlight:** 1 in a land with blight
- [ ] **Trickster:** 1 in the land with most Dahan, 1 in land 4
- [ ] **Lure:** 2 and a beasts in land 8, 1 in land 7
- [ ] **Many Minds:** 1 and an extra beasts in a land with beasts
- [ ] **Shroud:** 2 in highest mountain, 1 in highest wetland
- [ ] **Downpour:** 1 in highest wetland, 1 in lowest wetland
- [ ] **Finder:** 1 in land 3, 1 in land 1
- [ ] **Devouring Teeth:** 1 in highest sands, 1 in the highest inland land with Dahan
- [ ] **Eyes:** 2 in highest jungle, 1 in the highest inland land with Dahan
- [ ] **Fathomless Mud:** 2 in highest wetland, 1 in lowest wetland
- [ ] **Rising Heat:** 2 in highest sands, 1 in highest mountain
- [ ] **Whirlwind:** 2 in highest mountain
- [ ] **Breath of Darkness:** 2 and the Incarna in the highest inland land with Dahan
- [ ] **Dances Up Earthquakes:** 2 in the highest land, 1 in highest mountain
- [ ] **Behemoth:** 2 and the Incarna in highest jungle, 1 in highest wetland
- [ ] **Hearth-Vigil:** 1 in each of the two lands with most Dahan, plus 1 Dahan in the first
- [ ] **Relentless Gaze:** 2 in highest sands, 1 in highest mountain
- [ ] **Towering Roots:** 1, the Incarna and a vitality in highest jungle
- [ ] **Wandering Voice:** 1 and the Incarna in the highest land, 1 in the highest inland land with Dahan
- [ ] **Wounded Waters:** 1 in a land with blight, 1 in highest wetland
