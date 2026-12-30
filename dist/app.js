(() => {
  var __toBinary = /* @__PURE__ */ (() => {
    var table = new Uint8Array(128);
    for (var i = 0; i < 64; i++) table[i < 26 ? i + 65 : i < 52 ? i + 71 : i < 62 ? i - 4 : i * 4 - 205] = i;
    return (base64) => {
      var n = base64.length, bytes = new Uint8Array((n - (base64[n - 1] == "=") - (base64[n - 2] == "=")) * 3 / 4 | 0);
      for (var i2 = 0, j = 0; i2 < n; ) {
        var c0 = table[base64.charCodeAt(i2++)], c1 = table[base64.charCodeAt(i2++)];
        var c2 = table[base64.charCodeAt(i2++)], c3 = table[base64.charCodeAt(i2++)];
        bytes[j++] = c0 << 2 | c1 >> 4;
        bytes[j++] = c1 << 4 | c2 >> 2;
        bytes[j++] = c2 << 6 | c3;
      }
      return bytes;
    };
  })();

  // web/data/cards.json
  var cards_default = [
    { id: "shatter-homesteads", name: "Shatter Homesteads", set: "Base", deck: "lightnings-swift-strike", cost: 2, speed: "slow", elements: ["fire", "air"], target: "any", fx: "fear 1; destroy 1 t", src: "sacred", range: 2 },
    { id: "raging-storm", name: "Raging Storm", set: "Base", deck: "lightnings-swift-strike", cost: 3, speed: "slow", elements: ["fire", "air", "water"], target: "any", fx: "each 1", src: "presence", range: 1 },
    { id: "lightnings-boon", name: "Lightning's Boon", set: "Base", deck: "lightnings-swift-strike", cost: 1, speed: "fast", elements: ["fire", "air"], target: "spirit", fx: "fast 2" },
    { id: "harbingers-of-the-lightning", name: "Harbingers of the Lightning", set: "Base", deck: "lightnings-swift-strike", cost: 0, speed: "slow", elements: ["fire", "air"], target: "any", fx: "push 2 dahan; if near t/c { fear 1 }", src: "presence", range: 1, note: "the fear only needs an adjacent town or city" },
    { id: "flash-floods", name: "Flash Floods", set: "Base", deck: "river-surges-in-sunlight", cost: 2, speed: "fast", elements: ["sun", "water"], target: "any", fx: "damage 1; if coastal { damage 1 }", src: "presence", range: 1 },
    { id: "wash-away", name: "Wash Away", set: "Base", deck: "river-surges-in-sunlight", cost: 1, speed: "slow", elements: ["water", "earth"], target: "any", fx: "push 3 e/t", src: "presence", range: 1 },
    { id: "boon-of-vigor", name: "Boon of Vigor", set: "Base", deck: "river-surges-in-sunlight", cost: 0, speed: "fast", elements: ["sun", "water", "plant"], target: "spirit", fx: "if self { energy 1 } else { energy 1 per cards }" },
    { id: "rivers-bounty", name: "River's Bounty", set: "Base", deck: "river-surges-in-sunlight", cost: 0, speed: "slow", elements: ["sun", "water", "animal"], target: "any", fx: "gather 2 dahan; if dahan>=2 { add 1 dahan; energy me 1 }", src: "presence", range: 0 },
    { id: "concealing-shadows", name: "Concealing Shadows", set: "Base", deck: "shadows-flicker-like-flame", cost: 0, speed: "fast", elements: ["moon", "air"], target: "any", fx: "fear 1; safe", src: "presence", range: 0 },
    { id: "favors-called-due", name: "Favors Called Due", set: "Base", deck: "shadows-flicker-like-flame", cost: 1, speed: "slow", elements: ["moon", "air", "animal"], target: "any", fx: "gather 4 dahan; if inv { if outnumber { fear 3 } }", src: "presence", range: 1 },
    { id: "mantle-of-dread", name: "Mantle of Dread", set: "Base", deck: "shadows-flicker-like-flame", cost: 1, speed: "slow", elements: ["moon", "fire", "air"], target: "spirit", fx: "fear 2; own 1 { push 1 e; push 1 t }" },
    { id: "crops-wither-and-fade", name: "Crops Wither and Fade", set: "Base", deck: "shadows-flicker-like-flame", cost: 1, speed: "slow", elements: ["moon", "fire", "plant"], target: "any", fx: "fear 2; choose { replace 1 t with e | replace 1 c with t }", src: "presence", range: 0 },
    { id: "guard-the-healing-land", name: "Guard the Healing Land", set: "Base", deck: "vital-strength-of-the-earth", cost: 3, speed: "fast", elements: ["water", "earth", "plant"], target: "any", fx: "remove 1 blight; defend 4", src: "sacred", range: 1 },
    { id: "a-year-of-perfect-stillness", name: "A Year of Perfect Stillness", set: "Base", deck: "vital-strength-of-the-earth", cost: 3, speed: "fast", elements: ["sun", "earth"], target: "any", fx: "skip all", src: "presence", range: 1 },
    { id: "rituals-of-destruction", name: "Rituals of Destruction", set: "Base", deck: "vital-strength-of-the-earth", cost: 3, speed: "slow", elements: ["sun", "moon", "fire", "earth", "plant"], target: "dahan", fx: "damage 2; if dahan>=3 { damage 3; fear 2 }", src: "sacred", range: 1 },
    { id: "draw-of-the-fruitful-earth", name: "Draw of the Fruitful Earth", set: "Base", deck: "vital-strength-of-the-earth", cost: 1, speed: "slow", elements: ["earth", "plant", "animal"], target: "any", fx: "gather 2 e; gather 2 dahan", src: "presence", range: 1 },
    { id: "manifestation-of-power-and-glory", name: "Manifestation of Power and Glory", set: "Base", deck: "thunderspeaker", cost: 3, speed: "slow", elements: ["sun", "fire", "air"], target: "dahan", fx: "fear 1; if presence>=3 { damage 3 per dahan } else { if presence>=2 { damage 2 per dahan } else { damage 1 per dahan } }", src: "presence", range: 0 },
    { id: "words-of-warning", name: "Words of Warning", set: "Base", deck: "thunderspeaker", cost: 1, speed: "fast", elements: ["sun", "air", "animal"], target: "dahan", fx: "defend 3; retaliate 2 per dahan", src: "presence", range: 1, note: "simultaneous fighting is an early strike back" },
    { id: "sudden-ambush", name: "Sudden Ambush", set: "Base", deck: "thunderspeaker", cost: 2, speed: "fast", elements: ["fire", "air", "animal"], target: "any", fx: "gather 1 dahan; destroy 1 per dahan e", src: "presence", range: 1 },
    { id: "voice-of-thunder", name: "Voice of Thunder", set: "Base", deck: "thunderspeaker", cost: 0, speed: "slow", elements: ["sun", "air"], target: "any", fx: "choose { push 4 dahan | if inv { fear 2 } }", src: "presence", range: 1 },
    { id: "call-of-the-deeps", name: "Call of the Deeps", set: "Base", deck: "oceans-hungry-grasp", cost: 0, speed: "fast", elements: ["moon", "air", "water"], target: "coast", fx: "gather 1 e; if ocean { gather 1 e }", src: "presence", range: 0 },
    { id: "grasping-tide", name: "Grasping Tide", set: "Base", deck: "oceans-hungry-grasp", cost: 1, speed: "fast", elements: ["moon", "water"], target: "coast", fx: "fear 2; defend 4", src: "presence", range: 1 },
    { id: "swallow-the-land-dwellers", name: "Swallow the Land-Dwellers", set: "Base", deck: "oceans-hungry-grasp", cost: 0, speed: "slow", elements: ["water", "earth"], target: "coast", fx: "drown 1 e; drown 1 t; destroy 1 dahan", src: "presence", range: 0 },
    { id: "tidal-boon", name: "Tidal Boon", set: "Base", deck: "oceans-hungry-grasp", cost: 1, speed: "slow", elements: ["moon", "water", "earth"], target: "another", fx: "energy 2; own 1 { push 1 t; push 2 dahan }" },
    { id: "predatory-nightmares", name: "Predatory Nightmares", set: "Base", deck: "bringer-of-dreams-and-nightmares", cost: 2, speed: "slow", elements: ["moon", "fire", "earth", "animal"], target: "inv", fx: "damage 2; push 2 dahan", src: "sacred", range: 1 },
    { id: "dread-apparitions", name: "Dread Apparitions", set: "Base", deck: "bringer-of-dreams-and-nightmares", cost: 2, speed: "fast", elements: ["moon", "air"], target: "inv", fx: "fear 1; defend 1; worth 40", src: "presence", range: 1, note: "the growing defence is a flat bonus" },
    { id: "call-on-midnights-dream", name: "Call on Midnight's Dream", set: "Base", deck: "bringer-of-dreams-and-nightmares", cost: 0, speed: "fast", elements: ["moon", "animal"], target: "any", fx: "choose { if dahan>=2 { gain major 1 } | if inv { fear 2 } }", src: "presence", range: 0 },
    { id: "dreams-of-the-dahan", name: "Dreams of the Dahan", set: "Base", deck: "bringer-of-dreams-and-nightmares", cost: 0, speed: "fast", elements: ["moon", "air"], target: "any", fx: "choose { gather 2 dahan | if t/c { fear 1 per dahan max 3 } }", src: "presence", range: 2 },
    { id: "overgrow-in-a-night", name: "Overgrow in a Night", set: "Base", deck: "a-spread-of-rampant-green", cost: 2, speed: "fast", elements: ["moon", "plant"], target: "any", fx: "choose { add 1 presence | if presence { if inv { fear 3 } } }", src: "presence", range: 1 },
    { id: "gift-of-proliferation", name: "Gift of Proliferation", set: "Base", deck: "a-spread-of-rampant-green", cost: 1, speed: "fast", elements: ["moon", "plant"], target: "another", fx: "place 1" },
    { id: "fields-choked-with-growth", name: "Fields Choked with Growth", set: "Base", deck: "a-spread-of-rampant-green", cost: 0, speed: "slow", elements: ["sun", "water", "plant"], target: "any", fx: "choose { push 1 t | push 3 dahan }", src: "presence", range: 1 },
    { id: "stem-the-flow-of-fresh-water", name: "Stem the Flow of Fresh Water", set: "Base", deck: "a-spread-of-rampant-green", cost: 0, speed: "slow", elements: ["water", "plant"], target: "any", fx: "if mountain/sands { each 1 to t/c } else { damage 1 to t/c }", src: "sacred", range: 1 },
    { id: "savage-mawbeasts", name: "Savage Mawbeasts", set: "Base", deck: "minor", cost: 0, speed: "slow", elements: ["fire", "animal"], target: "any", fx: "if jungle/wetland { fear 1; damage 1 }; if 3 animal { damage 1 }", src: "sacred", range: 1 },
    { id: "voracious-growth", name: "Voracious Growth", set: "Base", deck: "minor", cost: 1, speed: "slow", elements: ["water", "plant"], target: "jungle/wetland", fx: "choose { damage 2 | remove 1 blight }", src: "sacred", range: 1 },
    { id: "rouse-the-trees-and-stones", name: "Rouse the Trees and Stones", set: "Base", deck: "minor", cost: 1, speed: "slow", elements: ["fire", "earth", "plant"], target: "!blight", fx: "damage 2; push 1 e", src: "sacred", range: 1 },
    { id: "encompassing-ward", name: "Encompassing Ward", set: "Base", deck: "minor", cost: 1, speed: "fast", elements: ["sun", "water", "earth"], target: "spirit", fx: "each-own { defend 2 }" },
    { id: "song-of-sanctity", name: "Song of Sanctity", set: "Base", deck: "minor", cost: 1, speed: "slow", elements: ["sun", "water", "plant"], target: "mountain/jungle", fx: "if e { push all e } else { remove 1 blight }", src: "presence", range: 1 },
    { id: "uncanny-melting", name: "Uncanny Melting", set: "Base", deck: "minor", cost: 1, speed: "slow", elements: ["sun", "moon", "water"], target: "any", fx: "if inv { fear 1 }; if sands/wetland { remove 1 blight }", src: "sacred", range: 1 },
    { id: "shadows-of-the-burning-forest", name: "Shadows of the Burning Forest", set: "Base", deck: "minor", cost: 0, speed: "slow", elements: ["moon", "fire", "plant"], target: "inv", fx: "fear 2; if mountain/jungle { push 1 e; push 1 t }", src: "presence", range: 0 },
    { id: "steam-vents", name: "Steam Vents", set: "Base", deck: "minor", cost: 1, speed: "fast", elements: ["fire", "air", "water", "earth"], target: "any", fx: "if 3 earth { choose { destroy 1 t | destroy 1 e } } else { destroy 1 e }", src: "presence", range: 0 },
    { id: "veil-the-nights-hunt", name: "Veil the Night's Hunt", set: "Base", deck: "minor", cost: 1, speed: "fast", elements: ["moon", "air", "animal"], target: "dahan", fx: "choose { damage 1 per dahan | push 3 dahan }", src: "presence", range: 2, note: "damage is not forced onto different invaders" },
    { id: "elemental-boon", name: "Elemental Boon", set: "Base", deck: "minor", cost: 1, speed: "fast", elements: [], target: "spirit", fx: "element any 3" },
    { id: "devouring-ants", name: "Devouring Ants", set: "Base", deck: "minor", cost: 1, speed: "slow", elements: ["sun", "earth", "animal"], target: "any", fx: "fear 1; damage 1; destroy 1 dahan; if jungle/sands { damage 1 }", src: "sacred", range: 1 },
    { id: "dark-and-tangled-woods", name: "Dark and Tangled Woods", set: "Base", deck: "minor", cost: 1, speed: "fast", elements: ["moon", "earth", "plant"], target: "any", fx: "fear 2; if mountain/jungle { defend 3 }", src: "presence", range: 1 },
    { id: "sap-the-strength-of-multitudes", name: "Sap the Strength of Multitudes", set: "Base", deck: "minor", cost: 0, speed: "fast", elements: ["water", "animal"], target: "any", fx: "defend 5", src: "presence", range: 0, far: "1 air" },
    { id: "drift-down-into-slumber", name: "Drift down into Slumber", set: "Base", deck: "minor", cost: 0, speed: "fast", elements: ["air", "earth", "plant"], target: "any", fx: "if jungle/sands { defend 4 } else { defend 1 }", src: "presence", range: 2 },
    { id: "land-of-haunts-and-embers", name: "Land of Haunts and Embers", set: "Base", deck: "minor", cost: 0, speed: "fast", elements: ["moon", "fire", "air"], target: "any", fx: "fear 2; push 2 e/t; if blight { fear 2; push 2 e/t; add 1 blight }", src: "presence", range: 2 },
    { id: "natures-resilience", name: "Nature's Resilience", set: "Base", deck: "minor", cost: 1, speed: "fast", elements: ["earth", "plant", "animal"], target: "any", fx: "if 2 water { choose { defend 6 | remove 1 blight } } else { defend 6 }", src: "sacred", range: 1 },
    { id: "visions-of-fiery-doom", name: "Visions of Fiery Doom", set: "Base", deck: "minor", cost: 1, speed: "fast", elements: ["moon", "fire"], target: "any", fx: "fear 1; push 1 e/t; if 2 fire { fear 1 }", src: "presence", range: 0 },
    { id: "pull-beneath-the-hungry-earth", name: "Pull Beneath the Hungry Earth", set: "Base", deck: "minor", cost: 1, speed: "slow", elements: ["moon", "water", "earth"], target: "any", fx: "if presence { fear 1; damage 1 }; if sands/wetland { damage 1 }", src: "presence", range: 1 },
    { id: "call-of-the-dahan-ways", name: "Call of the Dahan Ways", set: "Base", deck: "minor", cost: 1, speed: "slow", elements: ["moon", "water", "animal"], target: "dahan", fx: "if 2 moon { choose { replace 1 t with dahan | replace 1 e with dahan } } else { replace 1 e with dahan }", src: "presence", range: 1 },
    { id: "call-to-bloodshed", name: "Call to Bloodshed", set: "Base", deck: "minor", cost: 1, speed: "slow", elements: ["sun", "fire", "animal"], target: "dahan", fx: "choose { damage 1 per dahan | gather 3 dahan }", src: "presence", range: 1 },
    { id: "call-to-isolation", name: "Call to Isolation", set: "Base", deck: "minor", cost: 0, speed: "fast", elements: ["sun", "air", "animal"], target: "dahan", fx: "choose { push 1 per dahan e/t | push 1 dahan }", src: "presence", range: 1 },
    { id: "call-to-migrate", name: "Call to Migrate", set: "Base", deck: "minor", cost: 1, speed: "slow", elements: ["fire", "air", "animal"], target: "any", fx: "gather 3 dahan; push 3 dahan", src: "presence", range: 1 },
    { id: "call-to-tend", name: "Call to Tend", set: "Base", deck: "minor", cost: 1, speed: "slow", elements: ["water", "plant", "animal"], target: "dahan", fx: "choose { remove 1 blight | push 3 dahan }", src: "presence", range: 1 },
    { id: "quicken-the-earths-struggles", name: "Quicken the Earth's Struggles", set: "Base", deck: "minor", cost: 1, speed: "fast", elements: ["moon", "fire", "earth", "animal"], target: "any", fx: "choose { each 1 to t/c | defend 10 }", src: "sacred", range: 0 },
    { id: "delusions-of-danger", name: "Delusions of Danger", set: "Base", deck: "minor", cost: 1, speed: "fast", elements: ["sun", "moon", "air"], target: "any", fx: "choose { push 1 e | fear 2 }", src: "presence", range: 1 },
    { id: "drought", name: "Drought", set: "Base", deck: "minor", cost: 1, speed: "slow", elements: ["sun", "fire", "earth"], target: "any", fx: "destroy 3 t; each 1 to t/c; add 1 blight; if 3 sun { destroy 1 c }", src: "presence", range: 1 },
    { id: "gift-of-constancy", name: "Gift of Constancy", set: "Base", deck: "minor", cost: 0, speed: "fast", elements: ["sun", "earth"], target: "spirit", fx: "energy 2; reclaim 1" },
    { id: "enticing-splendor", name: "Enticing Splendor", set: "Base", deck: "minor", cost: 0, speed: "fast", elements: ["sun", "air", "plant"], target: "!blight", fx: "choose { gather 1 e/t | gather 2 dahan }", src: "presence", range: 0 },
    { id: "entrancing-apparitions", name: "Entrancing Apparitions", set: "Base", deck: "minor", cost: 1, speed: "fast", elements: ["moon", "air", "water"], target: "any", fx: "defend 2; if !inv { gather 2 e }", src: "presence", range: 1 },
    { id: "gift-of-living-energy", name: "Gift of Living Energy", set: "Base", deck: "minor", cost: 0, speed: "fast", elements: ["sun", "fire", "plant"], target: "spirit", fx: "energy 1; if !self { energy 1 }; energy 1", note: "always counts the two sacred sites" },
    { id: "gift-of-power", name: "Gift of Power", set: "Base", deck: "minor", cost: 0, speed: "slow", elements: ["moon", "water", "earth", "plant"], target: "spirit", fx: "gain minor 1" },
    { id: "gnawing-rootbiters", name: "Gnawing Rootbiters", set: "Base", deck: "minor", cost: 0, speed: "slow", elements: ["earth", "animal"], target: "any", fx: "push 2 t", src: "presence", range: 1 },
    { id: "lure-of-the-unknown", name: "Lure of the Unknown", set: "Base", deck: "minor", cost: 0, speed: "fast", elements: ["moon", "fire", "air", "plant"], target: "!inv", fx: "gather 1 e/t", src: "presence", range: 2 },
    { id: "purifying-flame", name: "Purifying Flame", set: "Base", deck: "minor", cost: 1, speed: "slow", elements: ["sun", "fire", "air", "plant"], target: "any", fx: "if mountain/sands { choose { remove 1 blight | damage 1 per blight } } else { damage 1 per blight }", src: "sacred", range: 1 },
    { id: "rain-of-blood", name: "Rain of Blood", set: "Base", deck: "minor", cost: 0, speed: "slow", elements: ["air", "water", "animal"], target: "inv", fx: "fear 2; if t/c>=2 { fear 1 }", src: "sacred", range: 1 },
    { id: "reaching-grasp", name: "Reaching Grasp", set: "Base", deck: "minor", cost: 0, speed: "fast", elements: ["sun", "air", "water"], target: "spirit", fx: "range 2" },
    { id: "accelerated-rot", name: "Accelerated Rot", set: "Base", deck: "major", cost: 4, speed: "slow", elements: ["sun", "water", "plant"], target: "jungle/wetland", fx: "fear 2; damage 4; if 3 sun 2 water 3 plant { damage 5; remove 1 blight }", src: "presence", range: 2 },
    { id: "cleansing-floods", name: "Cleansing Floods", set: "Base", deck: "major", cost: 5, speed: "slow", elements: ["sun", "water"], target: "any", fx: "damage 4; remove 1 blight; if 4 water { damage 10 }", src: "presence", range: 1, from: "wetland" },
    { id: "pillar-of-living-flame", name: "Pillar of Living Flame", set: "Base", deck: "major", cost: 5, speed: "slow", elements: ["fire"], target: "any", fx: "fear 3; damage 5; if jungle/wetland { add 1 blight }; if 4 fire { fear 2; damage 5 }", src: "sacred", range: 2 },
    { id: "poisoned-land", name: "Poisoned Land", set: "Base", deck: "major", cost: 3, speed: "slow", elements: ["earth", "plant", "animal"], target: "any", fx: "fear 1; damage 7; add 1 blight; destroy all dahan; if 3 earth 2 plant 2 animal { fear 1 per blight; damage 4 per blight }", src: "presence", range: 1 },
    { id: "terrifying-nightmares", name: "Terrifying Nightmares", set: "Base", deck: "major", cost: 4, speed: "fast", elements: ["moon", "air"], target: "any", fx: "fear 2; push 4 e/t; if 4 moon { fear 4 }", src: "presence", range: 2 },
    { id: "the-trees-and-stones-speak-of-war", name: "The Trees and Stones Speak of War", set: "Base", deck: "major", cost: 2, speed: "fast", elements: ["sun", "earth", "plant"], target: "dahan", fx: "damage 1 per dahan; defend 2 per dahan; if 2 sun 2 earth 2 plant { push 2 dahan }", src: "presence", range: 1 },
    { id: "entwined-power", name: "Entwined Power", set: "Base", deck: "major", cost: 2, speed: "fast", elements: ["moon", "water", "plant"], target: "another", fx: "gain 1; energy me 2; if 2 water 4 plant { energy 3; energy me 3 }", note: "shared presence and the leftover card are valued as energy" },
    { id: "paralyzing-fright", name: "Paralyzing Fright", set: "Base", deck: "major", cost: 4, speed: "fast", elements: ["air", "earth"], target: "any", fx: "fear 4; skip all; if 2 air 3 earth { fear 4 }", src: "sacred", range: 1 },
    { id: "powerstorm", name: "Powerstorm", set: "Base", deck: "major", cost: 3, speed: "fast", elements: ["sun", "fire", "air"], target: "spirit", fx: "energy 3; if 2 sun 2 fire 3 air { repeat-gift 3 cap 9 } else { repeat-gift 1 cap 9 }", note: "repeats are not charged" },
    { id: "talons-of-lightning", name: "Talons of Lightning", set: "Base", deck: "major", cost: 6, speed: "fast", elements: ["fire", "air"], target: "mountain/wetland", fx: "fear 3; damage 5; if 3 fire 3 air { each-adjacent { destroy 1 t } }", src: "presence", range: 1, far: "3 fire 3 air" },
    { id: "the-jungle-hungers", name: "The Jungle Hungers", set: "Base", deck: "major", cost: 3, speed: "slow", elements: ["moon", "plant"], target: "any", fx: "destroy all e; destroy all t; if 2 moon 3 plant { destroy 1 c } else { destroy all dahan }", src: "presence", range: 1, from: "jungle" },
    { id: "the-land-thrashes-in-furious-pain", name: "The Land Thrashes in Furious Pain", set: "Base", deck: "major", cost: 4, speed: "slow", elements: ["moon", "fire", "earth"], target: "blight", fx: "damage 2 per blight; damage 1 per around-blight; if 3 moon 3 earth { adjacent 1 { damage 2 per blight; damage 1 per around-blight } }", src: "presence", range: 2 },
    { id: "tsunami", name: "Tsunami", set: "Base", deck: "major", cost: 6, speed: "slow", elements: ["water", "earth"], target: "coast", fx: "fear 2; damage 8; destroy 2 dahan; if 3 water 2 earth { boards-same { if coastal { fear 1; damage 4; destroy 1 dahan } } }", src: "sacred", range: 2, note: "the other coastal lands are any coastal lands next to the target" },
    { id: "vigor-of-the-breaking-dawn", name: "Vigor of the Breaking Dawn", set: "Base", deck: "major", cost: 3, speed: "fast", elements: ["sun", "animal"], target: "dahan", fx: "damage 2 per dahan; if 3 sun 2 animal { push 2 dahan; adjacent 1 { damage 2 per dahan } }", src: "presence", range: 2 },
    { id: "vengeance-of-the-dead", name: "Vengeance of the Dead", set: "Base", deck: "major", cost: 3, speed: "fast", elements: ["moon", "fire", "animal"], target: "any", fx: "fear 3; retaliate 3; if 3 animal { adjacent 1 { retaliate 2 } }", src: "presence", range: 3, note: "damage per piece destroyed is a flat strike back during the ravage" },
    { id: "wrap-in-wings-of-sunlight", name: "Wrap in Wings of Sunlight", set: "Base", deck: "major", cost: 3, speed: "fast", elements: ["sun", "air", "animal"], target: "any", fx: "if 2 sun 2 air 2 animal { gather 3 dahan }; push 5 dahan; adjacent 1 { defend 5 }", src: "presence", range: 0, note: "dahan only move one land" },
    { id: "blazing-renewal", name: "Blazing Renewal", set: "Base", deck: "major", cost: 5, speed: "fast", elements: ["fire", "earth", "plant"], target: "spirit", fx: "own 1 { restore 2; each 2 to t/c; if 3 fire 3 earth 2 plant { damage 4 } }", note: "the land must already hold your presence" },
    { id: "winds-of-rust-and-atrophy", name: "Winds of Rust and Atrophy", set: "Base", deck: "major", cost: 3, speed: "fast", elements: ["air", "water", "animal"], target: "any", fx: "fear 1; defend 6; downgrade 1 t/c; if 3 air 3 water 2 animal { again 1 }", src: "sacred", range: 3 },
    { id: "indomitable-claim", name: "Indomitable Claim", set: "Base", deck: "major", cost: 4, speed: "fast", elements: ["sun", "earth"], target: "any", fx: "add 1 presence; defend 20; if 2 sun 3 earth { if inv { fear 3 }; skip all }", src: "presence", range: 1 },
    { id: "mists-of-oblivion", name: "Mists of Oblivion", set: "Base", deck: "major", cost: 4, speed: "slow", elements: ["moon", "air", "water"], target: "any", fx: "each 1; if 2 moon 3 air 2 water { damage 3 }; fear 1 per kills max 4", src: "presence", range: 3, note: "explorers destroyed also count for fear" },
    { id: "infinite-vitality", name: "Infinite Vitality", set: "Base", deck: "major", cost: 3, speed: "fast", elements: ["earth", "plant", "animal"], target: "any", fx: "dahan-hp 4; no-blight; if 4 earth { safe; remove 1 blight }", src: "sacred", range: 1 },
    { id: "dissolve-the-bonds-of-kinship", name: "Dissolve the Bonds of Kinship", set: "Base", deck: "major", cost: 4, speed: "slow", elements: ["fire", "water", "animal"], target: "any", fx: "replace 1 c with 2 e; replace 1 t with e; replace 1 dahan with e; if 2 fire 2 water 3 animal { damage 1 per explorer to t/c }; push all e", src: "presence", range: 1 },
    { id: "strangling-firevine", name: "Strangling Firevine", set: "Branch & Claw", deck: "major", cost: 4, speed: "slow", elements: ["fire", "plant"], target: "any", fx: "destroy all e; add 1 wilds; origin { add 1 wilds }; damage 1 per near-wilds; if 2 fire 3 plant { damage 1 per near-wilds }", src: "presence", range: 1, from: "sands" },
    { id: "bloodwrack-plague", name: "Bloodwrack Plague", set: "Branch & Claw", deck: "major", cost: 4, speed: "fast", elements: ["water", "earth", "animal"], target: "any", fx: "add 2 disease; defend 1 per disease; each-adjacent { defend 2 }; if 2 earth 4 animal { fear 2; damage 1 per disease }", src: "sacred", range: 1, note: "adjacent lands always get Defend 2" },
    { id: "cast-down-into-the-briny-deep", name: "Cast down into the Briny Deep", set: "Branch & Claw", deck: "major", cost: 9, speed: "slow", elements: ["sun", "moon", "water", "earth"], target: "coast", fx: "fear 6; destroy all inv; if 2 sun 2 moon 4 water 4 earth { each-adjacent { destroy all inv } }", src: "sacred", range: 1, note: "destroying the board is reduced to clearing every adjacent land" },
    { id: "death-falls-gently-from-open-blossoms", name: "Death Falls Gently from Open Blossoms", set: "Branch & Claw", deck: "major", cost: 4, speed: "slow", elements: ["moon", "air", "plant"], target: "jungle/sands", fx: "damage 4; if inv { add 1 disease }; if 3 air 3 plant { fear 3; adjacent 2 { if inv { add 1 disease } } }", src: "presence", range: 3 },
    { id: "fire-and-flood", name: "Fire and Flood", set: "Branch & Claw", deck: "major", cost: 7, speed: "slow", elements: ["sun", "fire", "water"], target: "any", fx: "damage 4; adjacent 1 { damage 4 }; if 3 fire { damage 4 }; if 3 water { adjacent 1 { damage 4 } }", src: "sacred", range: 2, note: "second target is adjacent to the first" },
    { id: "grant-hatred-a-ravenous-form", name: "Grant Hatred a Ravenous Form", set: "Branch & Claw", deck: "major", cost: 4, speed: "slow", elements: ["moon", "fire"], target: "any", fx: "fear 1 per strife; fear 1 per blight; damage 2 per strife; damage 2 per blight; if !inv { if kills>=1 { add 1 beasts } }; if 4 moon 2 fire { adjacent 3 { add 1 strife } }", src: "presence", range: 1 },
    { id: "insatiable-hunger-of-the-swarm", name: "Insatiable Hunger of the Swarm", set: "Branch & Claw", deck: "major", cost: 4, speed: "fast", elements: ["air", "plant", "animal"], target: "any", fx: "add 1 blight; add 2 beasts; gather 2 beasts; fear 1 per beasts; damage 2 per beasts; dahan-damage 2 per beasts; destroy 1 beasts; if 2 air 4 animal { adjacent 1 { add 1 blight; add 2 beasts; gather 2 beasts; fear 1 per beasts; damage 2 per beasts; dahan-damage 2 per beasts; destroy 1 beasts } }", src: "sacred", range: 2 },
    { id: "instruments-of-their-own-ruin", name: "Instruments of their own Ruin", set: "Branch & Claw", deck: "major", cost: 4, speed: "fast", elements: ["sun", "fire", "air", "animal"], target: "any", fx: "add 1 strife; brawl 9; if 4 sun 2 fire 2 animal { skip ravage; adjacent 1 { damage 3 } }", src: "sacred", range: 1, note: "threshold damage to a neighbour is a flat 3" },
    { id: "flow-like-water-reach-like-air", name: "Flow like Water, Reach like Air", set: "Branch & Claw", deck: "major", cost: 2, speed: "fast", elements: ["air", "water"], target: "spirit", fx: "range 2; own 1 { push 2 e; push 2 t; if 2 air 2 water { push 2 c; push 2 blight } }" },
    { id: "pent-up-calamity", name: "Pent-Up Calamity", set: "Branch & Claw", deck: "major", cost: 3, speed: "fast", elements: ["moon", "fire", "earth", "plant", "animal"], target: "any", fx: "choose { add 1 disease; add 1 strife; if 2 moon 3 fire { add 2 strife } | fear 1 per tokens; damage 3 per tokens; destroy all beasts; destroy all disease; destroy all wilds; if 2 moon 3 fire { add 1 beasts; add 1 disease } }", src: "presence", range: 2, note: "strife is not consumed, badlands count" },
    { id: "pyroclastic-flow", name: "Pyroclastic Flow", set: "Branch & Claw", deck: "major", cost: 3, speed: "fast", elements: ["fire", "air", "earth"], target: "any", fx: "damage 2; destroy all e; if jungle/wetland { add 1 blight }; if 2 fire 3 air 2 earth { damage 4; add 1 wilds }", src: "presence", range: 1, from: "mountain" },
    { id: "savage-transformation", name: "Savage Transformation", set: "Branch & Claw", deck: "major", cost: 2, speed: "slow", elements: ["moon", "animal"], target: "any", fx: "fear 2; replace 1 e with beasts; if 2 moon 3 animal { if e { replace 1 e with beasts } else { adjacent 1 { replace 1 e with beasts } } }", src: "presence", range: 1 },
    { id: "sea-monsters", name: "Sea Monsters", set: "Branch & Claw", deck: "major", cost: 5, speed: "slow", elements: ["water", "animal"], target: "coast/wetland", fx: "add 1 beasts; if inv { fear 2 per beasts max 8 }; damage 3 per beasts; damage 1 per blight; if 3 water 3 animal { again 1 }", src: "presence", range: 1 },
    { id: "tigers-hunting", name: "Tigers Hunting", set: "Branch & Claw", deck: "major", cost: 2, speed: "fast", elements: ["sun", "moon", "animal"], target: "!blight", fx: "fear 2; add 1 beasts; gather 1 beasts; damage 1 per beasts; push 2 beasts; if 2 sun 2 moon 3 animal { adjacent 1 { if !blight { damage 1; damage 1 per beasts } } }", src: "presence", range: 1, from: "jungle" },
    { id: "unrelenting-growth", name: "Unrelenting Growth", set: "Branch & Claw", deck: "major", cost: 4, speed: "slow", elements: ["sun", "fire", "water", "plant"], target: "spirit", fx: "place 1; place 1; own 1 { add 1 wilds; if 3 sun 3 plant { add 1 wilds; remove 1 blight } }; if 3 sun 3 plant { gain 1 }" },
    { id: "volcanic-eruption", name: "Volcanic Eruption", set: "Branch & Claw", deck: "major", cost: 8, speed: "slow", elements: ["fire", "earth"], target: "any", fx: "fear 6; damage 20; destroy all dahan; destroy all beasts; add 1 blight; if 4 fire 3 earth { destroy all inv; add 1 wilds; each-adjacent { damage 10; destroy all dahan; destroy all beasts; if !blight { add 1 blight } } }", src: "presence", range: 1, from: "mountain" },
    { id: "sweep-into-the-sea", name: "Sweep into the Sea", set: "Branch & Claw", deck: "major", cost: 4, speed: "slow", elements: ["sun", "air", "water"], target: "any", fx: "choose { push all e/t | if coastal { destroy all e/t } }; if 3 sun 2 water { adjacent 1 { choose { push all e/t | if coastal { destroy all e/t } } } }", src: "presence", range: 2 },
    { id: "manifest-incarnation", name: "Manifest Incarnation", set: "Branch & Claw", deck: "major", cost: 6, speed: "slow", elements: ["sun", "moon", "earth", "animal"], target: "c", fx: "fear 6; fear 1 per buildings; fear 1 per presence; if 3 sun 3 moon { fear 3; defend 6 }; remove 1 c; remove 1 t; remove 1 e; ravage", src: "presence", range: 0 },
    { id: "smothering-infestation", name: "Smothering Infestation", set: "Branch & Claw", deck: "major", cost: 3, speed: "slow", elements: ["water", "plant"], target: "any", fx: "add 1 disease; if jungle/wetland { fear 2; damage 3 }; if 2 water 2 plant { each 1 }", src: "presence", range: 0 },
    { id: "twisted-flowers-murmur-ultimatums", name: "Twisted Flowers Murmur Ultimatums", set: "Branch & Claw", deck: "major", cost: 5, speed: "slow", elements: ["sun", "moon", "air", "earth", "plant"], target: "inv", fx: "if 3 moon 2 air 3 plant { fear 3 }; fear 4; add 1 strife; if terror>=2 { remove 2 inv }; if 3 moon 2 air 3 plant { damage 3 }", src: "sacred", range: 1 },
    { id: "unlock-the-gates-of-deepest-power", name: "Unlock the Gates of Deepest Power", set: "Branch & Claw", deck: "major", cost: 4, speed: "fast", elements: ["sun", "moon", "fire", "air", "water", "earth", "plant", "animal"], target: "spirit", fx: "gain major 1; if 2 sun 2 moon 2 fire 2 air 2 water 2 earth 2 plant 2 animal { energy 4; plays 1 }", note: "a card is still forgotten; the threshold gives energy and a play" },
    { id: "inflame-the-fires-of-life", name: "Inflame the Fires of Life", set: "Branch & Claw", deck: "minor", cost: 1, speed: "slow", elements: ["moon", "fire", "plant", "animal"], target: "any", fx: "if 3 animal { add 1 disease; fear 1; add 1 strife } else { choose { add 1 disease | fear 1; add 1 strife } }", src: "sacred", range: 1 },
    { id: "fire-in-the-sky", name: "Fire in the Sky", set: "Branch & Claw", deck: "minor", cost: 1, speed: "fast", elements: ["sun", "fire", "air"], target: "any", fx: "fear 2; add 1 strife", src: "sacred", range: 1 },
    { id: "fleshrot-fever", name: "Fleshrot Fever", set: "Branch & Claw", deck: "minor", cost: 1, speed: "slow", elements: ["fire", "air", "water", "animal"], target: "jungle/sands", fx: "fear 1; add 1 disease", src: "presence", range: 1 },
    { id: "golds-allure", name: "Gold's Allure", set: "Branch & Claw", deck: "minor", cost: 0, speed: "slow", elements: ["fire", "earth", "animal"], target: "mountain", fx: "gather 1 e; gather 1 t; add 1 strife", src: "presence", range: 1 },
    { id: "guardian-serpents", name: "Guardian Serpents", set: "Branch & Claw", deck: "minor", cost: 1, speed: "fast", elements: ["sun", "moon", "earth", "animal"], target: "spirit", fx: "own 1 { add 1 beasts; if sacred { defend 4 } }" },
    { id: "here-there-be-monsters", name: "Here there be Monsters", set: "Branch & Claw", deck: "minor", cost: 0, speed: "slow", elements: ["moon", "air", "animal"], target: "inland", fx: "push 1 e/t/dahan; fear 2; if beasts { fear 1 }", src: "presence", range: 0 },
    { id: "infested-aquifers", name: "Infested Aquifers", set: "Branch & Claw", deck: "minor", cost: 1, speed: "slow", elements: ["moon", "water", "earth", "animal"], target: "any", fx: "choose { if disease { each 1 } | if mountain/wetland { fear 1; add 1 disease } }", src: "presence", range: 0 },
    { id: "poisoned-dew", name: "Poisoned Dew", set: "Branch & Claw", deck: "minor", cost: 1, speed: "slow", elements: ["fire", "water", "plant"], target: "any", fx: "if jungle/wetland { destroy all e } else { destroy 1 e }", src: "presence", range: 1 },
    { id: "portents-of-disaster", name: "Portents of Disaster", set: "Branch & Claw", deck: "minor", cost: 0, speed: "fast", elements: ["sun", "moon", "air"], target: "inv", fx: "fear 2; if ravaging { if dahan { fear 1 } }", src: "sacred", range: 1, note: "the bonus fear assumes a counterattack kill" },
    { id: "prowling-panthers", name: "Prowling Panthers", set: "Branch & Claw", deck: "minor", cost: 1, speed: "slow", elements: ["moon", "fire", "animal"], target: "mountain/jungle", fx: "choose { fear 1; add 1 beasts | if beasts { destroy 1 e/t } }", src: "presence", range: 1 },
    { id: "renewing-rain", name: "Renewing Rain", set: "Branch & Claw", deck: "minor", cost: 1, speed: "slow", elements: ["water", "earth", "plant"], target: "any", fx: "if jungle/sands { remove 1 blight }; if 3 plant { add 1 wilds }", src: "sacred", range: 1 },
    { id: "rites-of-the-lands-rejection", name: "Rites of the Land's Rejection", set: "Branch & Claw", deck: "minor", cost: 1, speed: "fast", elements: ["moon", "fire", "earth"], target: "dahan", fx: "choose { skip build; if dahan>=2 { fear 1 per buildings max 3 } else { fear 1 per buildings max 1 } | push 3 dahan }", src: "sacred", range: 2 },
    { id: "pact-of-the-joined-hunt", name: "Pact of the Joined Hunt", set: "Branch & Claw", deck: "minor", cost: 1, speed: "slow", elements: ["sun", "plant", "animal"], target: "spirit", fx: "own 1 { gather 1 dahan; damage 1 per dahan }" },
    { id: "razor-sharp-undergrowth", name: "Razor-Sharp Undergrowth", set: "Branch & Claw", deck: "minor", cost: 1, speed: "fast", elements: ["moon", "plant"], target: "!blight", fx: "destroy 1 e; destroy 1 dahan; add 1 wilds; defend 2", src: "presence", range: 0 },
    { id: "growth-through-sacrifice", name: "Growth through Sacrifice", set: "Branch & Claw", deck: "minor", cost: 0, speed: "fast", elements: ["moon", "fire", "water", "plant"], target: "spirit", fx: "sacrifice 1; own 1 { if 2 sun { remove 1 blight; add 1 presence } else { choose { remove 1 blight | add 1 presence } } }", note: "the 2 sun bonus uses the acting spirit's elements" },
    { id: "scour-the-land", name: "Scour the Land", set: "Branch & Claw", deck: "minor", cost: 1, speed: "slow", elements: ["air", "earth"], target: "any", fx: "destroy 3 t; destroy all e; add 1 blight", src: "sacred", range: 2, hurry: "3 air" },
    { id: "sky-stretches-to-shore", name: "Sky Stretches to Shore", set: "Branch & Claw", deck: "minor", cost: 1, speed: "fast", elements: ["sun", "air", "water", "earth"], target: "spirit", fx: "fast 1; range 1", note: "+3 range to coastal lands counts as +1 everywhere" },
    { id: "swarming-wasps", name: "Swarming Wasps", set: "Branch & Claw", deck: "minor", cost: 0, speed: "fast", elements: ["fire", "air", "animal"], target: "!blight", fx: "choose { add 1 beasts | if beasts { push 2 e } }", src: "presence", range: 1 },
    { id: "absorb-corruption", name: "Absorb Corruption", set: "Branch & Claw", deck: "minor", cost: 1, speed: "slow", elements: ["sun", "earth", "plant"], target: "any", fx: "if 2 plant { gather 1 blight; pay 1 { remove 1 blight } } else { choose { gather 1 blight | pay 1 { remove 1 blight } } }", src: "presence", range: 0 },
    { id: "animated-wrackroot", name: "Animated Wrackroot", set: "Branch & Claw", deck: "minor", cost: 0, speed: "slow", elements: ["moon", "fire", "plant"], target: "any", fx: "choose { fear 1; destroy 1 e | add 1 wilds }", src: "presence", range: 0 },
    { id: "promises-of-protection", name: "Promises of Protection", set: "Branch & Claw", deck: "minor", cost: 0, speed: "fast", elements: ["sun", "earth", "animal"], target: "any", fx: "gather 2 dahan; dahan-hp 2", src: "sacred", range: 2 },
    { id: "call-to-ferocity", name: "Call to Ferocity", set: "Branch & Claw", deck: "minor", cost: 0, speed: "slow", elements: ["sun", "fire", "earth"], target: "inv", fx: "choose { gather 3 dahan | if dahan { fear 1; push 1 e; push 1 t } }", src: "presence", range: 1 },
    { id: "call-to-trade", name: "Call to Trade", set: "Branch & Claw", deck: "minor", cost: 1, speed: "fast", elements: ["air", "water", "earth", "plant"], target: "dahan", fx: "gather 1 dahan; if terror<=2 { gather! 1 t; if ravaging { skip ravage; build } }", src: "presence", range: 2 },
    { id: "confounding-mists", name: "Confounding Mists", set: "Branch & Claw", deck: "minor", cost: 1, speed: "fast", elements: ["air", "water"], target: "any", fx: "choose { defend 4 | skip build; skip explore }", src: "presence", range: 1, note: "pushing new arrivals is treated as preventing them" },
    { id: "cycles-of-time-and-tide", name: "Cycles of Time and Tide", set: "Branch & Claw", deck: "minor", cost: 1, speed: "fast", elements: ["sun", "moon", "water"], target: "coast", fx: "if dahan { add 1 dahan } else { remove 1 blight }", src: "presence", range: 1 },
    { id: "disorienting-landscape", name: "Disorienting Landscape", set: "Branch & Claw", deck: "minor", cost: 1, speed: "fast", elements: ["moon", "air", "plant"], target: "any", fx: "push 1 e; if mountain/jungle { add 1 wilds }", src: "sacred", range: 2 },
    { id: "elusive-ambushes", name: "Elusive Ambushes", set: "Branch & Claw", deck: "minor", cost: 1, speed: "fast", elements: ["sun", "fire", "water"], target: "dahan", fx: "choose { damage 1 | defend 4 }", src: "presence", range: 1 },
    { id: "tormenting-rotflies", name: "Tormenting Rotflies", set: "Branch & Claw", deck: "minor", cost: 1, speed: "slow", elements: ["air", "plant", "animal"], target: "sands/wetland", fx: "choose { add 1 disease | if inv { fear 2; if disease { fear 1 }; if blight { fear 1 } } }", src: "presence", range: 2 },
    { id: "twilight-fog-brings-madness", name: "Twilight Fog brings Madness", set: "Branch & Claw", deck: "minor", cost: 0, speed: "slow", elements: ["sun", "moon", "air", "water"], target: "any", fx: "add 1 strife; push 1 dahan; dahan-damage 1 per dahan", src: "presence", range: 1, note: "damage is pooled, not spread one each" },
    { id: "teeming-rivers", name: "Teeming Rivers", set: "Branch & Claw", deck: "minor", cost: 1, speed: "slow", elements: ["sun", "water", "plant", "animal"], target: "mountain/wetland", fx: "if !blight { add 1 beasts } else { if blight==1 { remove 1 blight } }", src: "sacred", range: 2 },
    { id: "spur-on-with-words-of-fire", name: "Spur on with Words of Fire", set: "Branch & Claw", deck: "minor", cost: 1, speed: "fast", elements: ["sun", "fire", "air"], target: "spirit", fx: "if !self { energy 1 }; plays 1", note: "adds a card play before cards are chosen only for spirits acting later" },
    { id: "prey-on-the-builders", name: "Prey on the Builders", set: "Branch & Claw", deck: "sharp-fangs-behind-the-leaves", cost: 1, speed: "fast", elements: ["moon", "fire", "animal"], target: "any", fx: "gather 1 beasts; if beasts { skip build }", src: "presence", range: 0 },
    { id: "teeth-gleam-from-darkness", name: "Teeth Gleam from Darkness", set: "Branch & Claw", deck: "sharp-fangs-behind-the-leaves", cost: 1, speed: "slow", elements: ["moon", "plant", "animal"], target: "!blight", fx: "choose { fear 1; add 1 beasts | if beasts { if inv { fear 3 } } }", src: "presence", range: 1, from: "jungle" },
    { id: "too-near-the-jungle", name: "Too Near the Jungle", set: "Branch & Claw", deck: "sharp-fangs-behind-the-leaves", cost: 0, speed: "slow", elements: ["plant", "animal"], target: "any", fx: "fear 1; destroy 1 e", src: "presence", range: 1, from: "jungle" },
    { id: "terrifying-chase", name: "Terrifying Chase", set: "Branch & Claw", deck: "sharp-fangs-behind-the-leaves", cost: 1, speed: "slow", elements: ["sun", "animal"], target: "any", fx: "push 2 e/t/dahan; push 2 per beasts e/t/dahan; if pushed>=1 { fear 2 }", src: "presence", range: 0 },
    { id: "towering-wrath", name: "Towering Wrath", set: "Branch & Claw", deck: "keeper-of-the-forbidden-wilds", cost: 3, speed: "slow", elements: ["sun", "fire", "plant"], target: "any", fx: "fear 2; damage 2 per near-sacred; destroy all dahan", src: "sacred", range: 1 },
    { id: "regrow-from-roots", name: "Regrow from Roots", set: "Branch & Claw", deck: "keeper-of-the-forbidden-wilds", cost: 1, speed: "slow", elements: ["water", "earth", "plant"], target: "jungle/wetland", fx: "if blight<=2 { remove 1 blight }", src: "presence", range: 1 },
    { id: "boon-of-growing-power", name: "Boon of Growing Power", set: "Branch & Claw", deck: "keeper-of-the-forbidden-wilds", cost: 1, speed: "slow", elements: ["sun", "moon", "plant"], target: "spirit", fx: "gain 1; if !self { energy 1 }" },
    { id: "sacrosanct-wilderness", name: "Sacrosanct Wilderness", set: "Branch & Claw", deck: "keeper-of-the-forbidden-wilds", cost: 2, speed: "fast", elements: ["sun", "earth", "plant"], target: "!blight", fx: "choose { push! 2 dahan; damage 2 per wilds | add 1 wilds }", src: "presence", range: 1 },
    { id: "flash-fires", name: "Flash-Fires", set: "Promo", deck: "heart-of-the-wildfire", cost: 2, speed: "slow", elements: ["fire", "air"], target: "any", fx: "fear 1; damage 1", src: "presence", range: 1, hurry: "2 air" },
    { id: "asphyxiating-smoke", name: "Asphyxiating Smoke", set: "Promo", deck: "heart-of-the-wildfire", cost: 2, speed: "slow", elements: ["fire", "air", "plant"], target: "any", fx: "fear 1; destroy 1 t; push! 1 dahan", src: "sacred", range: 2 },
    { id: "flames-fury", name: "Flame's Fury", set: "Promo", deck: "heart-of-the-wildfire", cost: 0, speed: "fast", elements: ["sun", "fire", "plant"], target: "spirit", fx: "energy 1; boost 1" },
    { id: "threatening-flames", name: "Threatening Flames", set: "Promo", deck: "heart-of-the-wildfire", cost: 0, speed: "fast", elements: ["fire", "plant"], target: "blight inv", fx: "fear 2; push 1 per terror e/t", src: "presence", range: 0 },
    { id: "gift-of-the-primordial-deeps", name: "Gift of the Primordial Deeps", set: "Promo", deck: "serpent-slumbering-beneath-the-island", cost: 1, speed: "fast", elements: ["moon", "earth"], target: "another", fx: "gain minor 1; element moon 1; element earth 1" },
    { id: "gift-of-flowing-power", name: "Gift of Flowing Power", set: "Promo", deck: "serpent-slumbering-beneath-the-island", cost: 1, speed: "fast", elements: ["fire", "water"], target: "another", fx: "energy 1; element fire 1; element water 1" },
    { id: "absorb-essence", name: "Absorb Essence", set: "Promo", deck: "serpent-slumbering-beneath-the-island", cost: 2, speed: "fast", elements: ["moon", "fire", "water", "earth"], target: "another", fx: "energy me 3; sacrifice-target 1; resource me 1; element any 1; energy 1" },
    { id: "elemental-aegis", name: "Elemental Aegis", set: "Promo", deck: "serpent-slumbering-beneath-the-island", cost: 1, speed: "fast", elements: ["fire", "water", "earth"], target: "any", fx: "defend 2; defend 1 per resource; each-adjacent { defend 2; defend 1 per resource }", src: "presence", range: 0 },
    { id: "forests-of-living-obsidian", name: "Forests of Living Obsidian", set: "Jagged Earth", deck: "major", cost: 4, speed: "slow", elements: ["sun", "fire", "earth", "plant"], target: "any", fx: "add 1 badlands; push! all dahan; if sacred { each 2 } else { each 1 }; if 2 sun 3 fire 3 earth { again 1 }", src: "presence", range: 0, note: "the origin land counts as sacred when the target is" },
    { id: "infestation-of-venomous-spiders", name: "Infestation of Venomous Spiders", set: "Jagged Earth", deck: "major", cost: 4, speed: "fast", elements: ["air", "earth", "plant", "animal"], target: "inv", fx: "add 1 beasts; gather 1 beasts; fear 1 per beasts max 4; skip any per beasts; if 2 air 2 earth 3 animal { damage 4 }", src: "sacred", range: 2 },
    { id: "dream-of-the-untouched-land", name: "Dream of the Untouched Land", set: "Jagged Earth", deck: "major", cost: 6, speed: "fast", elements: ["moon", "water", "earth", "plant", "animal"], target: "any", fx: "remove 3 blight; choose { remove 1 c | remove 1 t; remove 1 e | remove 3 e }; if 3 moon 2 water 3 earth 2 plant { any 2 { add 1 beasts; add 1 wilds; add 1 badlands }; place 9; place 9 }", src: "sacred", range: 1, note: "no new board: the tokens and presence are added to the island" },
    { id: "angry-bears", name: "Angry Bears", set: "Jagged Earth", deck: "major", cost: 3, speed: "slow", elements: ["sun", "fire", "animal"], target: "any", fx: "fear 2; damage 2; if beasts { damage 2; push 1 beasts } else { add 1 beasts }; if 2 fire 3 animal { adjacent 1 { if beasts { fear 1; destroy 1 e/t } } }", src: "presence", range: 0 },
    { id: "focus-the-lands-anguish", name: "Focus the Land's Anguish", set: "Jagged Earth", deck: "major", cost: 5, speed: "slow", elements: ["sun"], target: "any", fx: "gather 5 blight; if 3 sun { damage 2 per blight } else { damage 1 per blight }; if kills>=2 { fear 5 }", src: "presence", range: 1, note: "the fear bonus needs two kills of any kind" },
    { id: "vanish-softly-away-forgotten-by-all", name: "Vanish Softly Away, Forgotten by All", set: "Jagged Earth", deck: "major", cost: 3, speed: "slow", elements: ["moon", "air"], target: "any", fx: "choose { remove 1 inv; remove 1 e/t | remove 2 t }; if 3 moon 3 air { any 2 { if inv>=4 { remove 1 inv } } }", src: "presence", range: 2 },
    { id: "unleash-a-torrent-of-the-selfs-own-essence", name: "Unleash a Torrent of the Self's Own Essence", set: "Jagged Earth", deck: "major", cost: 2, speed: "fast", elements: ["sun", "moon", "fire", "water"], target: "self", fx: "if 2 sun 3 fire { energy 4; own 1 { choose { damage 2 | pay 2 { damage 4 } | pay 5 { damage 7 } } } } else { choose { energy 4 | own 1 { choose { pay 2 { damage 2 } | pay 4 { damage 4 } | pay 7 { damage 7 } } } } }" },
    { id: "bargains-of-power-and-protection", name: "Bargains of Power and Protection", set: "Jagged Earth", deck: "major", cost: 2, speed: "fast", elements: ["sun", "water", "earth", "animal"], target: "dahan", fx: "each-own { defend 1 per dahan }; worth 60", src: "presence", range: 0, note: "lasts one turn; the permanent bargain is not modelled" },
    { id: "transform-to-a-murderous-darkness", name: "Transform to a Murderous Darkness", set: "Jagged Earth", deck: "major", cost: 6, speed: "slow", elements: ["moon", "fire", "air", "water", "plant"], target: "spirit", fx: "own 1 { if sacred { fear 3; damage 3 per presence; add 1 per presence badlands; sacrifice 1 per presence } }; if 3 moon 2 fire 2 air { any 2 { damage 1 } }" },
    { id: "settle-into-hunting-grounds", name: "Settle Into Hunting-Grounds", set: "Jagged Earth", deck: "major", cost: 3, speed: "fast", elements: ["moon", "fire", "plant", "animal"], target: "self", fx: "each-own { add 1 beasts }; if 2 plant 3 animal { own 1 { fear 2; damage 2 } }", note: "simplified to a beasts token in each of your lands" },
    { id: "walls-of-rock-and-thorn", name: "Walls of Rock and Thorn", set: "Jagged Earth", deck: "major", cost: 4, speed: "fast", elements: ["sun", "earth", "plant"], target: "mountain/jungle", fx: "damage 2; defend 8; add 1 wilds; isolate; if 2 earth 2 plant { damage 2; defend 2; add 1 badlands }", src: "sacred", range: 2 },
    { id: "voice-of-command", name: "Voice of Command", set: "Jagged Earth", deck: "major", cost: 3, speed: "fast", elements: ["sun", "air"], target: "dahan", fx: "if 3 sun 2 air { gather 2 e/t/dahan }; damage 1 per dahan to t/c; damage 1 per explorer to t/c; defend 2; weaken 2", src: "sacred", range: 1 },
    { id: "irresistible-call", name: "Irresistible Call", set: "Jagged Earth", deck: "major", cost: 6, speed: "fast", elements: ["sun", "air", "plant"], target: "inland", fx: "gather! 5 t; gather! 5 dahan; gather! 5 beasts; gather! 15 e; if 2 sun 3 air 2 plant { skip all; isolate }", src: "sacred", range: 2 },
    { id: "the-wounded-wild-turns-on-its-assailants", name: "The Wounded Wild Turns on its Assailants", set: "Jagged Earth", deck: "major", cost: 4, speed: "slow", elements: ["fire", "plant", "animal"], target: "blight", fx: "add 2 badlands; gather 2 beasts; damage 1 per blight; damage 1 per beasts; damage 1 per wilds; if 2 fire 3 plant 2 animal { fear 2 per kills max 8 }", src: "presence", range: 1 },
    { id: "draw-towards-a-consuming-void", name: "Draw Towards a Consuming Void", set: "Jagged Earth", deck: "major", cost: 8, speed: "slow", elements: [], target: "any", fx: "each-adjacent { push 1 e; push 1 t; push 1 c }; gather! 3 e; gather! 3 t; gather! 3 c; gather! 3 dahan; gather! 2 beasts; fear 4; damage 15; dahan-damage 5; sacrifice 1; destroy 2 beasts", src: "presence", range: 0, note: "the only-card repeat is not modelled" },
    { id: "storm-swath", name: "Storm-Swath", set: "Jagged Earth", deck: "major", cost: 3, speed: "slow", elements: ["fire", "air", "water"], target: "any", fx: "fear 2; each 1; origin { each 1 }; if 2 fire 3 air 2 water { fear 1; adjacent 1 { each 1; destroy 1 t }; destroy 1 t; origin { destroy 1 t } }", src: "sacred", range: 1, far: "2 fire 3 air 2 water" },
    { id: "spill-bitterness-into-the-earth", name: "Spill Bitterness into the Earth", set: "Jagged Earth", deck: "major", cost: 5, speed: "fast", elements: ["fire", "water", "earth"], target: "any", fx: "damage 6; add 2 badlands; add 1 blight; adjacent 3 { if blight { choose { add 1 badlands | add 1 strife } } }; if 3 fire 3 water { adjacent 3 { each 1 } }", src: "presence", range: 0 },
    { id: "utter-a-curse-of-dread-and-bone", name: "Utter a Curse of Dread and Bone", set: "Jagged Earth", deck: "major", cost: 4, speed: "slow", elements: ["moon", "animal"], target: "any", fx: "add 1 per 2 near-blight max 2 strife; add 1 per 2 near-blight max 2 badlands; add 1 per 3 near-blight max 1 disease; fear 2; damage 1; if 3 moon 2 animal { adjacent 1 { add 1 badlands; add 1 disease; add 1 strife; damage 1 } }", src: "sacred", range: 1, note: "tokens are split evenly between types" },
    { id: "sleep-and-never-waken", name: "Sleep and Never Waken", set: "Jagged Earth", deck: "major", cost: 3, speed: "fast", elements: ["moon", "air", "earth", "animal"], target: "any", fx: "skip all; remove 2 e; fear 1; if 3 moon 2 air 2 animal { own 3 { remove 2 e } }", src: "presence", range: 2, from: "sands" },
    { id: "weave-together-the-fabric-of-place", name: "Weave Together the Fabric of Place", set: "Jagged Earth", deck: "major", cost: 4, speed: "fast", elements: ["sun", "moon", "air", "water", "earth"], target: "any", fx: "adjacent 1 { push all e/t/c/dahan }; if 4 air { isolate; if inv { fear 2; remove 2 inv } }", src: "sacred", range: 1, note: "joining two lands is played as merging their pieces" },
    { id: "trees-radiate-celestial-brilliance", name: "Trees Radiate Celestial Brilliance", set: "Jagged Earth", deck: "major", cost: 3, speed: "fast", elements: ["sun", "moon", "plant"], target: "jungle !blight", fx: "fear 3; defend 6; skip build 1; if 3 sun 2 moon 2 plant { damage 1 per sun }", src: "presence", range: 1 },
    { id: "thickets-erupt-with-every-touch-of-breeze", name: "Thickets Erupt with Every Touch of Breeze", set: "Jagged Earth", deck: "major", cost: 3, speed: "fast", elements: ["air", "plant"], target: "inland", fx: "if 3 plant { fear 1; damage 4 } else { damage 2 }; choose { add 3 wilds | remove 1 blight }", src: "sacred", range: 2 },
    { id: "melt-earth-into-quicksand", name: "Melt Earth into Quicksand", set: "Jagged Earth", deck: "major", cost: 4, speed: "fast", elements: ["moon", "water", "earth"], target: "sands/wetland", fx: "fear 1; damage 2; isolate; if 2 moon 4 water 2 earth { damage 4; add 1 badlands; add 1 wilds }", src: "presence", range: 1 },
    { id: "hazards-spread-across-the-island", name: "Hazards Spread Across The Island", set: "Jagged Earth", deck: "minor", cost: 0, speed: "fast", elements: ["fire", "air", "earth", "plant"], target: "any", fx: "choose { if near beasts { add 1 beasts } | if near wilds { add 1 wilds } | if near badlands { add 1 badlands } | if near strife { add 1 strife } | if near disease { pay 1 { add 1 disease } } }", src: "sacred", range: 2 },
    { id: "bats-scout-for-raids-by-darkness", name: "Bats Scout For Raids By Darkness", set: "Jagged Earth", deck: "minor", cost: 1, speed: "slow", elements: ["moon", "air", "animal"], target: "any", fx: "choose { damage 1 per dahan to t/c | fear 1; gather 2 dahan }", src: "presence", range: 2 },
    { id: "birds-cry-warning", name: "Birds Cry Warning", set: "Jagged Earth", deck: "minor", cost: 1, speed: "fast", elements: ["sun", "air", "animal"], target: "dahan", fx: "choose { guard 2 | push 3 dahan }", src: "presence", range: 3 },
    { id: "blood-draws-predators", name: "Blood Draws Predators", set: "Jagged Earth", deck: "minor", cost: 1, speed: "fast", elements: ["sun", "fire", "water", "animal"], target: "any", fx: "add 1 beasts; damage 1 per beasts max 3", src: "presence", range: 1, note: "resolves at once instead of after the next kill" },
    { id: "carapaced-land", name: "Carapaced Land", set: "Jagged Earth", deck: "minor", cost: 0, speed: "fast", elements: ["earth", "plant", "animal"], target: "any", fx: "defend 3; if 2 earth { defend 3 }", src: "presence", range: 0 },
    { id: "call-to-guard", name: "Call To Guard", set: "Jagged Earth", deck: "minor", cost: 0, speed: "fast", elements: ["sun", "air", "earth"], target: "any", fx: "gather 1 dahan; choose { defend 1 per dahan | if dahan { skip explore } }", src: "presence", range: 1 },
    { id: "desiccating-winds", name: "Desiccating Winds", set: "Jagged Earth", deck: "minor", cost: 1, speed: "slow", elements: ["fire", "air", "earth"], target: "mountain/sands", fx: "if badlands { damage 1 }; add 1 badlands", src: "sacred", range: 1 },
    { id: "dry-wood-explodes-in-smoldering-splinters", name: "Dry Wood Explodes In Smoldering Splinters", set: "Jagged Earth", deck: "minor", cost: 1, speed: "slow", elements: ["fire", "air", "plant"], target: "jungle/mountain/sands", fx: "fear 2; damage 1", src: "presence", range: 0, note: "always slow" },
    { id: "gift-of-natures-connection", name: "Gift of Nature's Connection", set: "Jagged Earth", deck: "minor", cost: 0, speed: "fast", elements: [], target: "spirit", fx: "choose { energy 2 | element any 2 }" },
    { id: "entrap-the-forces-of-corruption", name: "Entrap The Forces Of Corruption", set: "Jagged Earth", deck: "minor", cost: 1, speed: "fast", elements: ["earth", "plant", "animal"], target: "any", fx: "gather 1 blight; isolate; no-cascade", src: "presence", range: 1 },
    { id: "domesticated-animals-go-berserk", name: "Domesticated Animals Go Berserk", set: "Jagged Earth", deck: "minor", cost: 1, speed: "fast", elements: ["moon", "fire", "animal"], target: "t/c", fx: "fear 1; defend 5; if 3 moon { add 1 beasts }", src: "presence", range: 0 },
    { id: "dire-metamorphosis", name: "Dire Metamorphosis", set: "Jagged Earth", deck: "minor", cost: 1, speed: "slow", elements: ["moon", "air", "earth", "animal"], target: "any", fx: "fear 1; damage 1; dahan-damage 1; add 1 badlands; add 1 beasts; add 1 disease; add 1 strife; add 1 wilds; add 1 blight", src: "presence", range: 1 },
    { id: "skies-herald-the-season-of-return", name: "Skies Herald The Season Of Return", set: "Jagged Earth", deck: "minor", cost: 1, speed: "fast", elements: ["sun", "moon", "plant", "animal"], target: "any", fx: "restore 1; gather 2 dahan; push 1 blight", src: "presence", range: 1 },
    { id: "gift-of-twinned-days", name: "Gift of Twinned Days", set: "Jagged Earth", deck: "minor", cost: 1, speed: "fast", elements: ["sun", "moon"], target: "another", fx: "repeat-gift 1 cap 3" },
    { id: "haunted-by-primal-memories", name: "Haunted By Primal Memories", set: "Jagged Earth", deck: "minor", cost: 1, speed: "fast", elements: ["moon", "air"], target: "inv", fx: "fear 1; defend 3; if beasts { fear 2 }", src: "sacred", range: 2 },
    { id: "like-calls-to-like", name: "Like Calls to Like", set: "Jagged Earth", deck: "minor", cost: 1, speed: "slow", elements: ["sun", "water", "plant"], target: "any", fx: "if e { gather 1 e }; if t { gather 1 t }; if dahan { gather 1 dahan }; if blight { gather 1 blight }; if beasts { gather 1 beasts }", src: "presence", range: 1 },
    { id: "unquenchable-flames", name: "Unquenchable Flames", set: "Jagged Earth", deck: "minor", cost: 1, speed: "slow", elements: ["moon", "fire", "earth"], target: "any", fx: "fear 1; damage 1 to t/c; no-heal; if 2 fire { add 1 badlands }", src: "sacred", range: 2 },
    { id: "mesmerized-tranquility", name: "Mesmerized Tranquility", set: "Jagged Earth", deck: "minor", cost: 0, speed: "fast", elements: ["water", "earth", "animal"], target: "any", fx: "isolate; defend 1 per inv", src: "presence", range: 0 },
    { id: "territorial-strife", name: "Territorial Strife", set: "Jagged Earth", deck: "minor", cost: 0, speed: "slow", elements: ["sun", "fire", "animal"], target: "c", fx: "choose { damage 3 to e/t | add 1 strife }", src: "presence", range: 1 },
    { id: "renewing-boon", name: "Renewing Boon", set: "Jagged Earth", deck: "minor", cost: 1, speed: "slow", elements: ["sun", "earth", "plant"], target: "another", fx: "own 1 { remove 1 blight; restore 1 }", note: "your own presence is not required there" },
    { id: "scream-disease-into-the-wind", name: "Scream Disease Into The Wind", set: "Jagged Earth", deck: "minor", cost: 1, speed: "fast", elements: ["air", "water", "animal"], target: "another", fx: "range 1; own 1 { add 1 disease }" },
    { id: "sear-anger-into-the-wild-lands", name: "Sear Anger Into The Wild Lands", set: "Jagged Earth", deck: "minor", cost: 0, speed: "slow", elements: ["sun", "fire", "plant"], target: "any", fx: "choose { add 1 badlands | if wilds { if inv { fear 1; damage 1 } } }", src: "presence", range: 1 },
    { id: "set-them-on-an-ever-twisting-trail", name: "Set Them On An Ever-Twisting Trail", set: "Jagged Earth", deck: "minor", cost: 1, speed: "fast", elements: ["air", "plant", "animal"], target: "any", fx: "choose { gather 1 e | push 1 e }; isolate", src: "sacred", range: 1 },
    { id: "strong-and-constant-currents", name: "Strong And Constant Currents", set: "Jagged Earth", deck: "minor", cost: 0, speed: "fast", elements: ["sun", "water", "earth"], target: "coast", fx: "if 2 water { push 1 e/t; push 2 dahan } else { choose { push 1 e/t | push 2 dahan } }", src: "presence", range: 0, note: "pushes may leave the coast" },
    { id: "sucking-ooze", name: "Sucking Ooze", set: "Jagged Earth", deck: "minor", cost: 0, speed: "fast", elements: ["moon", "water", "earth"], target: "sands/wetland", fx: "if inv { fear 2 }; isolate", src: "presence", range: 1 },
    { id: "sunsets-fire-flows-across-the-land", name: "Sunset's Fire Flows Across The Land", set: "Jagged Earth", deck: "minor", cost: 1, speed: "slow", elements: ["sun", "moon", "fire", "water"], target: "any", fx: "fear 1; damage 1; pay 1 { adjacent 1 { damage 1 } }", src: "sacred", range: 1 },
    { id: "terror-turns-to-madness", name: "Terror Turns To Madness", set: "Jagged Earth", deck: "minor", cost: 0, speed: "slow", elements: ["moon", "air", "water"], target: "inv", fx: "if terror<=1 { fear 3 } else { if terror<=2 { choose { fear 2 | add 1 strife } } else { add 1 strife } }", src: "presence", range: 2 },
    { id: "the-shore-seethes-with-hatred", name: "The Shore Seethes With Hatred", set: "Jagged Earth", deck: "minor", cost: 1, speed: "slow", elements: ["fire", "water", "earth", "plant"], target: "coast", fx: "fear 1; add 1 badlands; add 1 wilds", src: "presence", range: 1 },
    { id: "thriving-chokefungus", name: "Thriving Chokefungus", set: "Jagged Earth", deck: "minor", cost: 1, speed: "slow", elements: ["moon", "water", "plant"], target: "jungle/wetland", fx: "add 1 disease; add 1 badlands", src: "sacred", range: 1 },
    { id: "treacherous-waterways", name: "Treacherous Waterways", set: "Jagged Earth", deck: "minor", cost: 0, speed: "fast", elements: ["fire", "water", "earth"], target: "mountain/wetland", fx: "choose { add 1 wilds | push 1 e }", src: "presence", range: 1 },
    { id: "flow-downriver-blow-downwind", name: "Flow Downriver, Blow Downwind", set: "Jagged Earth", deck: "minor", cost: 0, speed: "slow", elements: ["air", "water", "plant"], target: "any", fx: "push 1 blight/e/t", src: "sacred", range: 2 },
    { id: "weep-for-what-is-lost", name: "Weep For What Is Lost", set: "Jagged Earth", deck: "minor", cost: 0, speed: "slow", elements: ["fire", "water", "animal"], target: "blight", fx: "fear 1 per types; push 1 per blight e/t", src: "presence", range: 1 },
    { id: "favor-of-the-sun-and-star-lit-dark", name: "Favor Of The Sun And Star-Lit Dark", set: "Jagged Earth", deck: "minor", cost: 1, speed: "fast", elements: ["sun", "moon", "plant"], target: "any", fx: "defend 4; push 1 blight; if 2 sun { fear 1 }", src: "sacred", range: 1 },
    { id: "unexpected-tigers", name: "Unexpected Tigers", set: "Jagged Earth", deck: "grinning-trickster-stirs-up-trouble", cost: 0, speed: "slow", elements: ["moon", "fire", "animal"], target: "any", fx: "if inv { fear 1 }; if near beasts { gather 1 beasts; push 1 e } else { add 1 beasts }", src: "presence", range: 1 },
    { id: "impersonate-authority", name: "Impersonate Authority", set: "Jagged Earth", deck: "grinning-trickster-stirs-up-trouble", cost: 0, speed: "slow", elements: ["sun", "air", "animal"], target: "any", fx: "add 1 strife", src: "presence", range: 1 },
    { id: "incite-the-mob", name: "Incite the Mob", set: "Jagged Earth", deck: "grinning-trickster-stirs-up-trouble", cost: 1, speed: "slow", elements: ["moon", "fire", "air", "animal"], target: "inv", fx: "brawl 1; fear 1 per kills", src: "presence", range: 1 },
    { id: "overenthusiastic-arson", name: "Overenthusiastic Arson", set: "Jagged Earth", deck: "grinning-trickster-stirs-up-trouble", cost: 1, speed: "fast", elements: ["fire", "air"], target: "any", fx: "destroy 1 t; random { worth 0 | worth 0 | fear 1; damage 2; add 1 blight }", src: "presence", range: 1, note: "the discard gamble is one of three fixed outcomes" },
    { id: "rain-of-ash", name: "Rain of Ash", set: "Jagged Earth", deck: "volcano-looming-high", cost: 2, speed: "slow", elements: ["fire", "air", "earth"], target: "any", fx: "if inv { fear 2 }; push! 2 dahan; push 2 e/t", src: "presence", range: 1 },
    { id: "lava-flows", name: "Lava Flows", set: "Jagged Earth", deck: "volcano-looming-high", cost: 1, speed: "slow", elements: ["fire", "earth"], target: "any", fx: "choose { add 1 badlands; add 1 wilds | damage 1 }", src: "presence", range: 1 },
    { id: "exaltation-of-molten-stone", name: "Exaltation of Molten Stone", set: "Jagged Earth", deck: "volcano-looming-high", cost: 1, speed: "fast", elements: ["moon", "fire", "earth"], target: "another", fx: "energy 2; energy me 1; range 1", note: "energy split assumes about 3 fire" },
    { id: "pyroclastic-bombardment", name: "Pyroclastic Bombardment", set: "Jagged Earth", deck: "volcano-looming-high", cost: 3, speed: "fast", elements: ["fire", "air", "earth"], target: "any", fx: "each 1 to t/c; damage 1; dahan-damage 1 per dahan; dahan-damage 1", src: "sacred", range: 2 },
    { id: "dissolving-vapors", name: "Dissolving Vapors", set: "Jagged Earth", deck: "shroud-of-silent-mist", cost: 2, speed: "slow", elements: ["air", "water"], target: "any", fx: "fear 1; each 1; dahan-damage 1 per dahan", src: "presence", range: 0 },
    { id: "the-fog-closes-in", name: "The Fog Closes In", set: "Jagged Earth", deck: "shroud-of-silent-mist", cost: 1, speed: "slow", elements: ["moon", "air", "water"], target: "any", fx: "damage 1 per near-presence; push! 2 dahan", src: "presence", range: 0 },
    { id: "unnerving-pall", name: "Unnerving Pall", set: "Jagged Earth", deck: "shroud-of-silent-mist", cost: 1, speed: "fast", elements: ["moon", "air", "animal"], target: "inv", fx: "fear 1; choose { weaken 3 | defend 1 per presence }", src: "presence", range: 0 },
    { id: "flowing-and-silent-forms-dart-by", name: "Flowing and Silent Forms Dart By", set: "Jagged Earth", deck: "shroud-of-silent-mist", cost: 0, speed: "fast", elements: ["moon", "air", "water"], target: "any", fx: "if inv { fear 2 }; worth 20", src: "presence", range: 0, note: "moving presence out of danger is not modelled" },
    { id: "fiery-vengeance", name: "Fiery Vengeance", set: "Jagged Earth", deck: "vengeance-as-a-burning-plague", cost: 0, speed: "fast", elements: ["sun", "fire"], target: "spirit", fx: "if lost>=1 { own 1 { fear 1; damage 1 } }", note: "the destroyed presence is not spent" },
    { id: "plaguebearers", name: "Plaguebearers", set: "Jagged Earth", deck: "vengeance-as-a-burning-plague", cost: 1, speed: "slow", elements: ["fire", "water", "animal"], target: "disease", fx: "if inv { fear 1 }; push 2 per disease e/t/dahan", src: "presence", range: 2 },
    { id: "fetid-breath-spreads-infection", name: "Fetid Breath Spreads Infection", set: "Jagged Earth", deck: "vengeance-as-a-burning-plague", cost: 2, speed: "slow", elements: ["air", "water", "animal"], target: "inv", fx: "fear 1; add 1 disease", src: "presence", range: 1 },
    { id: "strike-low-with-sudden-fevers", name: "Strike Low with Sudden Fevers", set: "Jagged Earth", deck: "vengeance-as-a-burning-plague", cost: 2, speed: "fast", elements: ["fire", "air", "earth", "animal"], target: "disease", fx: "fear 1; skip ravage", src: "presence", range: 1 },
    { id: "absolute-stasis", name: "Absolute Stasis", set: "Jagged Earth", deck: "fractured-days-split-the-sky", cost: 1, speed: "fast", elements: ["sun", "air", "earth"], target: "any", fx: "if resource>=1 { resource -1; skip all; isolate; no-blight }", src: "sacred", range: 2 },
    { id: "pour-time-sideways", name: "Pour Time Sideways", set: "Jagged Earth", deck: "fractured-days-split-the-sky", cost: 1, speed: "fast", elements: ["moon", "air", "water"], target: "self", fx: "if resource>=3 { resource -3; any 2 { skip any } }", note: "skips two invader actions instead of shifting them between boards" },
    { id: "the-past-returns-again", name: "The Past Returns Again", set: "Jagged Earth", deck: "fractured-days-split-the-sky", cost: 0, speed: "fast", elements: ["sun", "moon"], target: "any", fx: "if resource>=1 { resource -1; pay 1 { any 1 { skip explore } } }", src: "presence", range: 9, note: "swapping invader cards is played as stopping one explore" },
    { id: "blur-the-arc-of-years", name: "Blur the Arc of Years", set: "Jagged Earth", deck: "fractured-days-split-the-sky", cost: 1, speed: "fast", elements: ["sun", "moon", "air"], target: "any", fx: "if inv { build; ravage } else { if dahan { add 1 dahan } else { remove 1 blight } }; push 2 dahan", src: "presence", range: 1 },
    { id: "boon-of-ancient-memories", name: "Boon of Ancient Memories", set: "Jagged Earth", deck: "shifting-memory-of-ages", cost: 1, speed: "slow", elements: ["moon", "water", "earth", "plant"], target: "spirit", fx: "if self { gain minor 1 } else { gain 1 }" },
    { id: "elemental-teachings", name: "Elemental Teachings", set: "Jagged Earth", deck: "shifting-memory-of-ages", cost: 0, speed: "fast", elements: ["moon", "air", "earth"], target: "spirit", fx: "resource me 1; element any 2; resource me -1" },
    { id: "share-secrets-of-survival", name: "Share Secrets of Survival", set: "Jagged Earth", deck: "shifting-memory-of-ages", cost: 0, speed: "fast", elements: ["sun", "air", "earth"], target: "any", fx: "if 3 air { guard 2; gather 2 dahan } else { choose { guard 2 | gather 2 dahan } }", src: "sacred", range: 1 },
    { id: "study-the-invaders-fears", name: "Study the Invaders' Fears", set: "Jagged Earth", deck: "shifting-memory-of-ages", cost: 0, speed: "fast", elements: ["moon", "air", "animal"], target: "t/c", fx: "fear 2", src: "presence", range: 0 },
    { id: "boon-of-reimagining", name: "Boon of Reimagining", set: "Jagged Earth", deck: "starlight-seeks-its-form", cost: 1, speed: "slow", elements: ["moon"], target: "spirit", fx: "gain minor 2; forget; if !self { energy 1 }" },
    { id: "gather-the-scattered-light-of-stars", name: "Gather the Scattered Light of Stars", set: "Jagged Earth", deck: "starlight-seeks-its-form", cost: 0, speed: "slow", elements: ["moon"], target: "self", fx: "reclaim 2" },
    { id: "shape-the-self-anew", name: "Shape the Self Anew", set: "Jagged Earth", deck: "starlight-seeks-its-form", cost: 0, speed: "slow", elements: ["moon"], target: "self", fx: "if 4 moon { gain major 1 } else { gain minor 1 }" },
    { id: "peace-of-the-nighttime-sky", name: "Peace of the Nighttime Sky", set: "Jagged Earth", deck: "starlight-seeks-its-form", cost: 1, speed: "fast", elements: ["moon"], target: "any", fx: "if terror<=1 { skip ravage }", src: "sacred", range: 1 },
    { id: "scarred-and-stony-land", name: "Scarred and Stony Land", set: "Jagged Earth", deck: "stones-unyielding-defiance", cost: 2, speed: "slow", elements: ["moon", "earth"], target: "blight", fx: "damage 2; add 1 badlands; remove 1 blight; pool -1", src: "sacred", range: 1 },
    { id: "plows-shatter-on-rocky-ground", name: "Plows Shatter on Rocky Ground", set: "Jagged Earth", deck: "stones-unyielding-defiance", cost: 2, speed: "slow", elements: ["earth"], target: "any", fx: "choose { each 1 to t/c; push 1 t | destroy 1 t }", src: "presence", range: 1 },
    { id: "jagged-shards-push-from-the-earth", name: "Jagged Shards Push from the Earth", set: "Jagged Earth", deck: "stones-unyielding-defiance", cost: 0, speed: "slow", elements: ["fire", "earth"], target: "any", fx: "add 1 badlands; push 2 dahan", src: "presence", range: 1 },
    { id: "stubborn-solidity", name: "Stubborn Solidity", set: "Jagged Earth", deck: "stones-unyielding-defiance", cost: 1, speed: "fast", elements: ["sun", "earth", "animal"], target: "any", fx: "defend 1 per dahan; safe", src: "presence", range: 1 },
    { id: "perils-of-the-deepest-island", name: "Perils of the Deepest Island", set: "Jagged Earth", deck: "lure-of-the-deep-wilderness", cost: 1, speed: "slow", elements: ["moon", "plant", "animal"], target: "inland", fx: "fear 1; add 1 badlands; add 1 beasts; push 2 dahan", src: "presence", range: 0 },
    { id: "softly-beckon-ever-inward", name: "Softly Beckon Ever Inward", set: "Jagged Earth", deck: "lure-of-the-deep-wilderness", cost: 2, speed: "slow", elements: ["moon", "air"], target: "inland", fx: "gather 2 e; gather 2 t; gather 2 beasts; gather 2 dahan", src: "presence", range: 0 },
    { id: "gift-of-the-untamed-wild", name: "Gift of the Untamed Wild", set: "Jagged Earth", deck: "lure-of-the-deep-wilderness", cost: 0, speed: "slow", elements: ["moon", "fire", "air", "plant"], target: "spirit", fx: "own 1 { add 1 wilds }" },
    { id: "swallowed-by-the-wilderness", name: "Swallowed by the Wilderness", set: "Jagged Earth", deck: "lure-of-the-deep-wilderness", cost: 1, speed: "fast", elements: ["fire", "air", "plant", "animal"], target: "inland", fx: "fear 2; damage 1 per tokens max 5", src: "presence", range: 0 },
    { id: "pursue-with-scratches-pecks-and-stings", name: "Pursue with Scratches, Pecks, and Stings", set: "Jagged Earth", deck: "many-minds-move-as-one", cost: 0, speed: "fast", elements: ["sun", "fire", "air", "animal"], target: "beasts", fx: "fear 1; if beasts>=4 { push 3 e/t } else { if beasts>=3 { push 2 e/t } else { if beasts>=2 { push 1 e/t } } }", src: "presence", range: 2 },
    { id: "a-dreadful-tide-of-scurrying-flesh", name: "A Dreadful Tide of Scurrying Flesh", set: "Jagged Earth", deck: "many-minds-move-as-one", cost: 0, speed: "fast", elements: ["moon", "air", "water", "animal"], target: "beasts>=2", fx: "if beasts>=4 { remove 2 beasts; fear 4; skip any 2 } else { if beasts>=2 { remove 1 beasts; fear 2; skip any } }", src: "sacred", range: 1 },
    { id: "boon-of-swarming-bedevilment", name: "Boon of Swarming Bedevilment", set: "Jagged Earth", deck: "many-minds-move-as-one", cost: 0, speed: "fast", elements: ["air", "water", "animal"], target: "another", fx: "each-own { defend 1 per presence }; drift 1" },
    { id: "guide-the-way-on-feathered-wings", name: "Guide the Way on Feathered Wings", set: "Jagged Earth", deck: "many-minds-move-as-one", cost: 0, speed: "fast", elements: ["sun", "air", "animal"], target: "any", fx: "push 1 beasts; push 2 dahan", src: "presence", range: 1 },
    { id: "ever-multiplying-swarm", name: "Ever-Multiplying Swarm", set: "Jagged Earth", deck: "many-minds-move-as-one", cost: 1, speed: "slow", elements: ["fire", "earth", "animal"], target: "any", fx: "add 2 beasts", src: "presence", range: 0 },
    { id: "foundations-sink-into-mud", name: "Foundations Sink into Mud", set: "Promo2", deck: "downpour-drenches-the-world", cost: 1, speed: "slow", elements: ["water", "earth"], target: "any", fx: "if wetland { choose { damage 2 to t | each 1 to t/c } } else { damage 2 to t }", src: "presence", range: 0 },
    { id: "gift-of-abundance", name: "Gift of Abundance", set: "Promo2", deck: "downpour-drenches-the-world", cost: 1, speed: "fast", elements: ["sun", "air", "water", "plant"], target: "another", fx: "choose { energy 2 | repeat-gift 1 cap 3 }; own 1 { if wetland { restore 1 } }" },
    { id: "unbearable-deluge", name: "Unbearable Deluge", set: "Promo2", deck: "downpour-drenches-the-world", cost: 0, speed: "fast", elements: ["air", "water", "earth"], target: "any", fx: "fear 1; push! 2 dahan; defend 3; if wetland { isolate }", src: "presence", range: 0 },
    { id: "dark-skies-loose-a-stinging-rain", name: "Dark Skies Loose a Stinging Rain", set: "Promo2", deck: "downpour-drenches-the-world", cost: 1, speed: "fast", elements: ["moon", "air", "water"], target: "any", fx: "isolate; push 1 e; push 2 dahan", src: "presence", range: 1, from: "wetland" },
    { id: "travelers-boon", name: "Traveler's Boon", set: "Promo2", deck: "finder-of-paths-unseen", cost: 0, speed: "fast", elements: ["moon", "air", "water"], target: "another", fx: "drift 3", note: "presence moves one land each and carries nothing" },
    { id: "offer-passage-between-worlds", name: "Offer Passage Between Worlds", set: "Promo2", deck: "finder-of-paths-unseen", cost: 1, speed: "fast", elements: ["sun", "moon", "air"], target: "any", fx: "choose { gather 4 dahan | push 4 dahan | guard 2 }", src: "presence", range: 1 },
    { id: "aid-from-the-spirit-speakers", name: "Aid from the Spirit-Speakers", set: "Promo2", deck: "finder-of-paths-unseen", cost: 2, speed: "fast", elements: ["sun", "fire", "air", "animal"], target: "any", fx: "push 1 per dahan e/t/c/beasts", src: "presence", range: 1 },
    { id: "paths-tied-by-nature", name: "Paths Tied by Nature", set: "Promo2", deck: "finder-of-paths-unseen", cost: 0, speed: "slow", elements: ["sun", "air", "earth", "plant"], target: "any", fx: "push 2 e/t/c/dahan/beasts", src: "presence", range: 1 },
    { id: "ways-of-shore-and-heartland", name: "Ways of Shore and Heartland", set: "Promo2", deck: "finder-of-paths-unseen", cost: 1, speed: "slow", elements: ["air", "water", "earth"], target: "any", fx: "push 2 e/t/c/dahan/beasts", src: "presence", range: 2 },
    { id: "a-circuitous-and-wending-journey", name: "A Circuitous and Wending Journey", set: "Promo2", deck: "finder-of-paths-unseen", cost: 0, speed: "slow", elements: ["moon", "air"], target: "any", fx: "push 1 per 2 inv e/t/c; push 1 per 2 dahan dahan", src: "presence", range: 0 },
    { id: "ferocious-rampage", name: "Ferocious Rampage", set: "HorizonsOfSpiritIsland", deck: "devouring-teeth-lurk-underfoot", cost: 2, speed: "slow", elements: ["fire", "animal"], target: "any", fx: "fear 1; damage 4 to e/t", src: "presence", range: 0 },
    { id: "gift-of-furious-might", name: "Gift of Furious Might", set: "HorizonsOfSpiritIsland", deck: "devouring-teeth-lurk-underfoot", cost: 1, speed: "fast", elements: ["moon", "fire", "animal"], target: "another", fx: "boost 3" },
    { id: "herd-towards-the-lurking-maw", name: "Herd Towards the Lurking Maw", set: "HorizonsOfSpiritIsland", deck: "devouring-teeth-lurk-underfoot", cost: 1, speed: "slow", elements: ["water", "earth", "animal"], target: "any", fx: "fear 1; gather 1 e/t", src: "presence", range: 0 },
    { id: "mark-territory-with-scars-and-teeth", name: "Mark Territory with Scars and Teeth", set: "HorizonsOfSpiritIsland", deck: "devouring-teeth-lurk-underfoot", cost: 2, speed: "fast", elements: ["sun", "earth", "animal"], target: "any", fx: "defend 9; if inv { fear 2 }; push! 2 dahan", src: "presence", range: 0 },
    { id: "boon-of-watchful-guarding", name: "Boon of Watchful Guarding", set: "HorizonsOfSpiritIsland", deck: "eyes-watch-from-the-trees", cost: 0, speed: "fast", elements: ["earth", "plant", "animal"], target: "spirit", fx: "own 1 { choose { defend 4 | pay 1 { defend 8 } } }" },
    { id: "eerie-noises-and-moving-trees", name: "Eerie Noises and Moving Trees", set: "HorizonsOfSpiritIsland", deck: "eyes-watch-from-the-trees", cost: 2, speed: "slow", elements: ["moon", "air", "plant"], target: "any", fx: "fear 2; push 2 e/t", src: "presence", range: 1 },
    { id: "mysterious-abductions", name: "Mysterious Abductions", set: "HorizonsOfSpiritIsland", deck: "eyes-watch-from-the-trees", cost: 1, speed: "fast", elements: ["moon", "fire", "plant"], target: "any", fx: "fear 1; damage 1", src: "presence", range: 0 },
    { id: "whispered-guidance-through-the-night", name: "Whispered Guidance Through the Night", set: "HorizonsOfSpiritIsland", deck: "eyes-watch-from-the-trees", cost: 0, speed: "slow", elements: ["moon", "air", "plant"], target: "any", fx: "gather 3 dahan; if dahan { if inv { fear 1 } }", src: "presence", range: 1, from: "jungle" },
    { id: "exaltation-of-tangled-growth", name: "Exaltation of Tangled Growth", set: "HorizonsOfSpiritIsland", deck: "fathomless-mud-of-the-swamp", cost: 0, speed: "slow", elements: ["water", "earth", "plant"], target: "another", fx: "pay 1 { gain 1 }" },
    { id: "foul-vapors-and-fetid-muck", name: "Foul Vapors and Fetid Muck", set: "HorizonsOfSpiritIsland", deck: "fathomless-mud-of-the-swamp", cost: 0, speed: "slow", elements: ["fire", "air", "water", "earth"], target: "inv", fx: "fear 1; push 2 e", src: "sacred", range: 2 },
    { id: "intractable-thickets-and-thorns", name: "Intractable Thickets and Thorns", set: "HorizonsOfSpiritIsland", deck: "fathomless-mud-of-the-swamp", cost: 2, speed: "fast", elements: ["moon", "water", "earth", "plant"], target: "any", fx: "fear 1; defend 5", src: "presence", range: 1 },
    { id: "open-shifting-waterways", name: "Open Shifting Waterways", set: "HorizonsOfSpiritIsland", deck: "fathomless-mud-of-the-swamp", cost: 1, speed: "slow", elements: ["moon", "water", "animal"], target: "any", fx: "gather 2 dahan; if dahan { if inv { fear 1; damage 1 } }", src: "presence", range: 1 },
    { id: "call-on-herders-for-aid", name: "Call on Herders for Aid", set: "HorizonsOfSpiritIsland", deck: "rising-heat-of-stone-and-sand", cost: 1, speed: "slow", elements: ["sun", "fire", "earth", "animal"], target: "any", fx: "gather 2 dahan; push 1 per dahan e/t", src: "presence", range: 2 },
    { id: "gift-of-searing-heat", name: "Gift of Searing Heat", set: "HorizonsOfSpiritIsland", deck: "rising-heat-of-stone-and-sand", cost: 0, speed: "fast", elements: ["sun", "fire", "air"], target: "another", fx: "choose { energy 2 | pay 1 { own 1 { damage 1 } } }" },
    { id: "stinging-sandstorm", name: "Stinging Sandstorm", set: "HorizonsOfSpiritIsland", deck: "rising-heat-of-stone-and-sand", cost: 1, speed: "slow", elements: ["fire", "air", "earth"], target: "any", fx: "gather 1 presence; fear 1; damage 1", src: "presence", range: 1 },
    { id: "sweltering-exhaustion", name: "Sweltering Exhaustion", set: "HorizonsOfSpiritIsland", deck: "rising-heat-of-stone-and-sand", cost: 2, speed: "fast", elements: ["fire", "air"], target: "any", fx: "fear 1; choose { skip ravage 1 | skip build 1 }", src: "sacred", range: 2 },
    { id: "gift-of-the-sunlit-air", name: "Gift of the Sunlit Air", set: "HorizonsOfSpiritIsland", deck: "sun-bright-whirlwind", cost: 0, speed: "fast", elements: ["sun", "fire", "air"], target: "spirit", fx: "range 1; if !self { energy 1 }" },
    { id: "gift-of-wind-sped-steps", name: "Gift of Wind-Sped Steps", set: "HorizonsOfSpiritIsland", deck: "sun-bright-whirlwind", cost: 1, speed: "fast", elements: ["sun", "air", "animal"], target: "spirit", fx: "fast 1; if !self { energy 1 }" },
    { id: "scatter-to-the-winds", name: "Scatter to the Winds", set: "HorizonsOfSpiritIsland", deck: "sun-bright-whirlwind", cost: 1, speed: "slow", elements: ["fire", "air", "water"], target: "any", fx: "push 5 e/t/dahan", src: "presence", range: 2 },
    { id: "tempest-of-leaves-and-branches", name: "Tempest of Leaves and Branches", set: "HorizonsOfSpiritIsland", deck: "sun-bright-whirlwind", cost: 2, speed: "fast", elements: ["sun", "air", "plant"], target: "any", fx: "damage 1 per inv max 5", src: "sacred", range: 1 },
    { id: "bargain-of-coursing-paths", name: "Bargain of Coursing Paths", set: "Nature Incarnate", deck: "major", cost: 2, speed: "fast", elements: ["moon", "air", "water", "earth"], target: "dahan>=2", fx: "skip build; skip explore; worth 60", src: "presence", range: 0, note: "lasts one turn; the permanent bargain is not modelled" },
    { id: "bombard-with-boulders-and-stinging-seeds", name: "Bombard with Boulders and Stinging Seeds", set: "Nature Incarnate", deck: "major", cost: 2, speed: "slow", elements: ["air", "earth", "plant"], target: "any", fx: "fear 1; damage 2; add 1 badlands; if 2 air 2 earth 3 plant { fear 1; damage 2; add 1 wilds }", src: "presence", range: 2, from: "mountain/jungle" },
    { id: "exaltation-of-the-incandescent-sky", name: "Exaltation of the Incandescent Sky", set: "Nature Incarnate", deck: "major", cost: 7, speed: "fast", elements: ["sun", "fire", "air", "water"], target: "another", fx: "fast 2; plays 1; own 1 { damage 3 }; if 3 sun 3 fire 4 air 2 water { any 4 { skip any }; fear 5 }", note: "you do not also get the effect" },
    { id: "flocking-red-talons", name: "Flocking Red-Talons", set: "Nature Incarnate", deck: "major", cost: 3, speed: "fast", elements: ["air", "water", "plant", "animal"], target: "any", fx: "add 1 beasts; gather 2 beasts; damage 1 per beasts; push 1 per beasts e/t; if 2 air 2 plant 3 animal { again 1 }", src: "presence", range: 3, from: "wetland" },
    { id: "fragments-of-yesteryear", name: "Fragments of Yesteryear", set: "Nature Incarnate", deck: "major", cost: 7, speed: "slow", elements: ["sun", "moon"], target: "any", fx: "remove all e; remove all t; remove all c; if 3 moon { remove all blight } else { remove all blight; add 1 dahan }", src: "presence", range: 0, note: "setup pieces are not re-added", hurry: "3 sun" },
    { id: "inspire-the-release-of-stolen-lands", name: "Inspire the Release of Stolen Lands", set: "Nature Incarnate", deck: "major", cost: 4, speed: "slow", elements: ["sun", "water", "plant", "animal"], target: "!blight", fx: "gather 3 dahan; remove 1 per dahan e/t; if dahan>=2 { remove 1 c }; if 3 sun 3 water 2 animal { if dahan { remove 1 blight }; adjacent 1 { remove 1 e; remove 1 t; remove 1 c } }", src: "presence", range: 2 },
    { id: "plague-ships-sail-to-distant-ports", name: "Plague Ships Sail to Distant Ports", set: "Nature Incarnate", deck: "major", cost: 4, speed: "fast", elements: ["fire", "air", "water", "animal"], target: "coast c", fx: "fear 1; any 4 { if coastal { add 1 disease } }; if 2 fire 2 water 2 animal { damage 3; add 1 disease }", src: "presence", range: 1, note: "removing fear cards is not modelled" },
    { id: "ravaged-undergrowth-slithers-back-to-life", name: "Ravaged Undergrowth Slithers Back to Life", set: "Nature Incarnate", deck: "major", cost: 3, speed: "slow", elements: ["water", "plant", "animal"], target: "blight", fx: "replace 1 blight with wilds; fear 1; damage 3; push 1 wilds; if 3 water 2 plant { add 1 wilds; push 1 e; push 1 t; adjacent 3 { if wilds { push 1 e; push 1 t } } }", src: "sacred", range: 1 },
    { id: "rumbling-earthquakes", name: "Rumbling Earthquakes", set: "Nature Incarnate", deck: "major", cost: 6, speed: "slow", elements: ["fire", "earth"], target: "any", fx: "fear 3; damage 6 to t/c; adjacent 1 { damage 6 to t/c }; if 4 earth { damage 6 to t/c }", src: "sacred", range: 1, note: "damage among neighbours all goes into one land" },
    { id: "solidify-echoes-of-majesty-past", name: "Solidify Echoes of Majesty Past", set: "Nature Incarnate", deck: "major", cost: 4, speed: "fast", elements: ["sun", "moon", "air", "earth"], target: "spirit", fx: "own 1 { defend 3; each-adjacent { defend 3 }; adjacent 2 { restore 1; skip any } }; if 2 sun 2 moon 2 earth { reclaim 1 }" },
    { id: "transformative-sacrifice", name: "Transformative Sacrifice", set: "Nature Incarnate", deck: "major", cost: 3, speed: "fast", elements: ["moon", "fire", "water", "plant"], target: "spirit", fx: "sacrifice 1; gain minor 2; plays 1; if 2 moon 3 fire 2 plant { gain minor 1 }", note: "always trades one presence for two minors" },
    { id: "unearth-a-beast-of-wrathful-stone", name: "Unearth a Beast of Wrathful Stone", set: "Nature Incarnate", deck: "major", cost: 5, speed: "fast", elements: ["moon", "fire", "earth", "animal"], target: "inv", fx: "fear 3; damage 6; add 1 beasts; adjacent 1 { fear 1; damage 2 }; if 2 moon 3 earth 3 animal { damage 4 }", src: "sacred", range: 1, note: "resolves at once for less damage instead of after a quiet invader phase" },
    { id: "roiling-bog-and-snagging-thorn", name: "Roiling Bog and Snagging Thorn", set: "Nature Incarnate", deck: "minor", cost: 0, speed: "fast", elements: ["moon", "fire", "water", "plant"], target: "any", fx: "fear 1; isolate; defend 2; guard 1", src: "sacred", range: 1 },
    { id: "emerge-from-the-dread-night-wind", name: "Emerge from the Dread Night Wind", set: "Nature Incarnate", deck: "breath-of-darkness-down-your-spine", cost: 1, speed: "slow", elements: ["moon", "air"], target: "any", fx: "incarna here; fear 1; if inv==1 { remove 1 inv } else { push 2 e/t }; push 2 dahan", src: "presence", range: 9 },
    { id: "reach-from-the-infinite-darkness", name: "Reach from the Infinite Darkness", set: "Nature Incarnate", deck: "breath-of-darkness-down-your-spine", cost: 0, speed: "fast", elements: ["moon", "air", "animal"], target: "self", fx: "range 1" },
    { id: "swallowed-by-the-endless-dark", name: "Swallowed by the Endless Dark", set: "Nature Incarnate", deck: "breath-of-darkness-down-your-spine", cost: 1, speed: "fast", elements: ["moon", "air", "water"], target: "inv", fx: "fear 2; if 3 moon 3 air { remove 1 inv } else { remove 1 e }", src: "presence", range: 0 },
    { id: "terror-of-the-hunted", name: "Terror of the Hunted", set: "Nature Incarnate", deck: "breath-of-darkness-down-your-spine", cost: 1, speed: "slow", elements: ["moon", "fire", "animal"], target: "inv", fx: "if beasts { fear 1; add 1 strife }; add 1 per terror strife", src: "presence", range: 0 },
    { id: "inspire-a-winding-dance", name: "Inspire a Winding Dance", set: "Nature Incarnate", deck: "dances-up-earthquakes", cost: 0, speed: "slow", elements: ["moon", "water", "earth", "animal"], target: "inv", fx: "push 1 e/t; gather 1 dahan", src: "presence", range: 1 },
    { id: "exaltation-of-echoed-steps", name: "Exaltation of Echoed Steps", set: "Nature Incarnate", deck: "dances-up-earthquakes", cost: 1, speed: "slow", elements: ["moon", "water", "earth"], target: "another", fx: "drift 1; own 1 { push 1 e/t/dahan/beasts }" },
    { id: "gift-of-seismic-energy", name: "Gift of Seismic Energy", set: "Nature Incarnate", deck: "dances-up-earthquakes", cost: 3, speed: "fast", elements: ["sun", "fire", "earth", "plant"], target: "spirit", fx: "if self { energy 3 } else { energy 3 }" },
    { id: "radiating-tremors", name: "Radiating Tremors", set: "Nature Incarnate", deck: "dances-up-earthquakes", cost: 2, speed: "slow", elements: ["moon", "fire", "earth"], target: "any", fx: "damage 2", src: "presence", range: 0 },
    { id: "resounding-footfalls-sow-dismay", name: "Resounding Footfalls Sow Dismay", set: "Nature Incarnate", deck: "dances-up-earthquakes", cost: 3, speed: "fast", elements: ["fire", "air", "earth"], target: "any", fx: "fear 1; add 1 quake; skip ravage", src: "presence", range: 0 },
    { id: "rumblings-portend-a-greater-quake", name: "Rumblings Portend a Greater Quake", set: "Nature Incarnate", deck: "dances-up-earthquakes", cost: 1, speed: "fast", elements: ["sun", "moon", "air", "earth"], target: "any", fx: "fear 1; add 1 quake; push 3 dahan", src: "presence", range: 1 },
    { id: "blazing-intimidation", name: "Blazing Intimidation", set: "Nature Incarnate", deck: "ember-eyed-behemoth", cost: 2, speed: "fast", elements: ["fire", "plant", "animal"], target: "any", fx: "fear 1; push 2 e/t", src: "presence", range: 1 },
    { id: "exaltation-of-grasping-roots", name: "Exaltation of Grasping Roots", set: "Nature Incarnate", deck: "ember-eyed-behemoth", cost: 0, speed: "slow", elements: ["moon", "fire", "earth", "plant"], target: "another", fx: "own 1 { add 1 wilds }" },
    { id: "surging-lahar", name: "Surging Lahar", set: "Nature Incarnate", deck: "ember-eyed-behemoth", cost: 2, speed: "slow", elements: ["fire", "water", "earth"], target: "any", fx: "damage 2; if presence { add 1 badlands }", src: "sacred", range: 1 },
    { id: "terrifying-rampage", name: "Terrifying Rampage", set: "Nature Incarnate", deck: "ember-eyed-behemoth", cost: 1, speed: "fast", elements: ["moon", "fire", "earth"], target: "any", fx: "fear 1; weaken 2; push! 3 dahan", src: "presence", range: 1 },
    { id: "call-to-vigilance", name: "Call to Vigilance", set: "Nature Incarnate", deck: "hearth-vigil", cost: 2, speed: "slow", elements: ["sun", "air", "animal"], target: "any", fx: "if inv { fear 2 }; push 2 e/t", src: "presence", range: 1, note: "assumes two dahan in the origin land" },
    { id: "coordinated-raid", name: "Coordinated Raid", set: "Nature Incarnate", deck: "hearth-vigil", cost: 1, speed: "slow", elements: ["sun", "earth", "animal"], target: "any", fx: "damage 1; if dahan { damage 1 }", src: "presence", range: 1 },
    { id: "favors-of-story-and-season", name: "Favors of Story and Season", set: "Nature Incarnate", deck: "hearth-vigil", cost: 1, speed: "fast", elements: ["sun", "earth", "plant", "animal"], target: "another", fx: "own 1 { gather 3 dahan }; energy 1; reclaim 1" },
    { id: "surrounded-by-the-dahan", name: "Surrounded by the Dahan", set: "Nature Incarnate", deck: "hearth-vigil", cost: 0, speed: "fast", elements: ["moon", "air", "animal"], target: "dahan", fx: "if inv { fear 2 }; if dahan>towns { fear 1 }; isolate", src: "presence", range: 0 },
    { id: "blinding-glare", name: "Blinding Glare", set: "Nature Incarnate", deck: "relentless-gaze-of-the-sun", cost: 0, speed: "fast", elements: ["sun", "air"], target: "inv", fx: "if 5 sun { choose { fear 3 | skip any } } else { choose { fear 2 | skip ravage 1 } }", src: "sacred", range: 0 },
    { id: "focus-the-suns-rays", name: "Focus the Sun's Rays", set: "Nature Incarnate", deck: "relentless-gaze-of-the-sun", cost: 0, speed: "slow", elements: ["sun", "fire", "air"], target: "any", fx: "damage 1; dahan-damage 2; gather 3 presence", src: "sacred", range: 2, note: "presence comes from adjacent lands only" },
    { id: "unbearable-gaze", name: "Unbearable Gaze", set: "Nature Incarnate", deck: "relentless-gaze-of-the-sun", cost: 1, speed: "slow", elements: ["sun", "fire"], target: "any", fx: "fear 1; push 2 e/t", src: "sacred", range: 1 },
    { id: "wither-bodies-scar-stones", name: "Wither Bodies, Scar Stones", set: "Nature Incarnate", deck: "relentless-gaze-of-the-sun", cost: 1, speed: "slow", elements: ["sun", "fire", "earth"], target: "any", fx: "choose { damage 1 | add 1 badlands }", src: "sacred", range: 2 },
    { id: "blooming-of-the-rocks-and-trees", name: "Blooming of the Rocks and Trees", set: "Nature Incarnate", deck: "towering-roots-of-the-jungle", cost: 0, speed: "slow", elements: ["sun", "air", "earth", "plant"], target: "any", fx: "if 3 plant { if !blight { add 1 vitality }; if !inv { add 1 wilds } } else { choose { if !blight { add 1 vitality } | if !inv { add 1 wilds } } }", src: "sacred", range: 1 },
    { id: "boon-of-resilient-power", name: "Boon of Resilient Power", set: "Nature Incarnate", deck: "towering-roots-of-the-jungle", cost: 1, speed: "slow", elements: ["sun", "moon", "water", "plant"], target: "spirit", fx: "if self { gain major 1 } else { gain 1 }; own 1 { restore 1 }" },
    { id: "entwine-the-fates-of-all", name: "Entwine the Fates of All", set: "Nature Incarnate", deck: "towering-roots-of-the-jungle", cost: 1, speed: "fast", elements: ["moon", "water", "earth", "plant"], target: "spirit", fx: "own 1 { defend 2 per presence }" },
    { id: "radiant-and-hallowed-grove", name: "Radiant and Hallowed Grove", set: "Nature Incarnate", deck: "towering-roots-of-the-jungle", cost: 2, speed: "fast", elements: ["sun", "moon", "fire", "plant"], target: "any", fx: "if inv { fear 2 }; if terror>=3 { remove 1 inv } else { if terror>=2 { remove 1 e/t } else { remove 1 e } }; adjacent 1 { if terror>=2 { remove 1 e/t } else { remove 1 e } }", src: "incarna", range: 0 },
    { id: "exhale-confusion-and-delirium", name: "Exhale Confusion and Delirium", set: "Nature Incarnate", deck: "wandering-voice-keens-delirium", cost: 0, speed: "fast", elements: ["sun", "animal", "air", "animal"], target: "strife", fx: "fear 2; weaken 1 per strife", src: "presence", range: 1, note: "strife is still used up by the ravage" },
    { id: "frightful-keening", name: "Frightful Keening", set: "Nature Incarnate", deck: "wandering-voice-keens-delirium", cost: 1, speed: "slow", elements: ["sun", "fire", "air"], target: "any", fx: "incarna 1; fear 1", src: "incarna", range: 0 },
    { id: "turmoils-touch", name: "Turmoil's Touch", set: "Nature Incarnate", deck: "wandering-voice-keens-delirium", cost: 0, speed: "slow", elements: ["sun", "moon", "air", "plant"], target: "another", fx: "pay 1 { gain minor 1 }" },
    { id: "twist-perceptions", name: "Twist Perceptions", set: "Nature Incarnate", deck: "wandering-voice-keens-delirium", cost: 1, speed: "slow", elements: ["animal", "air", "animal"], target: "inv", fx: "add 1 strife; push 1 e/t/c", src: "presence", range: 1 },
    { id: "blood-water-and-bloodlust", name: "Blood Water and Bloodlust", set: "Nature Incarnate", deck: "wounded-waters-bleeding", cost: 1, speed: "slow", elements: ["fire", "water", "animal"], target: "any", fx: "add 1 beasts; add 1 disease", src: "presence", range: 1 },
    { id: "boon-of-corrupted-blood", name: "Boon of Corrupted Blood", set: "Nature Incarnate", deck: "wounded-waters-bleeding", cost: 1, speed: "fast", elements: ["sun", "fire", "animal"], target: "spirit", fx: "own 1 { damage 1; if !self { damage 1 } }; if !self { sacrifice-target 1 }" },
    { id: "draw-to-the-waters-edge", name: "Draw to the Water's Edge", set: "Nature Incarnate", deck: "wounded-waters-bleeding", cost: 1, speed: "fast", elements: ["sun", "water", "plant"], target: "any", fx: "gather 2 t", src: "presence", range: 0 },
    { id: "wrack-with-pain-and-grief", name: "Wrack with Pain and Grief", set: "Nature Incarnate", deck: "wounded-waters-bleeding", cost: 1, speed: "slow", elements: ["water", "plant", "animal"], target: "inv", fx: "fear 2; push 1 e; push 1 t", src: "presence", range: 1 },
    { id: "smite-the-land-with-fulmination", name: "Smite the Land with Fulmination", set: "Nature Incarnate", deck: "unique", cost: 2, speed: "slow", elements: ["sun", "fire", "air"], src: "presence", range: 1, target: "any", fx: "damage 1; add 1 badlands" },
    { id: "belligerent-and-aggressive-crops", name: "Belligerent and Aggressive Crops", set: "Nature Incarnate", deck: "unique", cost: 1, speed: "slow", elements: ["sun", "fire", "plant"], src: "sacred", range: 2, target: "t/c", fx: "add 1 wilds; damage 1 to t/c; if near wilds { fear 1; damage 1 to t/c }" }
  ];

  // web/data/spirits.json
  var spirits_default = [
    { id: "lightnings-swift-strike", name: "Lightning's Swift Strike", complexity: "low", set: "Base", elements: ["fire", "air"], traits: { quick: 1 }, setup: ["2@sands"], growth: [{ pick: 1, options: ["reclaim all; gain 1; energy 1", "place 2; place 0", "place 1; energy 3"] }], energy: ["1", "1", "2", "2", "3", "4", "4", "5"], plays: ["2", "3", "4", "5", "6"], innates: [{ name: "Thundering Destruction", speed: "slow", levels: [{ need: "3 fire 2 air", fx: "destroy 1 t" }, { need: "4 fire 3 air", fx: "destroy 1 t/c", instead: true }, { need: "5 fire 4 air 1 water", fx: "destroy 1 t/c" }, { need: "5 fire 5 air 2 water", fx: "destroy 1 t/c" }], target: "inv", src: "sacred", range: 1 }], cards: ["shatter-homesteads", "raging-storm", "lightnings-boon", "harbingers-of-the-lightning"], notes: [] },
    { id: "river-surges-in-sunlight", name: "River Surges in Sunlight", complexity: "low", set: "Base", elements: ["sun", "water", "earth"], traits: { "sacred-in": "wetland" }, setup: ["1@wetland"], growth: [{ pick: 1, options: ["reclaim all; gain 1; energy 1", "place 1; place 1", "gain 1; place 2"] }], energy: ["1", "2", "2", "3", "4", "4", "5"], plays: ["1", "2", "2", "3", "reclaim", "4", "5"], innates: [{ name: "Massive Flooding", speed: "slow", levels: [{ need: "1 sun 2 water", fx: "push 1 e/t" }, { need: "2 sun 3 water", fx: "damage 2; push 3 e/t", instead: true }, { need: "3 sun 4 water 1 earth", fx: "each 2", instead: true }], target: "any", src: "sacred", range: 1 }], cards: ["flash-floods", "wash-away", "boon-of-vigor", "rivers-bounty"], notes: [] },
    { id: "shadows-flicker-like-flame", name: "Shadows Flicker Like Flame", complexity: "low", set: "Base", elements: ["moon", "fire", "air"], traits: { "dahan-range": 1 }, setup: ["2@jungle", "1@#5"], growth: [{ pick: 1, options: ["reclaim all; gain 1", "gain 1; place 1", "place 3; energy 3"] }], energy: ["0", "1", "3", "4", "5", "6"], plays: ["1", "2", "3", "3", "4", "5"], innates: [{ name: "Darkness Swallows the Unwary", speed: "fast", levels: [{ need: "2 moon 1 fire", fx: "gather 1 e" }, { need: "3 moon 2 fire", fx: "destroy 2 e; fear 1 per kills max 2" }, { need: "4 moon 3 fire 2 air", fx: "damage 3; fear 1" }], target: "any", src: "sacred", range: 1 }], cards: ["concealing-shadows", "favors-called-due", "mantle-of-dread", "crops-wither-and-fade"], notes: [] },
    { id: "vital-strength-of-the-earth", name: "Vital Strength of the Earth", complexity: "low", set: "Base", elements: ["sun", "earth", "plant"], traits: { "sacred-defend": 3 }, setup: ["2@mountain", "1@jungle"], growth: [{ pick: 1, options: ["reclaim all; place 2", "gain 1; place 0", "place 1; energy 2"] }], energy: ["2", "3", "4", "6", "7", "8"], plays: ["1", "1", "2", "2", "3", "4"], innates: [{ name: "Gift of Strength", speed: "fast", levels: [{ need: "1 sun 2 earth 2 plant", fx: "repeat-gift 1 cap 1" }, { need: "2 sun 3 earth 2 plant", fx: "repeat-gift 1 cap 3", instead: true }, { need: "2 sun 4 earth 3 plant", fx: "repeat-gift 1 cap 6", instead: true }], target: "spirit" }], cards: ["guard-the-healing-land", "a-year-of-perfect-stillness", "rituals-of-destruction", "draw-of-the-fruitful-earth"], notes: [] },
    { id: "thunderspeaker", name: "Thunderspeaker", complexity: "moderate", set: "Base", elements: ["sun", "fire", "air"], traits: { "with-dahan": 1, sworn: 1 }, setup: ["1@dahan1", "1@dahan2"], growth: [{ pick: 1, options: ["reclaim all; gain 1; gain 1", "place 2 with dahan; place 1 with dahan", "place 1; energy 4"] }], energy: ["1", "air", "2", "fire", "sun", "3"], plays: ["1", "2", "2", "3", "reclaim", "3", "4"], innates: [{ name: "Gather the Warriors", speed: "slow", levels: [{ need: "1 animal", fx: "gather 1 per air dahan; push 1 per sun dahan" }], target: "any", src: "presence", range: 1, hurry: "4 air" }, { name: "Lead the Furious Assault", speed: "slow", levels: [{ need: "2 sun 1 fire", fx: "destroy 1 per 2 dahan t" }, { need: "4 sun 3 fire", fx: "destroy 1 per 3 dahan c" }], target: "any", src: "presence", range: 0, hurry: "4 air" }], cards: ["manifestation-of-power-and-glory", "words-of-warning", "sudden-ambush", "voice-of-thunder"], notes: [] },
    { id: "a-spread-of-rampant-green", name: "A Spread of Rampant Green", complexity: "moderate", set: "Base", elements: ["water", "plant"], traits: { choke: 1, regen: 1 }, setup: ["1@wetland", "1@jungle"], growth: [{ pick: 1, options: ["place 2 in wetland/jungle"] }, { pick: 1, options: ["reclaim all; gain 1", "place 1; plays 1", "gain 1; energy 3"] }], energy: ["0", "1", "plant", "2", "2", "plant", "3"], plays: ["1", "1", "2", "2", "3", "4"], innates: [{ name: "Creepers Tear into Mortar", speed: "slow", levels: [{ need: "1 moon 2 plant", fx: "damage 1 to t/c" }, { need: "2 moon 3 plant", fx: "again 1" }, { need: "3 moon 4 plant", fx: "again 1" }], target: "any", src: "presence", range: 0 }, { name: "All-Enveloping Green", speed: "fast", levels: [{ need: "1 water 3 plant", fx: "defend 2" }, { need: "2 water 4 plant", fx: "defend 4", instead: true }, { need: "3 water 1 earth 5 plant", fx: "remove 1 blight" }], target: "any", src: "sacred", range: 1 }], cards: ["overgrow-in-a-night", "gift-of-proliferation", "fields-choked-with-growth", "stem-the-flow-of-fresh-water"], notes: [] },
    { id: "oceans-hungry-grasp", name: "Ocean's Hungry Grasp", complexity: "high", set: "Base", elements: ["moon", "water", "earth"], traits: { ocean: 1 }, setup: ["1@ocean", "1@coast"], growth: [{ pick: 1, options: ["reclaim all; gain 1; energy 2", "place 9 in ocean; place 9 in ocean; energy 1", "gain 1; place 1 in coast; drift 1"] }], energy: ["0", "moon", "water", "1", "earth", "water", "2"], plays: ["1", "2", "2", "3", "4", "5"], innates: [{ name: "Pound Ships to Splinters", speed: "fast", levels: [{ need: "1 moon 1 air 2 water", fx: "fear 1" }, { need: "2 moon 1 air 3 water", fx: "fear 1" }, { need: "3 moon 2 air 4 water", fx: "fear 2" }], target: "coast", src: "presence", range: 0 }, { name: "Ocean Breaks the Shore", speed: "slow", levels: [{ need: "2 water 1 earth", fx: "drown 1 t" }, { need: "3 water 2 earth", fx: "drown 1 t/c", instead: true }, { need: "4 water 3 earth", fx: "drown 1 t/c" }], target: "coast", src: "presence", range: 0 }], cards: ["call-of-the-deeps", "grasping-tide", "swallow-the-land-dwellers", "tidal-boon"], notes: ["Reclaim growth pulls presence towards the ocean only through placement choices."] },
    { id: "bringer-of-dreams-and-nightmares", name: "Bringer of Dreams and Nightmares", complexity: "high", set: "Base", elements: ["moon", "air", "animal"], traits: { dream: 1 }, setup: ["2@sands"], growth: [{ pick: 1, options: ["reclaim all; gain 1", "reclaim 1; place 0", "gain 1; place 1", "place 4 with inv/dahan; energy 2"] }], energy: ["2", "air", "3", "moon", "4", "any", "5"], plays: ["2", "2", "2", "3", "3", "any"], innates: [{ name: "Spirits May Yet Dream", speed: "fast", levels: [{ need: "2 moon 2 air", fx: "worth 20" }, { need: "3 moon", fx: "element any 1" }], target: "spirit" }, { name: "Night Terrors", speed: "fast", levels: [{ need: "1 moon 1 air", fx: "fear 1" }, { need: "2 moon 1 air 1 animal", fx: "fear 1" }, { need: "3 moon 2 air 1 animal", fx: "fear 1" }], target: "inv", src: "presence", range: 0 }], cards: ["predatory-nightmares", "dread-apparitions", "call-on-midnights-dream", "dreams-of-the-dahan"], notes: [] },
    { id: "sharp-fangs-behind-the-leaves", name: "Sharp Fangs Behind the Leaves", complexity: "moderate", set: "Branch & Claw", elements: ["moon", "plant", "animal"], traits: { "with-beasts": 1, predator: 1 }, setup: ["1@jungle", "1@beasts", "beasts@jungle"], growth: [{ pick: 2, options: ["reclaim all; gain 1; energy -1", "place 3 in jungle or beasts", "gain 1; energy 1", "energy 3"] }], energy: ["1", "animal", "plant", "2", "animal", "3", "4"], plays: ["2", "2", "3", "reclaim", "4", "5+reclaim"], innates: [{ name: "Ranging Hunt", speed: "fast", levels: [{ need: "2 animal", fx: "gather 1 beasts" }, { need: "2 plant 3 animal", fx: "damage 1 per beasts" }, { need: "2 animal", fx: "push 2 beasts" }], target: "!blight", src: "presence", range: 1 }, { name: "Frenzied Assault", speed: "slow", levels: [{ need: "1 moon 1 fire 4 animal", fx: "fear 1; damage 2; destroy 1 beasts" }, { need: "1 moon 2 fire 5 animal", fx: "fear 1; damage 1" }], target: "beasts", src: "presence", range: 1 }], cards: ["prey-on-the-builders", "teeth-gleam-from-darkness", "too-near-the-jungle", "terrifying-chase"], notes: [] },
    { id: "keeper-of-the-forbidden-wilds", name: "Keeper of the Forbidden Wilds", complexity: "moderate", set: "Branch & Claw", elements: ["sun", "plant"], traits: { forbid: 1 }, setup: ["1@jungle", "wilds@jungle"], growth: [{ pick: 2, options: ["reclaim all; energy 1", "gain 1", "place 3 with wilds/presence; energy 1", "energy -3; gain 1; place 3 with !blight"] }], energy: ["2", "sun", "4", "5", "plant", "7", "8", "9"], plays: ["1", "2", "2", "3", "4", "5+reclaim"], innates: [{ name: "Punish Those Who Trespass", speed: "slow", levels: [{ need: "2 sun 1 fire 2 plant", fx: "damage 2; destroy 1 dahan" }, { need: "2 sun 2 fire 3 plant", fx: "damage 1 per sun; damage 1 per plant" }], target: "any", src: "presence", range: 0 }, { name: "Spreading Wilds", speed: "slow", levels: [{ need: "2 sun", fx: "push 1 per 2 sun e" }, { need: "1 plant", fx: "if !e { add 1 wilds }" }], target: "!blight", src: "presence", range: 1, far: "3 plant" }], cards: ["towering-wrath", "regrow-from-roots", "boon-of-growing-power", "sacrosanct-wilderness"], notes: [] },
    { id: "heart-of-the-wildfire", name: "Heart of the Wildfire", complexity: "high", set: "Promo", elements: ["fire", "plant"], traits: { blaze: 1, fireproof: 1 }, setup: ["3@sands", "2 blight@sands"], growth: [{ pick: 1, options: ["reclaim all; gain 1; energy 1", "gain 1; place 3", "place 1; energy 2; energy 1 per fire"] }], energy: ["0", "fire", "1", "2", "fire+plant", "3"], plays: ["1", "fire", "2", "3", "fire", "4"], innates: [{ name: "Firestorm", speed: "fast", levels: [{ need: "1 plant", fx: "damage 1 per 2 fire" }, { need: "3 plant", fx: "damage 1 per fire", instead: true }, { need: "7 fire", fx: "push all dahan; destroy all inv; add 1 blight" }], target: "blight", src: "presence", range: 0 }, { name: "The Burned Land Regrows", speed: "slow", levels: [{ need: "4 fire 1 plant", fx: "if blight>=2 { remove 1 blight }" }, { need: "4 fire 2 plant", fx: "remove 1 blight", instead: true }, { need: "5 fire 2 plant 2 earth", fx: "remove 1 blight" }], target: "any", src: "presence", range: 0 }], cards: ["flash-fires", "asphyxiating-smoke", "flames-fury", "threatening-flames"], notes: [] },
    { id: "serpent-slumbering-beneath-the-island", name: "Serpent Slumbering Beneath the Island", complexity: "high", set: "Promo", elements: ["moon", "fire", "water", "earth"], traits: { limit: 5 }, setup: ["1@#5"], growth: [{ pick: 2, options: ["reclaim all; drift 1", "gain 1; energy 1", "energy 4", "place 3 with !blight"] }], energy: ["1", "fire", "any", "reclaim+earth", "6", "any", "12"], plays: ["1", "moon", "2", "water", "4", "5+reclaim"], innates: [{ name: "Serpent Wakes in Power", speed: "slow", levels: [{ need: "2 fire 1 water 1 plant", fx: "energy 1" }, { need: "2 water 3 earth 2 plant", fx: "place 1" }, { need: "3 fire 3 water 3 earth 3 plant", fx: "gain major 1" }], target: "self" }, { name: "Serpent Rouses in Anger", speed: "slow", levels: [{ need: "1 fire 1 earth", fx: "damage 1 per earth to t/c" }, { need: "2 moon 2 earth", fx: "fear 2; push 1 t; if 4 moon 4 earth { fear 2; push 1 t }" }, { need: "5 moon 6 fire 6 earth", fx: "pay 7 { every { damage 1 per near-presence; damage 1 per presence } }" }], target: "any", src: "presence", range: 0 }], cards: ["gift-of-the-primordial-deeps", "gift-of-flowing-power", "absorb-essence", "elemental-aegis"], notes: ["Absorb Essence raises the presence limit by one each time."] },
    { id: "vengeance-as-a-burning-plague", name: "Vengeance as a Burning Plague", complexity: "high", set: "Jagged Earth", elements: ["fire", "animal"], traits: { "blight-badlands": 1, "plague-death": 1 }, setup: ["1@blight", "1@t", "disease@t"], growth: [{ pick: 1, options: ["reclaim all; gain 1; energy 1", "place 2 with t/c/blight; place 2 with t/c/blight", "gain 1; place 1 with disease/presence; energy 1"] }], energy: ["1", "2", "animal", "3", "4"], plays: ["1", "2", "fire", "2", "3", "3", "4"], innates: [{ name: "Epidemics Run Rampant", speed: "fast", levels: [{ need: "1 fire 3 animal", fx: "damage 1 per disease" }, { need: "1 water 2 fire 4 animal", fx: "damage 1 per disease" }, { need: "3 water 3 fire 5 animal", fx: "damage 1 per disease; fear 1 per disease max 5; destroy 1 disease" }], target: "disease", src: "presence", range: 1 }, { name: "Savage Revenge", speed: "slow", levels: [{ need: "3 fire 1 animal", fx: "damage 1" }, { need: "4 fire 2 animal", fx: "damage 2" }, { need: "5 fire 2 air 2 animal", fx: "damage 3" }], target: "t/c", src: "presence", range: 0, far: "3 air" }], cards: ["fiery-vengeance", "plaguebearers", "fetid-breath-spreads-infection", "strike-low-with-sudden-fevers"], notes: ["Letting a build through disease for fear is not used by the AI."] },
    { id: "volcano-looming-high", name: "Volcano Looming High", complexity: "moderate", set: "Jagged Earth", elements: ["fire", "earth"], traits: { "only-in": "mountain", collapse: 1, peaks: 1 }, setup: ["1@mountain", "badlands@#5"], growth: [{ pick: 1, options: ["reclaim all; gain 1; energy 3", "place 0; place 0", "gain 1; place 4; plays 1; energy 2"] }], energy: ["1", "2", "earth", "3", "4", "5"], plays: ["1", "fire", "earth", "2", "air", "3", "fire", "4"], innates: [{ name: "Explosive Eruption", speed: "fast", levels: [{ need: "2 fire 2 earth", fx: "if presence>=2 { sacrifice 2; damage 2 }" }, { need: "3 fire 3 earth", fx: "if presence>=2 { sacrifice 2; damage 2; fear 4 }" }, { need: "4 fire 2 air 4 earth", fx: "if presence>=2 { sacrifice 2; damage 4; fear 2; each-adjacent { damage 4 }; add 1 blight }" }], target: "any", src: "presence", range: 0 }, { name: "Powered by the Furnace of the Earth", speed: "slow", levels: [{ need: "3 earth", fx: "restore 1" }, { need: "3 fire", fx: "pay 2 { gain 1 }" }, { need: "4 earth 4 fire", fx: "gather 2 presence" }, { need: "5 fire", fx: "untrack 2" }], target: "any", src: "presence", range: 0 }], cards: ["rain-of-ash", "lava-flows", "exaltation-of-molten-stone", "pyroclastic-bombardment"], notes: ["Explosive Eruption is played as fixed steps: two presence for the first threshold, four for the second, six for the third."] },
    { id: "shifting-memory-of-ages", name: "Shifting Memory of Ages", complexity: "moderate", set: "Jagged Earth", elements: ["moon", "air", "earth"], traits: {}, setup: ["2@sands/mountain", "resource 3"], growth: [{ pick: 1, options: ["reclaim all; place 0", "gain 1; place 2", "place 1; energy 2", "energy 9"] }], energy: ["0", "1", "2", "3+marker", "4", "reclaim", "5", "6+marker"], plays: ["1", "2", "2", "[if resource>=2 { resource -2; plays 1 }]", "3"], innates: [{ name: "Learn the Invaders' Tactics", speed: "fast", levels: [{ need: "2 earth", fx: "defend 2" }, { need: "1 air 2 earth", fx: "defend 3", instead: true }, { need: "2 moon 3 air 4 earth", fx: "defend 10", instead: true }], target: "inv", src: "presence", range: 1 }, { name: "Observe the Ever-Changing World", speed: "fast", levels: [{ need: "1 moon", fx: "resource 1" }, { need: "2 moon 1 air", fx: "resource 2", instead: true }], target: "self" }], cards: ["boon-of-ancient-memories", "elemental-teachings", "share-secrets-of-survival", "study-the-invaders-fears"], notes: ["Element markers are counted and spent automatically as elements of choice."] },
    { id: "stones-unyielding-defiance", name: "Stone's Unyielding Defiance", complexity: "moderate", set: "Jagged Earth", elements: ["sun", "earth"], traits: { bedrock: 1 }, setup: ["2@mountain", "1@mountain-low"], growth: [{ pick: 1, options: ["reclaim all; element earth 2; place 3 in mountain", "place 2; energy 3", "gain 1; place 1"] }], energy: ["2", "3", "+0/+1+minor", "4", "+0/+1+minor", "6", "+0/+1+minor"], plays: ["1", "earth", "earth", "earth+reclaim", "earth+any", "2+earth"], innates: [{ name: "Hold the Island Fast with a Bulwark of Will", speed: "fast", levels: [{ need: "4 earth", fx: "worth 40" }], target: "self" }, { name: "Let Them Break Themselves Against the Stone", speed: "fast", levels: [{ need: "3 earth", fx: "retaliate 2" }, { need: "5 earth", fx: "retaliate 2" }, { need: "7 earth 2 sun", fx: "again 1" }], target: "any", src: "presence", range: 0 }], cards: ["scarred-and-stony-land", "plows-shatter-on-rocky-ground", "jagged-shards-push-from-the-earth", "stubborn-solidity"], notes: [] },
    { id: "fractured-days-split-the-sky", name: "Fractured Days Split the Sky", complexity: "very high", set: "Jagged Earth", elements: ["sun", "moon", "air"], traits: {}, setup: ["1@dahan-low", "2@highest", "resource 2"], growth: [{ pick: 1, options: ["element air 1; reclaim all; resource 2", "element moon 1; gain 1; place 2; resource 1", "element moon 1; gain 1; place 2; plays 2", "element sun 1; drift 1; gain 1; resource 1", "element sun 1; drift 1; gain 1; energy 2"] }], energy: ["1", "1", "2", "2", "2", "3"], plays: ["1", "1", "1", "2", "2", "3"], innates: [{ name: "Slip the Flow of Time", speed: "fast", levels: [{ need: "3 moon 1 air", fx: "fast 1" }, { need: "2 sun 2 moon", fx: "reclaim 1" }, { need: "3 sun 2 air", fx: "plays 1" }], target: "spirit" }, { name: "Visions of a Shifting Future", speed: "slow", levels: [{ need: "1 sun 2 moon 2 air", fx: "worth 40" }, { need: "2 sun 3 moon 2 air", fx: "any 1 { skip explore }" }], target: "self" }], cards: ["absolute-stasis", "pour-time-sideways", "the-past-returns-again", "blur-the-arc-of-years"], notes: ["Time is a counter that does not take presence off the tracks. Days That Never Were gains an ordinary power card."] },
    { id: "starlight-seeks-its-form", name: "Starlight Seeks Its Form", complexity: "very high", set: "Jagged Earth", elements: ["sun", "moon", "air"], traits: {}, setup: ["1@blight"], growth: [{ pick: 3, options: ["reclaim 2", "place 0; energy 1", "energy 1", "drift 2", "gain 1", "plays 1", "reclaim all; energy -2"] }], energy: ["1", "2", "any", "any+[energy 1]", "4", "any", "4", "any+[energy 1]"], plays: ["2", "any", "any", "any", "3", "any", "3+reclaim"], innates: [{ name: "Air Moves, Earth Endures", speed: "fast", levels: [{ need: "3 air", fx: "choose { push 2 e | push 1 t }" }, { need: "3 earth", fx: "defend 5" }], target: "any", src: "presence", range: 1 }, { name: "Fire Burns, Water Soothes", speed: "slow", levels: [{ need: "3 fire", fx: "fear 1; damage 2" }, { need: "3 water", fx: "remove 1 blight" }], target: "any", src: "sacred", range: 1 }, { name: "Wood Seeks Growth, Humans Seek Freedom", speed: "slow", levels: [{ need: "3 plant", fx: "if presence { gain 1 }" }, { need: "3 animal", fx: "choose { damage 1 per dahan | push 3 dahan }" }], target: "any", src: "presence", range: 2 }, { name: "Stars Blaze in the Daytime Sky", speed: "slow", levels: [{ need: "4 sun", fx: "fear 3; energy 1; reclaim 1" }], target: "self" }], cards: ["boon-of-reimagining", "gather-the-scattered-light-of-stars", "shape-the-self-anew", "peace-of-the-nighttime-sky"], notes: ["The six tracks are folded into two and its growth choices are all open from the start with lower values."] },
    { id: "grinning-trickster-stirs-up-trouble", name: "Grinning Trickster Stirs Up Trouble", complexity: "moderate", set: "Jagged Earth", elements: ["moon", "fire", "air", "animal"], traits: { discord: 1 }, setup: ["1@dahan1", "1@#4"], growth: [{ pick: 2, options: ["reclaim all; drift 1; energy -1", "place 2", "gain 1", "energy 1 per cards; energy 1"] }], energy: ["1", "moon", "2", "any", "fire", "3"], plays: ["2", "[own 1 { push 1 dahan }]", "3", "3", "4", "air", "5"], innates: [{ name: "Let's See What Happens", speed: "fast", levels: [{ need: "1 moon 1 fire 2 air", fx: "random { push 2 e/t/dahan | fear 1; damage 1 | defend 3; gather 1 dahan | gather 2 dahan; add 1 strife | if jungle/wetland { remove 1 blight } else { fear 1; push 1 e } }" }, { need: "2 moon 1 fire 2 air", fx: "energy 1" }], target: "any", src: "presence", range: 1 }, { name: "Why Don't You and Them Fight", speed: "fast", levels: [{ need: "3 air", fx: "add 1 strife" }, { need: "3 sun", fx: "if dahan { damage 2; dahan-damage 2 }", instead: true }, { need: "3 fire", fx: "if dahan { damage 2; dahan-damage 2 }" }, { need: "3 animal", fx: "if beasts { damage 2 } else { gather 1 beasts }" }], target: "any", src: "presence", range: 0 }], cards: ["unexpected-tigers", "impersonate-authority", "incite-the-mob", "overenthusiastic-arson"], notes: ["Let's See What Happens rolls one of five typical minor powers."] },
    { id: "lure-of-the-deep-wilderness", name: "Lure of the Deep Wilderness", complexity: "moderate", set: "Jagged Earth", elements: ["moon", "air", "plant"], traits: { "only-in": "inland", enthrall: 2 }, setup: ["2@#8", "1@#7", "beasts@#8"], growth: [{ pick: 1, options: ["reclaim all; energy 1", "place 4 in inland"] }, { pick: 1, options: ["element moon 1; element air 1; element plant 1; energy 2", "gain 1"] }], energy: ["1", "2", "moon", "3+plant", "4+air", "5+reclaim"], plays: ["1", "2", "animal", "3", "4", "5+reclaim"], innates: [{ name: "Forsake Society to Chase After Dreams", speed: "slow", levels: [{ need: "2 moon", fx: "worth 1" }, { need: "2 moon 1 air", fx: "replace 1 t with 2 e", instead: true }, { need: "3 moon 2 air 1 animal", fx: "choose { replace 1 c with 3 e | replace 1 t with 2 e }", instead: true }, { need: "4 air", fx: "again 1" }], target: "inv", src: "presence", range: 1 }, { name: "Never Heard from Again", speed: "slow", levels: [{ need: "1 fire 3 plant", fx: "add 1 badlands" }, { need: "2 plant", fx: "destroy 2 per tokens e" }, { need: "4 plant 1 animal", fx: "damage 2" }, { need: "6 plant", fx: "again 1" }], target: "inland", src: "presence", range: 0 }], cards: ["perils-of-the-deepest-island", "softly-beckon-ever-inward", "gift-of-the-untamed-wild", "swallowed-by-the-wilderness"], notes: [] },
    { id: "many-minds-move-as-one", name: "Many Minds Move as One", complexity: "moderate", set: "Jagged Earth", elements: ["air", "animal"], traits: { swarm: 1 }, setup: ["1@beasts", "beasts@beasts"], growth: [{ pick: 1, options: ["reclaim all; gain 1", "place 1; place 0", "place 3 with beasts; energy 1; own 1 { gather 2 beasts }"] }], energy: ["0", "1", "air", "2", "animal", "3", "4"], plays: ["1", "2", "[pay 2 { gain 1 }]", "3", "3", "4", "5"], innates: [{ name: "The Teeming Host Arrives", speed: "fast", levels: [{ need: "2 air 1 animal", fx: "gather 1 beasts" }, { need: "3 air 1 water 2 animal", fx: "gather 1 per air beasts", instead: true }, { need: "1 fire 4 air 2 animal", fx: "push 3 beasts" }], target: "any", src: "presence", range: 2 }, { name: "Beset and Confound the Invaders", speed: "fast", levels: [{ need: "1 air 2 animal", fx: "if beasts>=2 { fear 2; defend 2 }" }, { need: "2 air 3 animal", fx: "if beasts>=3 { fear 1; defend 2 }" }, { need: "3 air 4 animal", fx: "if beasts>=4 { fear 1; defend 3 }" }, { need: "4 air 1 earth 5 animal", fx: "if beasts>=5 { fear 2; defend 3 }" }], target: "inv", src: "presence", range: 2 }], cards: ["pursue-with-scratches-pecks-and-stings", "a-dreadful-tide-of-scurrying-flesh", "boon-of-swarming-bedevilment", "guide-the-way-on-feathered-wings", "ever-multiplying-swarm"], notes: ["Beasts move one land at a time instead of two."] },
    { id: "shroud-of-silent-mist", name: "Shroud of Silent Mist", complexity: "high", set: "Jagged Earth", elements: ["moon", "air", "water"], traits: { mist: 1, cool: 1, drift: 1 }, setup: ["2@mountain", "1@wetland"], growth: [{ pick: 1, options: ["reclaim all; gain 1", "place 0; place 0", "gain 1; place 3 in mountain/wetland"] }], energy: ["0", "1", "water", "2", "air"], plays: ["1", "2", "[drift 1]", "moon", "3", "4", "reclaim", "5"], innates: [{ name: "Suffocating Shroud", speed: "slow", levels: [{ need: "1 moon 2 air 1 water", fx: "damage 1" }, { need: "2 moon 3 air 2 water", fx: "damage 1 per near-presence" }, { need: "4 moon 4 air 3 water", fx: "damage 1" }, { need: "5 moon 6 air 4 water", fx: "each 1" }], target: "any", src: "presence", range: 0 }, { name: "Lost in the Swirling Haze", speed: "slow", levels: [{ need: "1 air 2 water", fx: "push 1 dahan" }, { need: "2 air 3 water", fx: "push 2 e/dahan" }, { need: "3 air 4 water", fx: "push 2 e/dahan" }], target: "any", src: "presence", range: 0 }], cards: ["dissolving-vapors", "the-fog-closes-in", "unnerving-pall", "flowing-and-silent-forms-dart-by"], notes: ["Mists Shift and Flow is one free presence step per phase."] },
    { id: "downpour-drenches-the-world", name: "Downpour Drenches the World", complexity: "high", set: "Promo2", elements: ["air", "water", "plant"], traits: { downpour: 1 }, setup: ["1@wetland", "1@wetland-low"], growth: [{ pick: 1, options: ["reclaim all; gain 1; drift 2", "place 2; place 2; element water 2; worth -60", "gain 1; place 3; energy 1"] }], energy: ["1", "water", "plant", "water", "2+air", "water", "earth", "water+water"], plays: ["1", "[drift 1]", "water", "2", "[drift 1]", "3"], innates: [{ name: "Rain and Mud Suppress Conflict", speed: "fast", levels: [{ need: "1 air 3 water", fx: "each-own { defend 1 per presence }" }, { need: "5 water 1 earth", fx: "each-own { defend 1 per presence }" }, { need: "3 air 9 water 2 earth", fx: "fear 2; each-own { frail 1 }" }], target: "self" }, { name: "Water Nourishes Life's Growth", speed: "fast", levels: [{ need: "3 water 2 plant", fx: "energy 1; if blight { if presence>=2 { choose { sacrifice 1; remove 1 blight | fear 0 } } }" }, { need: "5 water 1 earth 2 plant", fx: "energy 1; gather 1 dahan" }, { need: "7 water 2 earth 3 plant", fx: "no-blight" }], target: "any", src: "presence", range: 0 }], cards: ["foundations-sink-into-mud", "gift-of-abundance", "unbearable-deluge", "dark-skies-loose-a-stinging-rain"], notes: ["Pour Down Power repeats cards; the energy option is not used."] },
    { id: "finder-of-paths-unseen", name: "Finder of Paths Unseen", complexity: "very high", set: "Promo2", elements: ["sun", "moon", "air", "water"], traits: { reach: 1 }, setup: ["1@#3", "1@coast"], growth: [{ pick: 1, options: ["reclaim all; gain 1", "place 1; plays 1", "gain 1; place 2", "place 9; energy 2"] }], energy: ["0", "sun", "1+moon", "2+water", "air+[drift 1]", "+2", "+1+[range 1]", "+1+any"], plays: ["1", "earth", "+1", "+1", "[own 1 { push 1 t/c }]"], innates: [{ name: "Lay Paths They Cannot Help but Walk", speed: "fast", levels: [{ need: "2 moon 2 air", fx: "push 1 per 2 inv e/t/c; push 1 per 2 dahan dahan" }, { need: "2 sun 2 air", fx: "push 1 e/t/c/dahan/beasts" }, { need: "2 moon 4 air 3 water", fx: "again 1" }], target: "any", src: "presence", range: 0 }, { name: "Close the Ways", speed: "fast", levels: [{ need: "1 air 2 water", fx: "isolate" }, { need: "2 air 2 earth", fx: "again 1" }, { need: "3 air 2 plant", fx: "again 1" }], target: "any", src: "presence", range: 1 }], cards: ["travelers-boon", "offer-passage-between-worlds", "aid-from-the-spirit-speakers", "paths-tied-by-nature", "ways-of-shore-and-heartland", "a-circuitous-and-wending-journey"], notes: ["Open the Ways is played as +1 range everywhere; Responsibilities to the Dead is not enforced."] },
    { id: "devouring-teeth-lurk-underfoot", name: "Devouring Teeth Lurk Underfoot", complexity: "low", set: "HorizonsOfSpiritIsland", elements: ["fire", "earth", "animal"], traits: { "damage-bonus": 1 }, setup: ["1@sands", "1@inland-dahan"], growth: [{ pick: 1, options: ["reclaim all; place 0", "gain 1; place 1", "place 2; energy 3"] }], energy: ["2", "fire", "3", "4", "animal", "6", "7"], plays: ["1", "2", "animal", "fire", "3", "earth", "4"], innates: [{ name: "Death Approaches from Beneath the Surface", speed: "slow", levels: [{ need: "1 fire 1 animal", fx: "if !presence { gather! 1 presence }" }, { need: "2 fire 1 earth 2 animal", fx: "damage 1" }, { need: "3 fire 1 earth 3 animal", fx: "damage 2" }, { need: "4 fire 2 earth 5 animal", fx: "fear 2; damage 4" }], target: "inv", src: "presence", range: 1 }], cards: ["ferocious-rampage", "gift-of-furious-might", "herd-towards-the-lurking-maw", "mark-territory-with-scars-and-teeth"], notes: [] },
    { id: "eyes-watch-from-the-trees", name: "Eyes Watch from the Trees", complexity: "low", set: "HorizonsOfSpiritIsland", elements: ["moon", "air", "plant"], traits: { watchers: 1 }, setup: ["2@jungle", "1@inland-dahan"], growth: [{ pick: 1, options: ["reclaim all; energy 1; gain 1", "place 2; place 0", "gain 1; place 3; energy 1"] }], energy: ["1", "1", "2", "plant", "3", "moon", "4"], plays: ["1", "2", "air", "3", "plant", "4"], innates: [{ name: "Mischief and Sabotage", speed: "fast", levels: [{ need: "1 moon 2 plant", fx: "fear 1; defend 2" }, { need: "2 moon 3 plant", fx: "fear 1; defend 4", instead: true }, { need: "2 moon 2 air 4 plant", fx: "fear 3; defend 6", instead: true }, { need: "3 moon 3 air 5 plant", fx: "fear 5; defend 12", instead: true }], target: "any", src: "presence", range: 1 }], cards: ["boon-of-watchful-guarding", "eerie-noises-and-moving-trees", "mysterious-abductions", "whispered-guidance-through-the-night"], notes: [] },
    { id: "fathomless-mud-of-the-swamp", name: "Fathomless Mud of the Swamp", complexity: "low", set: "HorizonsOfSpiritIsland", elements: ["moon", "water", "earth"], traits: { mud: 1 }, setup: ["2@wetland", "1@wetland-low"], growth: [{ pick: 1, options: ["reclaim all; place 0", "place 1; place 1", "gain 1; place 2; energy 1"] }], energy: ["1", "plant", "2", "3", "water", "4", "5"], plays: ["1", "2", "earth", "3", "moon", "4"], innates: [{ name: "Spreading and Dreadful Mire", speed: "slow", levels: [{ need: "1 water", fx: "gather 1 presence" }, { need: "1 moon 2 water 1 earth", fx: "fear 1; damage 1; push! 1 dahan" }, { need: "2 moon 3 water 2 earth", fx: "fear 1; damage 1; push! 1 dahan" }, { need: "3 moon 4 water 3 earth 2 plant", fx: "damage 2" }], target: "any", src: "sacred", range: 1 }], cards: ["exaltation-of-tangled-growth", "foul-vapors-and-fetid-muck", "intractable-thickets-and-thorns", "open-shifting-waterways"], notes: [] },
    { id: "rising-heat-of-stone-and-sand", name: "Rising Heat of Stone and Sand", complexity: "low", set: "HorizonsOfSpiritIsland", elements: ["fire", "air", "earth"], traits: { heat: 1 }, setup: ["2@sands", "1@mountain"], growth: [{ pick: 1, options: ["reclaim all; gain 1; energy 1", "place 3 in mountain/sands; place 3 in mountain/sands", "gain 1; place 1; energy 2"] }], energy: ["1", "earth", "2", "3", "fire", "4", "5"], plays: ["1", "2", "2", "3", "4", "5+fire"], innates: [{ name: "Scorch with Waves of Heat", speed: "slow", levels: [{ need: "2 fire 2 air", fx: "damage 2 to e" }, { need: "3 fire 2 earth", fx: "damage 2" }, { need: "4 fire 1 air 3 earth", fx: "damage 2" }, { need: "5 fire 2 air 3 earth", fx: "each 1" }], target: "any", src: "sacred", range: 1 }], cards: ["call-on-herders-for-aid", "gift-of-searing-heat", "stinging-sandstorm", "sweltering-exhaustion"], notes: [] },
    { id: "sun-bright-whirlwind", name: "Sun-Bright Whirlwind", complexity: "low", set: "HorizonsOfSpiritIsland", elements: ["sun", "fire", "air"], traits: { tailwind: 1 }, setup: ["2@mountain"], growth: [{ pick: 1, options: ["reclaim all; energy 1; gain 1", "place 1; energy 4", "gain 1; place 4"] }], energy: ["1", "2", "sun", "3", "4+air", "6"], plays: ["1", "2", "3", "air", "4", "5+sun"], innates: [{ name: "Violent Windstorms", speed: "slow", levels: [{ need: "1 sun 2 air", fx: "push 1 e" }, { need: "2 sun 3 air", fx: "fear 1; push 2 e/t" }, { need: "2 sun 4 air", fx: "adjacent 1 { damage 2 }" }, { need: "3 sun 5 air", fx: "damage 4" }], target: "any", src: "presence", range: 1 }], cards: ["gift-of-the-sunlit-air", "gift-of-wind-sped-steps", "scatter-to-the-winds", "tempest-of-leaves-and-branches"], notes: [] },
    { id: "breath-of-darkness-down-your-spine", name: "Breath of Darkness Down Your Spine", complexity: "high", set: "Nature Incarnate", elements: ["moon", "air", "animal"], traits: { incarna: 1 }, setup: ["2@inland-dahan", "incarna@inland-dahan"], growth: [{ pick: 1, options: ["reclaim all; gain 1; incarna 9", "gain 1; place 3", "place 1; incarna 9; energy 1 per cards; energy 1"] }], energy: ["1", "2", "moon", "3", "3+[empower]", "4+animal", "5+air"], plays: ["2", "[drift 1]", "3", "moon", "reclaim", "4+air"], innates: [{ name: "Leave a Trail of Deathly Silence", speed: "fast", levels: [{ need: "2 moon 1 animal", fx: "damage 1" }, { need: "3 moon 1 air 1 animal", fx: "damage 1" }, { need: "4 moon 2 air 2 animal", fx: "damage 1" }, { need: "5 moon 2 air 3 animal", fx: "remove 1 inv" }], target: "any", src: "incarna", range: 0 }, { name: "Lost in the Endless Dark", speed: "slow", levels: [{ need: "2 moon 1 air", fx: "fear 1" }, { need: "4 moon 3 air", fx: "fear 2" }, { need: "3 moon 2 animal", fx: "own 1 { add 1 beasts }" }], target: "self" }], cards: ["emerge-from-the-dread-night-wind", "reach-from-the-infinite-darkness", "swallowed-by-the-endless-dark", "terror-of-the-hunted"], notes: ["Abducted pieces are removed for good and never escape; its growth loses a little energy instead."] },
    { id: "dances-up-earthquakes", name: "Dances Up Earthquakes", complexity: "high", set: "Nature Incarnate", elements: ["moon", "fire", "earth"], traits: {}, setup: ["2@highest", "1@mountain"], growth: [{ pick: 1, options: ["reclaim all; place 2", "reclaim all; gain 1", "gain 1; place 1", "place 3; reclaim 1; energy 1"] }], energy: ["1", "[drift 1]", "2", "+1", "3", "+1", "4+any"], plays: ["2", "[own 1 { gather 1 dahan }]", "moon+fire", "+0+[energy 1]", "earth", "3", "4"], innates: [{ name: "Land Creaks with Tension", speed: "fast", levels: [{ need: "1 earth", fx: "own 1 { add 1 quake }" }, { need: "1 moon 1 earth", fx: "own 1 { defend 2 }" }, { need: "1 moon 2 earth", fx: "own 1 { add 1 quake }" }, { need: "2 moon 3 earth", fx: "own 1 { defend 3 }" }], target: "self" }, { name: "Earth Shudders, Buildings Fall", speed: "slow", levels: [{ need: "2 fire 3 earth", fx: "damage 2 per quake to t/c" }, { need: "3 fire 4 earth", fx: "fear 1; adjacent 2 { damage 2 per quake to t/c }; quake -1" }, { need: "4 fire 5 earth", fx: "fear 2; each 1" }], target: "quake", src: "presence", range: 0 }], cards: ["inspire-a-winding-dance", "exaltation-of-echoed-steps", "gift-of-seismic-energy", "radiating-tremors", "resounding-footfalls-sow-dismay", "rumblings-portend-a-greater-quake"], notes: ["Impending cards are not modelled; it gets extra energy later in its tracks instead. Impending counts in thresholds are ignored."] },
    { id: "ember-eyed-behemoth", name: "Ember-Eyed Behemoth", complexity: "moderate", set: "Nature Incarnate", elements: ["fire", "earth", "plant"], traits: { incarna: 2 }, setup: ["2@jungle", "1@wetland", "incarna@jungle"], growth: [{ pick: 1, options: ["reclaim all; gain 1", "place 3 in jungle or presence; place 0", "gain 1; place 1; energy 3; worth -60"] }], energy: ["0", "1", "2+fire", "3", "earth", "4+plant", "5+fire"], plays: ["1", "2", "2", "3", "fire", "4"], innates: [{ name: "Smash, Stomp, and Flatten", speed: "slow", levels: [{ need: "2 fire 1 earth", fx: "damage 2" }, { need: "3 fire 1 earth 1 plant", fx: "damage 1; push! 1 dahan" }, { need: "4 fire 2 earth 1 plant", fx: "fear 1; damage 1" }, { need: "5 fire 2 earth 2 plant", fx: "damage 2; dahan-damage 2" }], target: "any", src: "incarna", range: 0 }], cards: ["blazing-intimidation", "exaltation-of-grasping-roots", "surging-lahar", "terrifying-rampage"], notes: [] },
    { id: "hearth-vigil", name: "Hearth-Vigil", complexity: "moderate", set: "Nature Incarnate", elements: ["sun", "earth", "animal"], traits: { community: 1, home: 1, "with-dahan": 1 }, setup: ["1@dahan1", "1@dahan2", "dahan@dahan1"], growth: [{ pick: 1, options: ["reclaim all; place 0", "gain 1; place 3 with dahan; energy 1", "place 2; energy 4"] }], energy: ["0+[own 1 { gather 1 dahan }]", "1+sun", "2", "3+animal", "4", "5+sun"], plays: ["1", "2", "air", "3", "animal", "4"], innates: [{ name: "Warn of Impending Conflict", speed: "fast", levels: [{ need: "2 sun 1 earth", fx: "own 1 { retaliate 2 }" }, { need: "3 sun 1 earth", fx: "own 1 { retaliate 4 }", instead: true }, { need: "4 sun 2 earth", fx: "own 1 { retaliate 2 per dahan }", instead: true }, { need: "5 sun 3 earth", fx: "each-own { retaliate 2 per dahan }", instead: true }], target: "self" }, { name: "Keep Watch for New Incursions", speed: "fast", levels: [{ need: "1 animal", fx: "gather 2 dahan" }, { need: "1 sun 2 air 3 animal", fx: "if dahan { skip explore; if building { skip build 1 } }" }, { need: "2 sun 3 air 4 animal", fx: "again 1" }], target: "any", src: "sacred", range: 1 }], cards: ["call-to-vigilance", "coordinated-raid", "favors-of-story-and-season", "surrounded-by-the-dahan"], notes: [] },
    { id: "relentless-gaze-of-the-sun", name: "Relentless Gaze of the Sun", complexity: "moderate", set: "Nature Incarnate", elements: ["sun", "fire"], traits: { relentless: 1 }, setup: ["2@sands", "1@mountain"], growth: [{ pick: 1, options: ["place 2"] }, { pick: 1, options: ["reclaim all; lost 1", "gain 1", "energy 2; energy 1 per terror; drift 1"] }], energy: ["1", "2+sun", "3+fire", "sun", "4+any", "5"], plays: ["1", "1", "2", "sun", "3", "reclaim", "4"], innates: [{ name: "Scorching Convergence", speed: "slow", levels: [{ need: "2 sun", fx: "damage 1 to t/c" }, { need: "3 sun 1 fire", fx: "damage 3; dahan-damage 3; no-cascade; add 1 blight" }, { need: "4 sun 2 fire 1 air", fx: "if kills>=1 { fear 3 }" }, { need: "5 sun 3 fire 2 air", fx: "damage 1 per presence" }], target: "any", src: "sacred", range: 1 }, { name: "Consider a Harmonious Nature", speed: "fast", levels: [{ need: "3 sun 1 moon", fx: "worth 10" }, { need: "3 sun 1 plant", fx: "own 1 { restore 1 }" }], target: "self" }], cards: ["blinding-glare", "focus-the-suns-rays", "unbearable-gaze", "wither-bodies-scar-stones"], notes: [] },
    { id: "towering-roots-of-the-jungle", name: "Towering Roots of the Jungle", complexity: "moderate", set: "Nature Incarnate", elements: ["sun", "moon", "plant"], traits: { incarna: 1 }, setup: ["1@jungle", "incarna@jungle", "vitality@jungle"], growth: [{ pick: 1, options: ["reclaim all; place 0", "gain 1; place 1; at-incarna { add 1 vitality }", "gain 1; place 0; incarna 9; energy 1"] }], energy: ["1", "2", "earth", "4", "plant", "6"], plays: ["1", "2", "sun", "3", "plant", "4"], innates: [{ name: "Shelter Under Towering Branches", speed: "slow", levels: [{ need: "1 sun 1 plant", fx: "gather 1 dahan" }, { need: "1 sun 1 earth 2 plant", fx: "gather 1 e" }, { need: "2 sun 1 earth 3 plant", fx: "gather 1 t" }, { need: "3 sun 2 earth 4 plant", fx: "gather 1 c" }], target: "any", src: "sacred", range: 0 }, { name: "Revoke Sanctuary and Cast Out", speed: "slow", levels: [{ need: "1 sun 1 moon 2 plant", fx: "fear 1; remove 1 e/t" }, { need: "2 sun 1 moon 3 plant", fx: "fear 1; remove 1 e/t" }, { need: "2 sun 2 moon 4 plant", fx: "fear 1; remove 1 inv" }], target: "inv", src: "incarna", range: 0 }], cards: ["blooming-of-the-rocks-and-trees", "boon-of-resilient-power", "entwine-the-fates-of-all", "radiant-and-hallowed-grove"], notes: ["The heart-tree's protection of pieces in its land is not modelled."] },
    { id: "wandering-voice-keens-delirium", name: "Wandering Voice Keens Delirium", complexity: "high", set: "Nature Incarnate", elements: ["sun", "air"], traits: { incarna: 3 }, setup: ["1@highest", "1@inland-dahan", "incarna@highest"], growth: [{ pick: 1, options: ["reclaim all; incarna 9; energy 1", "place 3; place 1", "gain 1; place 2; energy 1; element air 1"] }], energy: ["0", "1", "sun+moon", "2", "air", "4", "[incarna 1]"], plays: ["1", "2", "2", "3", "reclaim", "4"], innates: [{ name: "Inscrutable Journeying", speed: "fast", levels: [{ need: "1 air", fx: "incarna 1" }, { need: "3 air", fx: "incarna 1" }, { need: "5 air", fx: "incarna 1" }], target: "self" }, { name: "Mind-Shattering Song", speed: "slow", levels: [{ need: "1 moon 2 air", fx: "fear 1 per moon" }, { need: "1 sun 2 air", fx: "damage 1 per sun" }, { need: "1 sun 1 moon 4 air", fx: "destroy 1 per moon e/t" }], target: "strife", src: "sacred", range: 1 }], cards: ["exhale-confusion-and-delirium", "frightful-keening", "turmoils-touch", "twist-perceptions"], notes: [] },
    { id: "wounded-waters-bleeding", name: "Wounded Waters Bleeding", complexity: "high", set: "Nature Incarnate", elements: ["water", "animal"], traits: {}, setup: ["1@blight", "1@wetland"], growth: [{ pick: 1, options: ["reclaim all; gain 1; energy 1; if turn<=2 { sacrifice-target 1 }", "gain 1; place 2; if turn<=4 { sacrifice-target 1 }", "place 3; energy 3; lost 1; if turn<=4 { sacrifice-target 1 }"] }], energy: ["0+[plays 1]", "water", "[own 1 { gather 1 blight }]", "1+[plays 1]", "3", "4+fire", "5+any"], plays: ["1", "reclaim", "2"], innates: [{ name: "Swirl and Spill", speed: "slow", levels: [{ need: "2 water", fx: "push 2 e/dahan/blight" }, { need: "3 water 1 animal", fx: "fear 1; push 2 t" }, { need: "5 water 2 plant 3 animal", fx: "adjacent 1 { downgrade 3 t/c }" }], target: "any", src: "presence", range: 1 }, { name: "Sanguinary Taint", speed: "slow", levels: [{ need: "2 animal", fx: "fear 1; damage 1; push! 1 dahan" }, { need: "1 water 3 animal", fx: "damage 1; add 1 beasts" }, { need: "2 fire 2 water 5 animal", fx: "fear 1; damage 4; add 1 disease" }], target: "any", src: "presence", range: 1 }], cards: ["blood-water-and-bloodlust", "boon-of-corrupted-blood", "draw-to-the-waters-edge", "wrack-with-pain-and-grief"], notes: ["Healing cards are simplified: the spirit loses one presence a turn until turn four, then stops."] }
  ];

  // web/data/aspects.json
  var aspects_default = [
    { id: "pandemonium", spirit: "lightnings-swift-strike", name: "Pandemonium", dropInnates: ["Thundering Destruction"], innates: [{ name: "Lightning-Torn Skies Incite Pandemonium", speed: "slow", src: "sacred", range: 1, target: "inv", levels: [{ need: "3 fire 2 air", fx: "fear 2; add 1 strife" }, { need: "4 fire 3 air", fx: "fear 2; add 1 strife" }, { need: "5 fire 4 air 1 moon", fx: "fear 3; add 1 strife" }, { need: "5 fire 5 air 2 moon", fx: "fear 4; add 1 strife" }] }] },
    { id: "wind", spirit: "lightnings-swift-strike", name: "Wind", traits: { quick: 0 }, innates: [{ name: "Exaltation of the Storm-Wind", speed: "fast", target: "another", levels: [{ need: "1 air", fx: "fast 1; me { fast 1 }" }, { need: "3 air", fx: "range 1; me { range 1 }" }, { need: "4 air 1 water", fx: "own 1 { push 2 e }; me { own 1 { push 2 e } }" }, { need: "5 air 2 water", fx: "again 1" }] }], notes: ["The storm-wind may also speed up major powers here."] },
    { id: "immense", spirit: "lightnings-swift-strike", name: "Immense", traits: { "half-energy": 2 }, notes: ["The free elements from unused plays and from major powers are not modelled."], unsure: true },
    { id: "sparking", spirit: "lightnings-swift-strike", name: "Sparking", dropInnates: ["Thundering Destruction"], dropCards: ["raging-storm"], cards: ["smite-the-land-with-fulmination"], innates: [{ name: "Gift of the Sparking Sky", speed: "fast", target: "spirit", levels: [{ need: "2 sun 5 fire 3 air", fx: "own 1 { each 1 }" }, { need: "2 fire 2 air", fx: "gain minor 1" }, { need: "1 sun 3 fire 2 air", fx: "energy 1" }] }], notes: ["The extra card play is replaced by 1 Energy, and the spark hits one of the target's own lands."], unsure: true },
    { id: "sunshine", spirit: "river-surges-in-sunlight", name: "Sunshine", startEnergy: 1, dropCards: ["boon-of-vigor"], innates: [{ name: "Boon of Sunshine's Promise", speed: "fast", target: "another", levels: [{ need: "2 sun", fx: "energy 1 per track; energy -1" }, { need: "3 sun 1 water", fx: "me { energy 1 per track; energy -1 }" }, { need: "4 sun 2 water", fx: "own 1 { if dahan { remove 1 blight } }" }] }] },
    { id: "travel", spirit: "river-surges-in-sunlight", name: "Travel", traits: { "sacred-in": 0, gathering: 1 }, innates: [{ name: "Travel on the River's Back", speed: "fast", target: "self", levels: [{ need: "0 sun", fx: "own 1 { gather 1 dahan }; own 1 { gather 1 dahan }" }] }], notes: ["Dahan move one land each turn instead of along the whole chain of presence."] },
    { id: "haven", spirit: "river-surges-in-sunlight", name: "Haven", dropInnates: ["Massive Flooding"], innates: [{ name: "Call to a Sunlit Haven", speed: "fast", src: "sacred", range: 0, target: "any", levels: [{ need: "1 sun 1 water", fx: "defend 1 per track" }, { need: "1 sun 2 water 1 earth", fx: "adjacent 1 { if presence { defend 1 per track } }" }, { need: "1 sun 1 animal", fx: "gather 1 per track dahan" }, { need: "1 sun 1 water 2 plant", fx: "choose { remove 1 per track e | remove 1 per 2 track t | remove 1 per 3 track c }" }] }], notes: ["Removed health is spent on one kind of invader."] },
    { id: "might", spirit: "vital-strength-of-the-earth", name: "Might", traits: { "sacred-defend": 0 }, innates: [{ name: "Earth Moves with Vigor and Might", speed: "fast", target: "self", levels: [{ need: "1 sun 2 earth", fx: "boost 1" }, { need: "2 plant 3 earth", fx: "boost 1" }, { need: "1 sun 3 plant", fx: "gain 1" }] }], notes: ["The extra card play for 1 Energy is not modelled."] },
    { id: "resilience", spirit: "vital-strength-of-the-earth", name: "Resilience", traits: { "sacred-defend": 0, anchor: 8 } },
    { id: "nourishing", spirit: "vital-strength-of-the-earth", name: "Nourishing", traits: { "sacred-defend": 0 }, dropCards: ["a-year-of-perfect-stillness"], cards: ["voracious-growth"], innates: [{ name: "Imbue with Nourishing Vitality", speed: "fast", src: "sacred", range: 1, target: "!blight", levels: [{ need: "1 water 1 plant", fx: "gather 1 dahan" }, { need: "1 water 2 plant", fx: "add 1 vitality" }, { need: "1 water 1 earth 2 plant", fx: "dahan-hp 2; if dahan>=2 { add 1 dahan }" }] }], notes: ["The extra minor power after gaining a major is not modelled."] },
    { id: "foreboding", spirit: "shadows-flicker-like-flame", name: "Foreboding", traits: { "dahan-range": 0 }, innates: [{ name: "Stretch Out Coils of Foreboding Dread", speed: "fast", src: "presence", range: 2, target: "any", levels: [{ need: "2 air", fx: "range 2" }, { need: "2 fire", fx: "fear 1; if 1 moon { push 1 e }" }, { need: "2 moon 4 air", fx: "fear 2; push 2 e" }, { need: "1 moon", fx: "worth 5" }] }], notes: ["Dread pushes invaders only for the fear this innate makes, and its reach is +2 Range on everything."] },
    { id: "reach", spirit: "shadows-flicker-like-flame", name: "Reach", traits: { "dahan-range": 2 }, notes: ["Range is ignored for one power each turn, not for growth."] },
    { id: "madness", spirit: "shadows-flicker-like-flame", name: "Madness", traits: { "dahan-range": 0, madness: 1 } },
    { id: "amorphous", spirit: "shadows-flicker-like-flame", name: "Amorphous", traits: { "dahan-range": 0, drift: 1 }, notes: ["Presence steps to adjacent lands only, not to far-off Dahan."] },
    { id: "dark-fire", spirit: "shadows-flicker-like-flame", name: "Dark Fire", traits: { "dahan-range": 0, "dark-fire": 1 }, cards: ["unquenchable-flames"], notes: ["Presence is not pushed away from destruction."] },
    { id: "regrowth", spirit: "a-spread-of-rampant-green", name: "Regrowth", traits: { regen: 0 }, setupAdd: ["lost 13"], dropInnates: ["All-Enveloping Green"], innates: [{ name: "Unbelievable Regrowth", speed: "slow", src: "presence", range: 1, target: "jungle/wetland", levels: [{ need: "1 water 3 plant", fx: "restore 1" }, { need: "2 water 4 plant", fx: "restore 1" }, { need: "3 water 5 plant", fx: "adjacent 1 { restore 1 }" }] }], notes: ["Targets jungle and wetland even with 2 water 3 plant."] },
    { id: "tangles", spirit: "a-spread-of-rampant-green", name: "Tangles", dropInnates: ["Creepers Tear into Mortar"], dropCards: ["gift-of-proliferation"], cards: ["belligerent-and-aggressive-crops"], innates: [{ name: "Impenetrable Tangles of Greenery", speed: "fast", src: "presence", range: 0, target: "any", levels: [{ need: "1 sun 2 plant", fx: "add 1 wilds" }, { need: "2 sun 3 plant", fx: "push 1 e" }, { need: "2 sun 4 plant", fx: "isolate" }, { need: "3 sun 5 plant", fx: "downgrade 1 c; add 1 wilds" }] }] },
    { id: "warrior", spirit: "thunderspeaker", name: "Warrior", dropCards: ["manifestation-of-power-and-glory"], cards: ["call-to-bloodshed"], dropInnates: ["Lead the Furious Assault"], innates: [{ name: "Lead the Warriors to Battle", speed: "slow", src: "presence", range: 0, target: "dahan", levels: [{ need: "1 sun 2 fire", fx: "if t/c { fear 1 }; damage 1" }, { need: "3 sun 3 fire", fx: "damage 1 per dahan" }] }], notes: ["The raiding damage when Dahan and presence move together is not modelled."] },
    { id: "tactician", spirit: "thunderspeaker", name: "Tactician", growth: [{ pick: 1, options: ["reclaim all; gain 1; gain 1", "place 2 with dahan; place 1 with dahan", "gain 1; place 0; energy 1; choose { element sun 1 | element fire 1 }"] }] },
    { id: "enticing", spirit: "bringer-of-dreams-and-nightmares", name: "Enticing", dropInnates: ["Night Terrors"], innates: [{ name: "Enticing and Lulling Dreams", speed: "fast", src: "presence", range: 1, target: "any", levels: [{ need: "2 moon 1 air", fx: "weaken 1" }, { need: "2 moon 2 animal", fx: "gather 1 e/t" }, { need: "3 moon 2 air 1 animal", fx: "weaken 1" }, { need: "4 moon 3 air 2 animal", fx: "gather 4 e/t" }] }], notes: ["Weakening removes one attacker's damage instead of 1 from every attacker."], unsure: true },
    { id: "violence", spirit: "bringer-of-dreams-and-nightmares", name: "Violence", startEnergy: 1, traits: { dream: 2 }, dropCards: ["dreams-of-the-dahan"], cards: ["bats-scout-for-raids-by-darkness"], notes: ["The doubled plays for damaging cards are not modelled, so the real aspect is stronger than this."], unsure: true },
    { id: "deeps", spirit: "oceans-hungry-grasp", name: "Deeps", dropInnates: ["Pound Ships to Splinters", "Ocean Breaks the Shore"], innates: [{ name: "Water Eats Away the Deep Roots of Earth", speed: "slow", src: "presence", range: 1, target: "coast", levels: [{ need: "2 water", fx: "quake 1; worth 20" }, { need: "3 water", fx: "any 1 { if coast { quake 1; worth 15 } }" }, { need: "3 moon 4 water 3 earth", fx: "any 1 { if coast { quake 1; worth 15 } }" }] }, { name: "Reclaimed by the Deeps", speed: "slow", src: "presence", range: 1, target: "coast", levels: [{ need: "2 water", fx: "damage 1 per quake to t/c" }, { need: "2 moon 3 water", fx: "again 1" }] }], notes: ["Deeps are shown as quake markers. Lands never sink, so the real aspect is stronger late in the game."], unsure: true },
    { id: "encircle", spirit: "sharp-fangs-behind-the-leaves", name: "Encircle", traits: { "with-beasts": 0, "beast-range": 1 }, dropInnates: ["Ranging Hunt"], innates: [{ name: "Encircle the Unsuspecting Prey", speed: "slow", src: "presence", range: 1, target: "any", levels: [{ need: "1 plant 2 animal", fx: "gather 1 beasts; if beasts { damage 1 }" }, { need: "1 moon 3 animal", fx: "if near-or-in beasts>=2 { damage 1 }" }, { need: "1 moon 2 plant 4 animal", fx: "damage 1 per near-beasts max 5" }] }] },
    { id: "unconstrained", spirit: "sharp-fangs-behind-the-leaves", name: "Unconstrained", traits: { predator: 2 }, dropInnates: ["Ranging Hunt"], innates: [{ name: "Ranging Hunt", speed: "fast", src: "presence", range: 1, target: "any", levels: [{ need: "2 animal", fx: "gather 1 beasts" }, { need: "2 plant 3 animal", fx: "damage 1 per beasts" }, { need: "2 animal", fx: "push 2 beasts" }] }], notes: ["Prepared beasts arrive one every second turn."] },
    { id: "spreading-hostility", spirit: "keeper-of-the-forbidden-wilds", name: "Spreading Hostility", startEnergy: 1, traits: { "sacred-badlands": 1, "half-energy": 1 }, growth: [{ pick: 2, options: ["reclaim all; energy 1", "gain 1", "place 3 with wilds/presence; energy 1", "element fire 1; drift 2; own 1 { damage 1 }"] }] },
    { id: "transforming", spirit: "heart-of-the-wildfire", name: "Transforming", traits: { transform: 1 }, dropInnates: ["The Burned Land Regrows"], innates: [{ name: "Exaltation of the Transforming Flame", speed: "fast", target: "another", levels: [{ need: "4 fire 1 plant", fx: "forget; gain 1; element any 1; me { forget; gain 1; element any 1 }" }, { need: "3 fire 1 earth 2 plant", fx: "pay 1 { own 1 { replace 1 blight with badlands } }; me { pay 1 { own 1 { replace 1 blight with badlands } } }" }, { need: "1 sun 3 fire 1 animal", fx: "own 1 { replace 1 e with beasts }; me { own 1 { replace 1 e with beasts } }" }] }] },
    { id: "locus", spirit: "serpent-slumbering-beneath-the-island", name: "Locus", traits: { incarna: 1 }, setupAdd: ["1@#5", "incarna@#5"], dropCards: ["elemental-aegis"], cards: ["pull-beneath-the-hungry-earth"], energy: ["1+fire", "any", "reclaim+earth", "6", "any", "12"], dropInnates: ["Serpent Wakes in Power"], innates: [{ name: "Strength of the Waking Island", speed: "fast", target: "self", levels: [{ need: "2 water 1 earth", fx: "pay 1 { repeat-gift 1 cap 1 }" }, { need: "2 moon 2 earth 1 plant", fx: "at-incarna { add 1 vitality }" }] }], notes: ["Repeats cost 1 Energy, reach only cards of cost 1 or less, and follow normal targeting."], unsure: true },
    { id: "intensify", spirit: "shifting-memory-of-ages", name: "Intensify", innates: [{ name: "Intensify Through Understanding", speed: "fast", target: "self", levels: [{ need: "0 sun", fx: "if resource>=1 { choose { resource -1; boost 1; worth -20 | resource -1; fast 1; worth -20 | worth 1 } }" }] }], notes: ["Markers can add damage or speed up a power. The other six uses are not modelled."], unsure: true },
    { id: "mentor", spirit: "shifting-memory-of-ages", name: "Mentor", dropInnates: ["Observe the Ever-Changing World"], growth: [{ pick: 1, options: ["reclaim all; place 0", "gain 1; gain 1; place 2", "place 1; energy 2", "energy 9"] }], innates: [{ name: "Share Mentorship and Expertise", speed: "fast", target: "self", levels: [{ need: "1 air", fx: "resource 2" }] }], notes: ["Both gained cards are picked from a full draw, and cards are not handed to other spirits."], unsure: true },
    { id: "lair", spirit: "lure-of-the-deep-wilderness", name: "Lair", traits: { enthrall: 0, incarna: 1, lair: 6 }, setupAdd: ["incarna@#8"], dropInnates: ["Forsake Society to Chase After Dreams"], innates: [{ name: "Society Dissolves at the Beckoning Heart", speed: "fast", src: "incarna", range: 0, target: "any", levels: [{ need: "1 moon", fx: "downgrade 1 per 3 explorer t/c" }, { need: "3 moon 1 air", fx: "gather 1 e/t; gather 1 dahan" }, { need: "4 moon 1 air", fx: "gather 1 per 6 explorer e/t" }] }], notes: ["Pieces can still leave the lair, and the three spare presence are kept."], unsure: true },
    { id: "stranded", spirit: "shroud-of-silent-mist", name: "Stranded", traits: { drift: 2 }, innates: [{ name: "Stranded in the Shifting Mist", speed: "fast", src: "presence", range: 0, target: "any", levels: [{ need: "0 sun", fx: "isolate" }] }] }
  ];

  // web/data/fear.json
  var fear_default = [
    { name: "Fear of the Unseen", levels: ["players { if sacred { remove 1 e/t } }", "players { if all-presence { remove 1 e/t } }", "players { if sacred { remove 1 c } else { if all-presence { remove 1 e/t } } }"] },
    { name: "Scapegoats", levels: ["every { destroy 1 per town e }", "every { destroy 1 per town e; destroy 2 per city e }", "every { if t/c { destroy all e }; destroy 1 per city t }"] },
    { name: "Emigration Accelerates", levels: ["players { if coast { remove 1 e } }", "players { if coast { remove 1 e/t } }", "players { remove 1 e/t }"] },
    { name: "Dahan on their Guard", levels: ["every { defend 1 per dahan }", "every { if dahan { defend 1; defend 1 per dahan } }", "every { defend 2 per dahan }"] },
    { name: "Tall Tales of Savagery", levels: ["players { if dahan { remove 1 e } }", "players { if dahan { choose { remove 2 e | remove 1 t } } }", "every { if dahan { choose { remove 2 e | remove 1 t } }; if dahan>=2 { remove 1 c } }"] },
    { name: "Retreat!", levels: ["players { if inland { push 2 e } }", "players { if inland { push 3 e/t } }", "players { push all e/t }"] },
    { name: "Dahan Raid", levels: ["players { if dahan { damage 1 } }", "players { damage 1 per dahan }", "players { damage 2 per dahan }"] },
    { name: "Dahan Enheartened", levels: ["players { choose { if inv { gather 1 dahan } | if inv { push 1 dahan } } }", "players { gather 2 dahan; if dahan { damage 1 } }", "players { gather 2 dahan; damage 1 per dahan }"] },
    { name: "Avoid the Dahan", levels: ["every { if dahan>=2 { skip explore } }", "every { if dahan>towns { skip build } }", "every { if dahan { skip build } }"] },
    { name: "Seek Safety", levels: ["players { if near t/c { push 1 e } }", "players { choose { if t/c { gather 1 e } | if c { gather 1 t } } }", "players { if !c { choose { remove 1 t; remove 1 e | remove 3 e } } }"] },
    { name: "Wary of the Interior", levels: ["players { if inland { remove 1 e } }", "players { if inland { remove 1 e/t } }", "players { remove 1 e/t }"] },
    { name: "Belief Takes Root", levels: ["every { if all-presence { defend 2 } }", "every { if all-presence { defend 2 }; if sacred { if inv { energy 1 } } }", "players { if all-presence { remove 1 t } }"] },
    { name: "Isolation", levels: ["players { if inv==1 { remove 1 e/t } }", "players { if inv<=2 { remove 1 e/t } }", "players { if inv<=2 { remove 1 inv } }"] },
    { name: "Overseas Trade Seem Safer", levels: ["every { if coast { defend 3 } }", "every { if coast { defend 6; if t { skip build } } }", "every { if coast { defend 9; skip build } }"] },
    { name: "Trade Suffers", levels: ["every { if c { skip build } }", "players { if coast { replace 1 t with e } }", "players { if coast { downgrade 1 t/c } }"] },
    { name: "Demoralized", levels: ["every { defend 1 }", "every { defend 2 }", "every { defend 3 }"] },
    { name: "Plan for Departure", levels: ["players { if coast { gather 1 t } }", "players { if coast { gather 1 e/t } }; every { if coast { defend 2 } }", "players { if coast { gather 2 e/t } }; every { if coast { defend 4 } }"] },
    { name: "Tread Carefully", levels: ["players { if dahan { skip ravage } else { if near dahan>=5 { skip ravage } } }", "players { if dahan { skip ravage } else { if near dahan>=3 { skip ravage } } }", "players { if dahan { skip ravage } else { if near dahan { skip ravage } } }"] },
    { name: "Dahan Attack", levels: ["players { if dahan { remove 1 e } }", "players { damage 1 per dahan }", "players { if t/c { gather 1 dahan; damage 2 per dahan } }"] },
    { name: "Explorers are Reluctant", levels: ["boards { skip explore }", "no-explore", "no-explore"] },
    { name: "Immigration Slows", levels: ["boards { skip build }", "no-build", "no-build"] },
    { name: "Flee the Pestilent Land", levels: ["players { if disease { remove 1 e/t } }", "players { if disease { remove 1 t; remove 1 e } else { if inland { remove 1 e } } }", "players { if disease { remove 1 c; remove 1 t } else { if inland { remove 1 e/t } } }"] },
    { name: "Quarantine", levels: ["every { if coast { skip explore } }", "every { if coast { skip explore }; if disease { isolate } }", "every { if coast { skip explore }; if disease { skip all } }"] },
    { name: "Too Many Monsters", levels: ["players { if beasts { remove 1 e/t } }", "players { if beasts { remove 1 e; remove 1 t } else { if near beasts { remove 1 e } } }", "players { if beasts { remove 2 e; remove 2 t } else { if near beasts { remove 1 e/t } } }"] },
    { name: "Panicked by Wild Beasts", levels: ["players { if near-or-in beasts { add 1 strife } }", "players { if near-or-in beasts { add 1 strife } }; every { if beasts { skip explore; skip build } }", "players { if near-or-in beasts { add 1 strife } }; every { if beasts { skip all } }"] },
    { name: "Depart the Dangerous Land", levels: ["players { if beasts/disease { remove 1 e } else { if dahan>=2 { remove 1 e } } }", "players { if beasts/disease { remove 1 e/t } else { if dahan>=2 { remove 1 e/t } } }", "players { if beasts/disease { remove 1 c; remove 1 e } else { if dahan>=2 { remove 1 c; remove 1 e } } }"] },
    { name: "Unrest", levels: ["players { if t { add 1 strife } }", "players { if t { add 1 strife } }; every { if strife { frail 1 } }", "players { add 1 strife }; every { if strife { frail 1 } }"] },
    { name: "Panic", levels: ["players { if beasts/disease/dahan { add 1 strife } }", "players { if beasts/disease/dahan { add 1 strife } }; every { if strife { frail 1 } }", "players { add 1 strife }; every { if strife { frail 1 } }"] },
    { name: "Discord", levels: ["players { if inv>=2 { add 1 strife } }", "players { if inv>=2 { add 1 strife } }; every { discord 1 }", "players { if inv>=2 { add 1 strife } }; every { brawl 9 }"] },
    { name: "Dahan Threaten", levels: ["players { if dahan { add 1 strife } }", "players { if dahan { add 1 strife } }; every { if strife { frail 1 } }", "players { if dahan { add 1 strife } }; every { if strife { damage 1 per dahan } }"] },
    { name: "Sense of Dread", levels: ["boards { if ravaging { remove 1 e } }", "boards { if ravaging { remove 1 e/t } }", "boards { if ravaging { remove 1 inv } }"] },
    { name: "Flee from Dangerous Lands", levels: ["boards { if badlands/wilds/dahan { push 1 e/t } }", "boards { if badlands/wilds/dahan { remove 1 e/t } }", "boards { if badlands/wilds/dahan { remove 1 inv } else { remove 1 e/t } }"] },
    { name: "Dahan Reclaim Fishing Grounds", levels: ["players { if coast { damage 1 per dahan } }", "players { if coast { gather 1 dahan; damage 1 per dahan } }", "players { if coast { gather 1 dahan; damage 2 per dahan } }"] },
    { name: "Beset by Many Troubles", levels: ["every { if badlands/beasts/disease/wilds/strife { defend 3 } }", "every { if badlands/beasts/disease/wilds/strife { defend 5 } else { if near badlands/beasts/disease/wilds/strife>=3 { defend 5 } } }", "every { defend 3 per tokens; each-adjacent { fear 0 } }"] },
    { name: "Nerves Fray", levels: ["players { if !ravaging { add 1 strife } }", "players { if !ravaging { add 2 strife } }", "players { if !ravaging { add 2 strife } }; fear 1 per players"] },
    { name: "Theological Strife", levels: ["players { if all-presence { add 1 strife } }", "players { if all-presence { add 1 strife } }; energy 1", "players { if all-presence { add 1 strife } }; every { brawl 9 }"] },
    { name: "Angry Mobs", levels: ["players { if t { replace 1 t with 2 e; fear 1 } }", "every { destroy 1 per 2 explorer e/t }", "every { destroy 1 per 2 explorer inv }"] },
    { name: "Mimic the Dahan", levels: ["players { if dahan>=2 { remove 1 e/t } }", "players { if dahan>=2 { replace 1 e/t with dahan } }", "players { if dahan { replace 1 e/t with dahan } else { if near dahan>=3 { replace 1 e/t with dahan } } }"] },
    { name: "Depopulation", levels: ["boards { replace 1 t with e }", "boards { remove 1 t }", "boards { choose { remove 1 t | replace 1 c with t } }"] },
    { name: "Communities in Disarray", levels: ["soften-buildings 1; no-heal-all", "soften-buildings 1; no-heal-all", "soften-buildings 2; no-heal-all"] },
    { name: "Spreading Timidity", levels: ["players { isolate }", "players { isolate; defend 2 }", "players { isolate; defend 4 }"] },
    { name: "Civil Unrest", levels: ["boards { if !ravaging { if t/c { add 1 strife } } }", "boards { if !ravaging { if t/c { add 1 strife } } }; every { discord 1 }", "boards { add 1 strife }; every { discord 1 }"] },
    { name: "Dahan Gain the Edge", levels: ["players { if dahan { defend 2 } }", "players { if dahan { damage 1; defend 3 } }", "players { if dahan { damage 2; defend 4 } }"] },
    { name: "Daunted by the Dahan", levels: ["fear 1 per players; every { guard 3 }", "fear 1 per players; every { if dahan { defend 3; guard 3 } }", "fear 1 per players; every { if dahan { defend 3; guard 3; isolate } }"] },
    { name: "Distracted by Local Troubles", levels: ["boards { if ravaging { damage 1 } }", "boards { if ravaging { damage 2 } }", "boards 2 { if ravaging { damage 2 } }"] },
    { name: "Restlessness", levels: ["players { if !building { push 1 e/t } }", "players { if !building { push 3 e/t } }", "players { if !building { remove 3 e/t } }"] },
    { name: "Seek Company", levels: ["boards { if inv>=2 { gather 1 e } }", "boards { if inv>=2 { gather 3 e/t } }", "boards { if inv>=2 { gather 4 e/t } }"] },
    { name: "Struggles over Farmland", levels: ["players { if blight { add 1 strife } }", "players { if blight/t { add 1 strife } }", "players { add 1 strife }; every { if blight { brawl 1 } }"] },
    { name: "Supply Chains Abandoned", levels: ["boards { isolate }", "boards { isolate; if t/c { skip build } }", "boards 2 { isolate; if t/c { skip build } }"] },
    { name: "Unsettled", levels: ["boards { if beasts/strife/dahan { downgrade 1 t/c } }", "boards { if beasts/strife/dahan { choose { downgrade 1 t/c | skip build 1 } } }", "boards { if beasts/strife/dahan { choose { remove 1 inv | skip build 1 } } }"] }
  ];

  // web/data/blight.json
  var blight_default = [
    { name: "Downward Spiral", blight: 5, healthy: false, now: "", nowEach: "", each: "sacrifice-target 1" },
    { name: "Memory Fades to Dust", blight: 4, healthy: false, now: "", nowEach: "", each: "choose { forget | sacrifice-target 1 }" },
    { name: "Back Against the Wall", blight: 2, healthy: false, now: "", nowEach: "", each: "energy 2" },
    { name: "Promising Farmlands", blight: 4, healthy: false, now: "boards { if inland { if !t/c { add 1 t; add 1 c } } }", nowEach: "", each: "" },
    { name: "Disintegrating Ecosystem", blight: 5, healthy: false, now: "boards { if beasts { destroy 1 beasts } }; boards { if t/c { add 1 blight } }", nowEach: "", each: "" },
    { name: "Aid from Lesser Spirits", blight: 2, healthy: false, now: "", nowEach: "gain minor 1", each: "" },
    { name: "Tipping Point", blight: 5, healthy: false, now: "", nowEach: "sacrifice-target 3", each: "" },
    { name: "Erosion of Will", blight: 3, healthy: false, now: "fear 2 per players", nowEach: "sacrifice-target 1; energy -1", each: "" },
    { name: "A Pall upon the Land", blight: 3, healthy: false, now: "boards { remove 1 t }", nowEach: "sacrifice-target 1", each: "" },
    { name: "Unnatural Proliferation", blight: 3, healthy: false, now: "boards { if dahan { add 1 dahan } }; boards { add 2 c }", nowEach: "place 0", each: "" },
    { name: "All Things Weaken", blight: 3, healthy: false, now: "", nowEach: "", each: "every { defend -1 }" },
    { name: "Thriving Communities", blight: 4, healthy: false, now: "boards 4 { if e/t { upgrade 1 } }", nowEach: "", each: "" },
    { name: "Power Corrodes the Spirit", blight: 4, healthy: false, now: "", nowEach: "", each: "if turn<=99 { worth 0 }; sacrifice-target 1" },
    { name: "Untended Land Crumbles", blight: 4, healthy: false, now: "", nowEach: "", each: "choose { pay 3 { worth 1 } | sacrifice-target 1 }" },
    { name: "Invaders find the Land to their Liking", blight: 2, healthy: true, now: "", nowEach: "", each: "" },
    { name: "Strong Earth Shatters Slowly", blight: 2, healthy: true, now: "players { if near-or-in blight { add 1 blight } }", nowEach: "", each: "" },
    { name: "Attenuated Essence", blight: 4, healthy: false, now: "", nowEach: "", each: "sacrifice-target 1" },
    { name: "Blight Corrodes the Spirit", blight: 4, healthy: false, now: "", nowEach: "", each: "sacrifice-target 1" },
    { name: "Burn Brightest Before the End", blight: 2, healthy: false, now: "", nowEach: "place 0", each: "" },
    { name: "Intensifying Exploitation", blight: 5, healthy: false, now: "", nowEach: "", each: "every { defend -2 }" },
    { name: "Shattered Fragments of Power", blight: 2, healthy: false, now: "", nowEach: "gain major 1; energy 2", each: "" },
    { name: "Slow Dissolution of Will", blight: 3, healthy: false, now: "", nowEach: "", each: "sacrifice-target 1; own 1 { add 1 wilds }" },
    { name: "The Border of Life and Death", blight: 1, healthy: true, now: "", nowEach: "sacrifice-target 1", each: "sacrifice-target 1; energy 1" },
    { name: "Thriving Crops", blight: 2, healthy: true, now: "boards 3 { build }", nowEach: "", each: "" }
  ];

  // web/data/boards.json
  var boards_default = {
    A: { envelope: [1, 6, 8, 7, 5, 4, 3], boundaries: [[5, 3], [4], [6, 5, 3]], internal_adjacencies: [[1, 2], [1, 4], [1, 5], [1, 6], [2, 3], [2, 4], [3, 4], [4, 5], [5, 6], [5, 7], [5, 8], [6, 8], [7, 8]], terrains: "MWJSWMSJ", pieces: { "2": { dahan: 1, c: 1 }, "3": { dahan: 2 }, "4": { blight: 1 }, "6": { dahan: 1 }, "7": { dahan: 2 }, "8": { t: 1 } }, at: [[0.144, 0, 0.055], [0.123, 0.662, -0.042], [0, 0.909, 0.028], [0.614, 0.75, 2e-3], [0.647, 0.733, -1e-3], [0.894, 6e-3, -0.047], [1.24, 0.867, 0.03], [1.115, 0.248, -0.035]] },
    B: { envelope: [1, 6, 8, 7, 4, 3], boundaries: [[6, 3], [4], [6, 4]], internal_adjacencies: [[1, 2], [1, 4], [1, 5], [1, 6], [2, 3], [2, 4], [3, 4], [4, 5], [4, 7], [5, 6], [5, 7], [6, 7], [6, 8], [7, 8]], terrains: "WMSJSWMJ", pieces: { "1": { dahan: 1 }, "2": { c: 1 }, "3": { dahan: 2 }, "4": { blight: 1 }, "6": { t: 1 }, "7": { dahan: 1 }, "8": { dahan: 2 } }, at: [[0.226, 0, -0.012], [0.057, 0.591, -3e-3], [0.051, 0.937, 0.053], [0.502, 0.618, -6e-3], [0.759, 0.506, 0.056], [0.978, 0.218, 0.044], [0.835, 0.531, 0.058], [1.24, 0.726, 0.036]] },
    C: { envelope: [1, 6, 8, 7, 4, 3], boundaries: [[5, 3], [3, 1], [3]], internal_adjacencies: [[1, 2], [1, 5], [1, 6], [2, 3], [2, 4], [2, 5], [3, 4], [4, 5], [4, 7], [5, 6], [5, 7], [6, 7], [6, 8], [7, 8]], terrains: "JSMJWSMW", pieces: { "1": { dahan: 1 }, "2": { c: 1 }, "3": { dahan: 2 }, "5": { dahan: 2, blight: 1 }, "6": { dahan: 1 }, "7": { t: 1 } }, at: [[0.33, 0.238, 0.03], [0.24, 0.372, 6e-3], [0.312, 0.923, 0.032], [0.39, 0.848, 7e-3], [0.576, 0.421, 4e-3], [0.663, 0.3, 0.023], [1.153, 0.516, -0.016], [1.088, 0.056, 0.028]] },
    D: { envelope: [1, 8, 7, 6, 4, 3], boundaries: [[1], [4, 1], [5, 2]], internal_adjacencies: [[1, 2], [1, 5], [1, 7], [1, 8], [2, 3], [2, 4], [2, 5], [3, 4], [4, 5], [4, 6], [5, 6], [5, 7], [6, 7], [7, 8]], terrains: "WJWSMJSM", pieces: { "1": { dahan: 2 }, "2": { c: 1, dahan: 1 }, "5": { dahan: 1, blight: 1 }, "7": { t: 1, dahan: 2 } }, at: [[0.132, 0.152, 0.032], [0.099, 0.447, 0.028], [0.042, 0.679, 0.027], [0.57, 0.773, 0.046], [0.737, 0.593, 0.035], [0.908, 0.822, 0.012], [0.861, 0.458, 0.035], [1.038, 0.127, 0.04]] },
    E: { envelope: [1, 7, 8, 6, 4, 3], boundaries: [[4, 2], [2], [6, 3]], internal_adjacencies: [[1, 2], [1, 5], [1, 7], [2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [4, 6], [4, 7], [5, 7], [6, 7], [6, 8], [7, 8]], terrains: "SMJWMSJW", pieces: { "1": { dahan: 1 }, "2": { c: 1 }, "3": { dahan: 2 }, "4": { blight: 1 }, "5": { dahan: 1 }, "7": { t: 1 }, "8": { dahan: 2 } }, at: [[0.189, 0.127, 0.042], [0.103, 0.585, 0.033], [0.215, 0.865, 0.029], [0.8, 0.828, -0.02], [0.369, 0.446, -5e-3], [0.951, 0.585, -0.041], [0.749, 0.352, -0.015], [1.162, 0.105, -0.041]] },
    F: { envelope: [1, 6, 8, 7, 4, 3], boundaries: [[4, 1], [3], [5, 2]], internal_adjacencies: [[1, 2], [1, 5], [1, 6], [2, 3], [2, 4], [2, 5], [3, 4], [4, 5], [4, 7], [4, 8], [5, 6], [5, 8], [6, 8], [7, 8]], terrains: "SJWMJMWS", pieces: { "1": { dahan: 2 }, "2": { c: 1 }, "3": { dahan: 1 }, "4": { blight: 1 }, "5": { dahan: 1 }, "6": { dahan: 2 }, "8": { t: 1 } }, at: [[0.333, 0.343, -0.06], [0.274, 0.646, 2e-3], [0.079, 0.926, 0.05], [0.502, 0.756, -1e-3], [0.455, 0.548, -0.011], [1.106, 0.196, 0.06], [0.939, 0.978, -9e-3], [1.178, 0.394, 0.06]] },
    G: { envelope: [1, 6, 8, 7, 4, 3], boundaries: [[4, 2], [3], [6, 4]], internal_adjacencies: [[1, 2], [1, 6], [2, 3], [2, 4], [2, 5], [2, 6], [3, 4], [4, 5], [4, 7], [5, 6], [5, 7], [5, 8], [6, 8], [7, 8]], terrains: "MWSWSJJM", pieces: { "1": { dahan: 2 }, "2": { c: 1 }, "3": { dahan: 1 }, "4": { dahan: 1 }, "5": { blight: 1 }, "7": { dahan: 2 }, "8": { t: 1 } }, at: [[0.226, 4e-3, 0.06], [0.379, 0.272, 0.019], [0.342, 0.354, -0.057], [0.391, 0.297, 3e-3], [0.832, 0.309, 6e-3], [0.688, 0.036, 0.054], [1.181, 0.684, -3e-3], [1.072, 0.17, 0.018]] },
    H: { envelope: [1, 8, 7, 4, 3], boundaries: [[3], [5, 1], [3]], internal_adjacencies: [[1, 2], [1, 6], [1, 8], [2, 3], [2, 5], [2, 6], [3, 4], [3, 5], [4, 5], [4, 7], [5, 6], [5, 7], [6, 7], [6, 8], [7, 8]], terrains: "JSMMJWWS", pieces: { "1": { dahan: 1 }, "2": { c: 1 }, "3": { dahan: 1 }, "5": { blight: 1 }, "6": { dahan: 2 }, "7": { t: 1 }, "8": { dahan: 2 } }, at: [[0.374, 0.205, 0.012], [0.344, 0.336, 0], [0.01, 0.917, -0.03], [0.601, 0.748, -0.06], [0.541, 0.509, -0.01], [0.597, 0.333, 0.012], [1.15, 0.743, 0.043], [0.849, 0.014, 0.048]] }
  };

  // web/data/adversaries.json
  var adversaries_default = [
    { id: "none", name: "No adversary", base: 0, escalation: "", levels: [] },
    { id: "prussia", name: "Brandenburg-Prussia", base: 1, escalate: "land-rush", levels: [
      { name: "Fast Start", difficulty: 2, fear: [3, 3, 3], setup: ["t@#3"] },
      { name: "Surge of Colonists", difficulty: 4, fear: [3, 3, 3], deck: "111-3-2222-3333" },
      { name: "Efficient", difficulty: 6, fear: [3, 4, 3], deck: "11-3-2222-3333" },
      { name: "Aggressive Timetable", difficulty: 7, fear: [4, 4, 3], deck: "11-3-222-3333" },
      { name: "Ruthlessly Efficient", difficulty: 9, fear: [4, 4, 3], deck: "1-3-222-3333" },
      { name: "Terrifyingly Efficient", difficulty: 10, fear: [4, 4, 4], deck: "3-222-3333" }
    ] },
    { id: "england", name: "England", base: 1, escalate: "building-boom", loss: "buildings-in-land", lossAt: 7, levels: [
      { name: "Indentured Servants Earn Land", difficulty: 3, fear: [3, 4, 3], rules: { "build-near-buildings": 2 } },
      { name: "Criminals and Malcontents", difficulty: 4, fear: [4, 4, 3], setup: ["c@#1", "t@#2"] },
      { name: "High Immigration I", difficulty: 6, fear: [4, 5, 4], rules: { "high-immigration": 1 } },
      { name: "High Immigration (full)", difficulty: 7, fear: [4, 5, 5], rules: { "high-immigration": 2 } },
      { name: "Local Autonomy", difficulty: 9, fear: [4, 5, 5], rules: { "building-health": 1 } },
      { name: "Independent Resolve", difficulty: 11, fear: [4, 5, 4], rules: { "independent-resolve": 1 } }
    ] },
    { id: "sweden", name: "Sweden", base: 1, escalate: "swayed", levels: [
      { name: "Heavy Mining", difficulty: 2, fear: [3, 3, 3], rules: { "heavy-mining": 6 } },
      { name: "Population Pressure at Home", difficulty: 3, fear: [3, 4, 3], setup: ["c@#4"] },
      { name: "Fine Steel for Tools and Guns", difficulty: 5, fear: [3, 4, 3], rules: { "town-damage": 3, "city-damage": 5 } },
      { name: "Royal Backing", difficulty: 6, fear: [3, 4, 4], rules: { "royal-backing": 1 } },
      { name: "Mining Rush", difficulty: 7, fear: [4, 4, 4], rules: { "mining-rush": 1 } },
      { name: "Prospecting Outpost", difficulty: 8, fear: [4, 4, 5], setup: ["t@#8", "blight@#8"] }
    ] },
    { id: "france", name: "France (Plantation Colony)", base: 2, escalate: "cash-crops", loss: "towns-on-island", lossAt: 7, levels: [
      { name: "Frontier Explorers", difficulty: 3, fear: [3, 3, 3], rules: { "frontier-explorers": 1 } },
      { name: "Slave Labor", difficulty: 5, fear: [3, 4, 3], rules: { "explorers-become-towns": 1 }, note: "The Slave Rebellion event is not modelled (events are off)." },
      { name: "Early Plantation", difficulty: 7, fear: [4, 4, 3], setup: ["t@no-town", "t@#1"] },
      { name: "Triangle Trade", difficulty: 8, fear: [4, 4, 4], rules: { "triangle-trade": 1 } },
      { name: "Slow-Healing Ecosystem", difficulty: 9, fear: [4, 5, 4], rules: { "slow-healing": 3 } },
      { name: "Persistent Explorers", difficulty: 10, fear: [4, 5, 5], rules: { "persistent-explorers": 1 } }
    ] },
    { id: "habsburg-livestock", name: "Habsburg Monarchy (Livestock Colony)", base: 2, escalate: "seek-prime-territory", loss: "heavy-blight", lossAt: 1, levels: [
      { name: "Migratory Herders", difficulty: 3, fear: [3, 4, 3], rules: { "migratory-herders": 1 } },
      { name: "More Rural Than Urban", difficulty: 5, fear: [4, 5, 2], rules: { rural: 1 }, setup: ["t@#2", "t@no-icon"] },
      { name: "Fast Spread", difficulty: 6, fear: [4, 5, 3], deck: "11-2222-33333" },
      { name: "Herds Thrive in Verdant Lands", difficulty: 8, fear: [4, 5, 3], rules: { "durable-towns": 1 } },
      { name: "Wave of Immigration", difficulty: 9, fear: [4, 6, 3], rules: { wave: 5 } },
      { name: "Far-Flung Herds", difficulty: 10, fear: [5, 6, 3], rules: { "far-flung-herds": 2 } }
    ] },
    { id: "russia", name: "Russia", base: 1, escalate: "stalk-the-predators", loss: "beasts-lost", lossAt: 1, levels: [
      { name: "Hunters Bring Home Shell and Hide", difficulty: 3, fear: [3, 3, 4], rules: { "explorer-damage": 2, hunters: 1 }, setup: ["beasts@no-building", "e@no-building"] },
      { name: "A Sense for Impending Disaster", difficulty: 4, fear: [4, 3, 4], rules: { "wary-explorers": 1 } },
      { name: "Competition Among Hunters", difficulty: 6, fear: [4, 4, 3], rules: { competition: 1 } },
      { name: "Accelerated Exploitation", difficulty: 7, fear: [4, 4, 4], deck: "111-2-3-2-3-2-3-2-33" },
      { name: "Entrench in the Face of Fear", difficulty: 9, fear: [4, 5, 4], rules: { entrench: 1 } },
      { name: "Pressure for Fast Profit", difficulty: 11, fear: [5, 5, 4], rules: { "fast-profit": 1 } }
    ] },
    { id: "scotland", name: "Scotland", base: 1, escalate: "ports-sprawl", loss: "coastal-cities", lossAt: 2, levels: [
      { name: "Trading Port", difficulty: 3, fear: [3, 4, 3], rules: { "trading-port": 1 } },
      { name: "Seize Opportunity", difficulty: 4, fear: [4, 4, 3], setup: ["c@#2"], deck: "11-22-1-C2-33333" },
      { name: "Chart the Coastline", difficulty: 6, fear: [4, 5, 4], rules: { "chart-the-coastline": 1 } },
      { name: "Ambition of a Minor Nation", difficulty: 7, fear: [5, 5, 4], deck: "11-22-3-C2-3333" },
      { name: "Runoff and Bilgewater", difficulty: 8, fear: [5, 6, 4], rules: { runoff: 1 } },
      { name: "Exports Fuel Inward Growth", difficulty: 10, fear: [6, 6, 4], rules: { exports: 1 } }
    ] },
    { id: "habsburg-mining", name: "Habsburg Mining Expedition", base: 1, escalate: "mining-tunnels", loss: "stripped-land", lossAt: 8, levels: [
      { name: "Avarice Rewarded", difficulty: 3, fear: [3, 3, 3], rules: { mining: 1 } },
      { name: "Miners Come From Far and Wide", difficulty: 4, fear: [3, 3, 4], setup: ["e@each-no-dahan", "disease@t-icon", "c@t-icon"] },
      { name: "Mining Boom I", difficulty: 5, fear: [3, 4, 4], rules: { "mining-boom": 1 } },
      { name: "Untapped Salt Deposits", difficulty: 7, fear: [4, 4, 4], deck: "111-2S22-33333" },
      { name: "Mining Boom II", difficulty: 9, fear: [4, 5, 4], rules: { "mining-boom": 2 } },
      { name: "The Empire Ascendant", difficulty: 10, fear: [4, 5, 4], rules: { "empire-ascendant": 1 } }
    ] }
  ];

  // web/data/scenarios.json
  var scenarios_default = [
    { id: "thin-soil", name: "Thin soil", about: "Homebrew: one Ravage damage is enough to blight, but every board starts with vitality.", rules: { "blight-threshold": 1 }, setup: ["vitality@inland", "vitality@blight"], hooks: {} },
    { id: "restless-herds", name: "Restless herds", about: "Homebrew: every Explore, beasts bite in one land per board, and invaders hit harder.", rules: { "explorer-damage": 2 }, setup: ["beasts@jungle"], hooks: { "after-explore": "boards { if beasts { damage 1 per beasts; fear 1 } }" } },
    { id: "second-wave", name: "Crowded shores", about: "Homebrew: an extra town on each coast at setup, one more card play for everyone.", rules: { "play-bonus": 1 }, setup: ["t@#1", "t@#3"], hooks: {} }
  ];

  // web/data/weights.json
  var weights_default = { explorer: 29, town: 77, city: 193, dahan: 25, blight: 221, fear: 90, presence: 26, sacred: 56, energy: 23, plays: 115, element: 10, card: 173, reach: 49, next: 39, hold: 9, build: 90, slow: 76, cost: 10, reveal: 148, income: 14, tempo: 91, dry: 13, lost: 48, edge: 9, later: 41, strike: 92, threat: 8, token: 48, horizon: 4, think: 3, foresee: 0, solo: { "lightnings-swift-strike": 0.78, "river-surges-in-sunlight": 0.78, "shadows-flicker-like-flame": 0.8, "vital-strength-of-the-earth": 0.82, thunderspeaker: 0.52, "a-spread-of-rampant-green": 0.91, "oceans-hungry-grasp": 0.83, "bringer-of-dreams-and-nightmares": 0.82, "sharp-fangs-behind-the-leaves": 0.59, "keeper-of-the-forbidden-wilds": 0.77, "heart-of-the-wildfire": 0.41, "serpent-slumbering-beneath-the-island": 0.92, "vengeance-as-a-burning-plague": 0.58, "volcano-looming-high": 0.7, "shifting-memory-of-ages": 0.34, "stones-unyielding-defiance": 0.76, "fractured-days-split-the-sky": 0.12, "starlight-seeks-its-form": 1, "grinning-trickster-stirs-up-trouble": 0.5, "lure-of-the-deep-wilderness": 0.72, "many-minds-move-as-one": 0.19, "shroud-of-silent-mist": 0.19, "downpour-drenches-the-world": 0.61, "finder-of-paths-unseen": 0.13, "devouring-teeth-lurk-underfoot": 0.94, "eyes-watch-from-the-trees": 1, "fathomless-mud-of-the-swamp": 0.98, "rising-heat-of-stone-and-sand": 0.99, "sun-bright-whirlwind": 0.99, "breath-of-darkness-down-your-spine": 0.95, "dances-up-earthquakes": 0.45, "ember-eyed-behemoth": 0.94, "hearth-vigil": 0.39, "relentless-gaze-of-the-sun": 0.61, "towering-roots-of-the-jungle": 0.66, "wandering-voice-keens-delirium": 0.96, "wounded-waters-bleeding": 0.84 } };

  // web/engine.wasm
  var engine_default = __toBinary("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HEEjaiIrIBxIISwgHEEZaiItIBxIIS4gHEElaiIvIBxIITAgHEEkaiIxIBxIITIgHEEoaiIzIBxIITQgHEEuaiI1IBxIITYgHEEmaiI3IBxIITggHEEnaiI5IBxIITogHEEtaiI7IBxIITwgHEEsaiI9IBxIIT4gBkIgiKcgG0EfdUchPyAbQQBIIBwgB0hzIUAgHKwhQSAjrCFCIB2sIUMgH6whRCAhrCFFICWsIUYgJ6whRyAprCFIICusIUkgL6whSiAxrCFLIDOsIUwgNawhTSA3rCFOIDmsIU8gO6whUCA9rCFRIAcgAUghUiABQTBqIlMgAUghVCALrCFVIAFBH2oiVqwhVyABQRxqIlisIVkgAUEeaiJarCFbIA2sIVwgD6whXSARrCFeIAFBG2oiX6whYCABQQVqImGsIWIgE6whYyAVrCFkIAFBCmoiZawhZiAXrCFnIBmsIWggCawhaSABQfb///8HSCFqIAVBCkoha0EAIWwDQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAIGxBAEggAyBsaiIbIANIRw0AIBtBgICAgH9qQf////99TQ11IBtBA3QibUEASCJuIAggbWoiByAISEcNdgJAIAApAwgiBiAHrFgNACAHQQdqIm8gB0gNeAJAIAYgb6xYDQACQCAGIGlYDQAgACgCACJwIAlBAnRqKAIADXQgcCBvQQJ0aigCACFxAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAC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QcHjmqUGQfAAEAgAC0HB45qlBkGDARAIAAtB8dXKwwBBABALAAsgACACQQJ0aigCAA8LAkACQAJAIAJBJGoiAqwgAVoNACAAIAJBAnRqKAIAIgJBACACQQBKGyICQQBIIAQgAmoiAiAESEcNASACrCABWg0CIAAgAkECdGooAgAPC0Hx1crDAEEAEAsAC0HB45qlBkHFABAIAAtB8dXKwwBBABALAAsgBKwgAVoNASAAIARBAnRqKAIAIQQgACABIAIgAxCmASICQQBIIAQgAmoiCCAESEYNAEHB45qlBkE2EAgACyAIDwtB8dXKwwBBABALAAsCQCACrCABWg0AIAAgAkECdGooAgAPC0Hx1crDAEEAEAsACwJAIAKsIAFaDQAgACACQQJ0aigCAA8LQfHVysMAQQAQCwALAkAgAqwgAVoNACAAIAJBAnRqKAIADwtB8dXKwwBBABALAAuBBwQBfgZ/An4CfyAAIAEQTBogACABQQAQnQEaAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAIAApAwgiAkIKWA0AIAAoAgAiA0EoaigCACIEQTpqIgUgBEgNASACIAWsWA0CIAFBB2oiBiABSA0LIAMgBUECdGooAgAhByABQRxqIgggAUgNDAJAIAIgBqwiCVgNACAIrCEKIAGsIQIgBkECdCEEA0AgAyAEaigCAA0QIAApAwggAlgNBSAAKAIAIAFBAnQiC2oiBSgCACIDQQFqIgwgA0gNBiAFIAw2AgAgACkDCCACWA0HIAAoAgAgC2ooAgAiAyAHSg0PIAAgAUEBIANBAEEAEHEaIAApAwggClgNCCAAKAIAIAhBAnRqQQA2AgAgACkDCEIAUQ0JAkAgACgCACgCACIFQQFIDQBBACEDA0AgACABIAMQHhogBSADQQFqIgNHDQALCyAAIAFBARCdARogACABQQBBARBKGiAAIAFBBRCdARogACkDCCAJWA0KIAAoAgAgBGooAgANECAAIAEQKxogACABQQMQnQEaIAApAwggCVgNCyAAKAIAIARqKAIADRAgACABQQFBARBKGiAAKQMIIAlYDQwgACgCACAEaigCAA0QIAAgARBOGgJAIAAoAgAgACkDCCABEGUiA0UNACAAIAFBASADEGYaCyAAIAFBBBCdARogACgCACEDIAApAwggCVYNAAsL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CSAMrFgNRyAIIAxBAnRqIhFBADYCACAFQQZqIgwgBUgNSCAJIAysWA1HIAggDEECdGpBADYCACAFQQdqIgwgBUgNSCAJIAysWA1HIAggDEECdGpBADYCACAFQQhqIgwgBUgNSCAJIAysWA1HIAggDEECdGpBADYCACAFQQlqIgwgBUgNSCAJIAysWA1HIAggDEECdGpBADYCACAFQQpqIgwgBUgNSCAJIAysWA1HIAggDEECdGoiEkEANgIAIAVBC2oiDCAFSA1IIAkgDKxYDUcgCCAMQQJ0akEANgIAIAVBDGoiDCAFSA1IIAkgDKxYDUcgCCAMQQJ0akEANgIAIAVBDWoiDCAFSA1IIAkgDKxYDUcgCCAMQQJ0akEANgIAIAVBDmoiDCAFSA1IIAkgDKxYDUcgCCAMQQJ0akEANgIAIAVBD2oiDCAFSA1IIAkgDKxYDUcgCCAMQQJ0akEANgIAIBAgDTYCACARIA42AgAgEiAPNgIACyAFQR1qIgwgBUgNRSAJIAysWA1EIAggDEECdGpBADYCACAFQR5qIgwgBUgNQyAJIAysWA1CIAggDEECdGpBADYCACAFQR9qIgwgBUgNQyAJIAysWA1BIAggDEECdGpBADYCACAFQSBqIgwgBUgNQyAJIAysWA1AIAggDEECdGpBADYCACAFQSFqIgwgBUgNQyAJIAysWA0/IAggDEECdGpBADYCACAFQSJqIgwgBUgNQyAJIAysWA0+IAggDEECdGpBADYCACAFQSNqIgwgBUgNQyAJIAysWA09IAggDEECdGpBADYCACAFQSRqIgwgBUgNQyAJIAysWA08IAggDEECdGpBADYCACAFQSVqIgwgBUgNQyAJIAysWA07IAggDEECdGpBADYCACAFQSZqIgwgBUgNQyAJIAysWA06IAggDEECdGpBADYCACAFQSdqIgwgBUgNQyAJIAysWA05IAggDEECdGpBADYCACAFQShqIgwgBUgNQyAJIAysWA04IAggDEECdGpBADYCACAFQSlqIgwgBUgNQyAJIAysWA03IAggDEECdGpBADYCACAFQSpqIgwgBUgNQyAJIAysWA02IAggDEECdGpBADYCACAFQStqIgwgBUgNQyAJIAysWA01IAggDEECdGpBADYCACAFQS1qIgwgBUgNNCAJIAysWA0zIAggDEECdGpBADYCACAFQS5qIgwgBUgNMiAJIAysWA0xIAggDEECdGpBADYCACAKQTBqIQogBCALQQFqIgtHDQALIAApAwhCAFENLyAAKAIAIQMLAkAgAygCACIQQQFIDQAgAUEwaiIHIAFIDQIgACkDCCEJIAAoAgAiCkHYAGohBkEAIQ9BACEEA0AgBEEobCIFQQBIIAcgBWoiBSAHSEcNBCAFQQRqIgggBUgNBSAJIAisWA0GIAogCEECdGpBADYCACAFQQVqIgggBUgNBSAJIAisWA0HIAogCEECdGpBADYCACAFQQZqIgggBUgNBSAJIAisWA0IIAogCEECdGpBADYCACAFQQdqIgggBUgNBSAJIAisWA0JIAogCEECdGpBADYCACAFQQhqIgggBUgNBSAJIAisWA0KIAogCEECdGpBADYCACAFQQlqIgggBUgNBSAJIAisWA0LIAogCEECdGpBADYCACAFQQpqIgggBUgNBSAJIAisWA0MIAogCEECdGpBADYCACAFQQtqIgggBUgNBSAJIAisWA0NIAogCEECdGpBADYCACAFQQxqIgggBUgNBSAJIAisWA0OIAogCEECdGpBADYCACAFQQ1qIgggBUgNBSAJIAisWA0PIAogCEECdGpBADYCACAFQQ5qIgggBUgNBSAJIAisWA0QIAogCEECdGpBADYCACAFQQ9qIgggBUgNBSAJIAisWA0RIAogCEECdGpBADYCACAFQRBqIgggBUgNBSAJIAisWA0SIAogCEECdGpBADYCACAFQRFqIgggBUgNBSAJIAisWA0TIAogCEECdGpBADYCACAFQRJqIgggBUgNBSAJIAisWA0UIAogCEECdGpBADYCACAFQRZqIgggBUgNFSAJIAisWA0WIAogCEECdGpBADYCACAFQRhqIgggBUgNFyAJIAisWA0YIAogCEECdGpBADYCACAFQRxqIgggBUgNGSAJIAisWA0aIAogCEECdGpBADYCACAJQhdUDS8gBEGAgIAQRg0uIARBAWohBEEAIQMDQCAPIANqrEIDfiICQiCIpyACpyIIQR91Rw0cIAhBAEgiDCAGKAIAIgsgCGoiBSALSCINRw0dIAVBAWoiCyAFSA0eIAkgC6xWIg5FDR8CQAJAIAogC0ECdGoiCygCAEECRg0AIAwgDXMhCAwBCyAORQ0hIAtBAzYCACAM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QCAkQavVqtUARg0AAkAgJEEMbCIAQQBIIAQoAggiKEHgAGooAgAiASAAaiIAIAFIRw0AAkAgByAArFgNACAoIABBAnRqICY2AgACQCAAQQFqIgEgAEgNAAJAIA8NAAJAIAQpAxAiByAiWA0AAkAgByABrFgNACAEKAIIIiggAUECdGogKCAOQQJ0aigCADYCAAJAIABBAmoiASAASA0AAkAgBCkDECIHICNYDQACQCAHIAGsWA0AIAQoAggiKCABQQJ0aiAoIAlBAnRqKAIANgIAAkAgAEEDaiIBIABIDQACQCAEKQMQIgcgIVgNAAJAIAcgAaxYDQAgBCgCCCIoIAFBAnRqICggIEECdGooAgA2AgACQCAAQQRqIgEgAEgNAAJAIA0NAAJAIAQpAxAiByAfWA0AAkAgByABrFgNACAEKAIIIiggAUECdGogKCAMQQJ0aigCADYCAAJAIABBBWoiASAASA0AAkAgCw0AAkAgBCkDECIHIB5YDQACQCAHIAGsWA0AIAQoAggiKCABQQJ0aiAoIApBAnRqKAIANgIAAkAgAEEGaiIpIABIDQACQCAEKQMQIgcgHVgNAAJAIAcgG1gNAAJAIAQoAggiASAaQQJ0ajQCAELoB34iKkIgiKcgKqciKEEfdUcNAAJAIChBAEggASAcQQJ0aigCACIrIChqIiggK0hHDQACQCAHIBlYDQACQCABIBhBAnRqNAIAQsCEPX4iKkIgiKcgKqciK0EfdUcNAAJAICtBAEggKCAraiIrIChIRw0AAkAgByAprFgNACABIClBAnRqICs2AgACQCAAQQdqIgEgAEgNAAJAIAQpAxAiByAXWA0AAkAgByABrFgNACAEKAIIIiggAUECdGogKCAWQQJ0aigCADYCAAJAIABBCGoiASAASA0AAkAgBCkDECIHIBVYDQACQCAHIAGsWA0AIAQoAggiKCABQQJ0aiAoIBRBAnRqKAIANgIAAkAgAEEJaiIBIABIDQACQCAEKQMQIgcgE1gNAAJAIAcgAaxYDQAgBCgCCCIoIAFBAnRqICggEkECdGooAgA2AgACQCAAQQpqIgEgAEgNAAJAIAQpAxAiByARWA0AAkAgByABrFgNACAEKAIIIiggAUECdGogKCAQQQJ0aigCADYCAAJAIABBC2oiASAASA0AAkAgBCkDECABrFgNACAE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");

  // web/js/base.js
  var base_default = { cards: cards_default, spirits: spirits_default, aspects: aspects_default, fear: fear_default, blight: blight_default, boards: boards_default, adversaries: adversaries_default, scenarios: scenarios_default, weights: weights_default, wasm: engine_default };

  // web/js/fx.js
  var ELEMENTS = ["sun", "moon", "fire", "air", "water", "earth", "plant", "animal"];
  var PIECES = {
    e: 1,
    t: 2,
    c: 4,
    dahan: 8,
    blight: 16,
    beasts: 32,
    disease: 64,
    wilds: 128,
    badlands: 256,
    vitality: 512,
    presence: 1024,
    strife: 2048,
    inv: 7
  };
  var PIECE_WORDS = {
    e: "Explorer",
    t: "Town",
    c: "City",
    dahan: "Dahan",
    blight: "Blight",
    beasts: "Beasts",
    disease: "Disease",
    wilds: "Wilds",
    badlands: "Badlands",
    vitality: "Vitality",
    presence: "Presence",
    strife: "Strife",
    inv: "Invader",
    quake: "Quake"
  };
  var ALIAS = { explorer: "e", explorers: "e", town: "t", towns: "t", city: "c", cities: "c", invader: "inv", invaders: "inv", beast: "beasts" };
  var TERRAIN = { jungle: 1, mountain: 2, sands: 4, wetland: 8, ocean: 16, coast: 32, coastal: 32, inland: 64 };
  var PER = {
    dahan: 1,
    blight: 2,
    beasts: 3,
    disease: 4,
    wilds: 5,
    badlands: 6,
    strife: 7,
    presence: 8,
    "all-presence": 9,
    buildings: 10,
    inv: 11,
    explorer: 12,
    terror: 13,
    "near-sacred": 14,
    kills: 15,
    tokens: 16,
    "near-presence": 17,
    "near-blight": 18,
    lost: 19,
    cards: 20,
    players: 21,
    town: 22,
    city: 23,
    types: 24,
    resource: 25,
    pushed: 26,
    "near-wilds": 27,
    "around-blight": 28,
    quake: 29,
    "near-beasts": 30,
    track: 31
  };
  ELEMENTS.forEach((e, i) => {
    PER[e] = 100 + i;
  });
  var PER_WORDS = {
    buildings: "Town/City",
    inv: "Invader",
    explorer: "Explorer",
    terror: "Terror Level",
    "near-sacred": "Sacred Site of yours in or next to the land",
    kills: "Invader destroyed",
    tokens: "spirit token",
    "near-presence": "adjacent land with your Presence",
    "near-blight": "Blight in or next to the land",
    lost: "destroyed Presence",
    cards: "card they played",
    players: "player",
    types: "kind of Invader present",
    resource: "marker",
    pushed: "Invader pushed",
    "near-wilds": "Wilds in or next to the land",
    "around-blight": "Blight in adjacent lands",
    "near-beasts": "Beasts in or next to the land",
    "all-presence": "Presence",
    track: "point of the highest number showing on your Energy track",
    town: "Town",
    city: "City",
    presence: "Presence of yours there"
  };
  var FxError = class extends Error {
  };
  function tokenize(src) {
    return src.replace(/([{}|;])/g, " $1 ").trim().split(/\s+/).filter(Boolean);
  }
  function parse(src) {
    const tk = tokenize(src || "");
    let i = 0;
    const block = () => {
      if (tk[i] !== "{") throw new FxError(`expected { but found "${tk[i] ?? "the end"}"`);
      i++;
      const list2 = statements("}");
      i++;
      return list2;
    };
    const statements = (...ends) => {
      const out = [];
      while (i < tk.length && !ends.includes(tk[i])) {
        if (tk[i] === ";") {
          i++;
          continue;
        }
        out.push(statement());
      }
      if (i >= tk.length && ends.length) throw new FxError(`missing ${ends[0]}`);
      return out;
    };
    const statement = () => {
      const head = tk[i++].toLowerCase();
      if (head === "if") {
        const cond = [];
        while (tk[i] !== "{") {
          if (i >= tk.length) throw new FxError("missing { after if");
          cond.push(tk[i++]);
        }
        const yes = block();
        let no = null;
        if (tk[i] === "else") {
          i++;
          no = block();
        }
        return { op: "if", cond: parseCond(cond), yes, no };
      }
      if (head === "choose" || head === "random") {
        if (tk[i++] !== "{") throw new FxError(`${head} needs { a | b }`);
        const options2 = [];
        for (; ; ) {
          options2.push(statements("|", "}"));
          if (tk[i++] === "}") break;
        }
        if (options2.length > 5) throw new FxError(`${head} takes at most five options`);
        return { op: "choose", random: head === "random", options: options2 };
      }
      if (head in SCOPES) {
        let times = 1;
        if (/^\d+$/.test(tk[i])) times = +tk[i++];
        return { op: "scope", scope: head, times, body: block() };
      }
      if (head === "pay") {
        const n = +tk[i++];
        if (!(n >= 0)) throw new FxError("pay needs a number");
        return { op: "pay", n, body: block() };
      }
      const args = [];
      while (i < tk.length && ![";", "}", "|", "{"].includes(tk[i])) args.push(tk[i++].toLowerCase());
      return simple(head, args);
    };
    return statements();
  }
  var SCOPES = {
    adjacent: 0,
    "each-adjacent": 1,
    "boards-same": 1,
    own: 2,
    any: 3,
    every: 4,
    "each-own": 5,
    origin: 6,
    boards: 7,
    "at-incarna": 8,
    players: 3,
    me: 9
  };
  var SCOPE_WORDS = {
    adjacent: (n) => n > 1 ? `In up to ${n} adjacent lands` : "In one adjacent land",
    "each-adjacent": () => "In each adjacent land",
    "boards-same": () => "In each adjacent land",
    own: (n) => n > 1 ? `In up to ${n} lands with that spirit's Presence` : "In one land with that spirit's Presence",
    any: (n) => n > 1 ? `In up to ${n} lands` : "In any one land",
    every: () => "In every land",
    "each-own": () => "In each land with that spirit's Presence",
    origin: () => "In the origin land",
    boards: (n) => n > 1 ? `On each board, in ${n} lands` : "On each board, in one land",
    "at-incarna": () => "At your Incarna",
    me: () => "You also",
    players: () => "Each player, in one land"
  };
  function pieces(word) {
    let mask = 0;
    for (const raw of word.split("/")) {
      const w = ALIAS[raw] || raw;
      if (!(w in PIECES)) return 0;
      mask |= PIECES[w];
    }
    return mask;
  }
  function parseCond(words2) {
    if (!words2.length) throw new FxError("empty condition");
    if (/^\d+$/.test(words2[0])) return { kind: "elements", need: parseNeed(words2.join(" ")) };
    let neg = false;
    let text = words2.join(" ").toLowerCase();
    if (text.startsWith("!")) {
      neg = true;
      text = text.slice(1);
    }
    const around = text.startsWith("near-or-in ");
    if (around) text = text.slice(11);
    const near = text.startsWith("near ");
    if (near) text = text.slice(5);
    const m = text.match(/^([a-z/>-]+?)(?:(>=|<=|==)(\d+))?$/);
    if (!m) throw new FxError(`cannot read condition "${words2.join(" ")}"`);
    const [, name, cmp = ">=", num = "1"] = m;
    const n = +num;
    const c = (k, value = n, mask2 = 0, flip = false) => ({ kind: k, value, mask: mask2, neg: neg !== flip, text: words2.join(" ") });
    const fixed = { self: 4, outnumber: 5, sacred: 7, incarna: 8, healthy: 9, ravaging: 12, building: 13, "dahan>towns": 16, empowered: 18 };
    if (name in fixed) return c(fixed[name], 0);
    const counters = { presence: 6, pushed: 10, kills: 11, resource: 14, lost: 19, "all-presence": 22 };
    if (name in counters) return c(counters[name]);
    if (name === "terror") return cmp === "<=" ? c(3) : c(2);
    if (name === "turn") return c(20);
    const terr = name.split("/").reduce((a, w) => a >= 0 && w in TERRAIN ? a | TERRAIN[w] : -1, 0);
    if (terr > 0) return c(1, 0, terr);
    const mask = pieces(name);
    if (!mask) throw new FxError(`unknown condition "${name}"`);
    if (around) return c(21, n, mask);
    if (near) return c(15, n, mask);
    if (cmp === "==") return c(17, n, mask);
    if (cmp === "<=") return c(0, n + 1, mask, true);
    return c(0, n, mask);
  }
  function parseNeed(text) {
    const need = Array(8).fill(0);
    const w = String(text).toLowerCase().trim().split(/[\s,]+/);
    for (let k = 0; k < w.length; k += 2) {
      const e = ELEMENTS.indexOf(w[k + 1]);
      if (e < 0 || !/^\d+$/.test(w[k])) throw new FxError(`cannot read element threshold "${text}"`);
      need[e] = Math.min(15, +w[k]);
    }
    return need;
  }
  var packElements = (n) => [n[0] | n[1] << 4 | n[2] << 8 | n[3] << 12, n[4] | n[5] << 4 | n[6] << 8 | n[7] << 12];
  function amount(args, dflt) {
    const out = { n: dflt, per: 0, div: 1, max: 0, given: false };
    let k = 0;
    if (args[k] === "all") {
      out.n = 99;
      out.all = true;
      out.given = true;
      k++;
    } else if (/^-?\d+$/.test(args[k] ?? "")) {
      out.n = +args[k++];
      out.given = true;
    }
    if (args[k] === "per") {
      k++;
      if (/^\d+$/.test(args[k])) out.div = +args[k++];
      if (!(args[k] in PER)) throw new FxError(`cannot count "${args[k]}"`);
      out.perName = args[k];
      out.per = PER[args[k++]];
      if (args[k] === "max") {
        out.max = +args[k + 1];
        k += 2;
      }
    }
    if (out.n === void 0) throw new FxError("missing a number");
    return [out, args.slice(k)];
  }
  var OPS = {
    fear: [1, "n"],
    damage: [2, "to", 1],
    each: [3, "to", 1],
    destroy: [4, "pieces", 1],
    remove: [5, "pieces", 1],
    push: [6, "pieces", 1],
    "push!": [6, "pieces", 1, 1],
    gather: [7, "pieces", 1],
    "gather!": [7, "pieces", 1, 1],
    defend: [8, "n"],
    add: [9, "pieces", 1],
    replace: [10, "replace", 1],
    downgrade: [11, "pieces", 1],
    skip: [12, "skip"],
    isolate: [13, "none", 1],
    energy: [14, "who", 1],
    gain: [15, "gain", 1],
    "dahan-damage": [16, "n"],
    safe: [17, "none", 1],
    "dahan-hp": [18, "n"],
    sacrifice: [19, "n", 1],
    "sacrifice-target": [73, "n", 1],
    restore: [20, "n", 1],
    element: [21, "element", 1],
    plays: [22, "n", 1],
    reclaim: [23, "reclaim", 1],
    range: [24, "n", 1],
    fast: [25, "n", 1],
    "repeat-gift": [26, "cap", 1],
    "no-heal": [27, "none", 1],
    weaken: [28, "n", 1],
    retaliate: [29, "n", 1],
    guard: [30, "n", 1],
    "no-blight": [31, "none", 1],
    boost: [32, "n", 1],
    place: [71, "place"],
    drift: [34, "n", 1],
    ravage: [35, "none", 1],
    build: [36, "none", 1],
    brawl: [37, "n", 1],
    upgrade: [40, "n", 1],
    drain: [42, "n", 1],
    frail: [43, "n", 1],
    drown: [46, "pieces", 1],
    "no-cascade": [47, "none", 1],
    incarna: [48, "incarna", 1],
    empower: [49, "none", 1],
    resource: [50, "who", 1],
    "soften-buildings": [51, "n", 1],
    "no-explore": [52, "none", 1],
    "no-build": [53, "none", 1],
    again: [54, "n", 1],
    "no-heal-all": [55, "none", 1],
    worth: [56, "n", 1],
    quake: [57, "n", 1],
    forget: [58, "none", 1],
    untrack: [59, "n", 1],
    pool: [74, "n", 1],
    "lost": [75, "n", 1],
    discord: [76, "n", 1]
  };
  function simple(name, args) {
    const spec = OPS[name];
    if (!spec) throw new FxError(`unknown effect "${name}"`);
    const [code, shape2, dflt, flag = 0] = spec;
    const node = { op: name, code, mask: 0, arg: flag };
    if (shape2 === "none") {
      node.amt = { n: 1, per: 0, div: 1, max: 0 };
      return node;
    }
    if (shape2 === "skip") {
      const kinds = { ravage: 0, build: 1, explore: 2, all: 3, any: 4 };
      if (!(args[0] in kinds)) throw new FxError("skip needs ravage, build, explore, any or all");
      node.what = args[0];
      node.arg = kinds[args[0]];
      [node.amt] = amount(args.slice(1), args[0] === "any" ? 1 : 99);
      return node;
    }
    if (shape2 === "element") {
      const e = args[0] === "any" ? 8 : ELEMENTS.indexOf(args[0]);
      if (e < 0) throw new FxError(`unknown element "${args[0]}"`);
      node.what = args[0];
      node.arg = e;
      [node.amt] = amount(args.slice(1), 1);
      return node;
    }
    if (shape2 === "gain") {
      const kinds = { minor: 1, major: 2 };
      let rest2 = args;
      if (args[0] in kinds) {
        node.arg = kinds[args[0]];
        node.what = args[0];
        rest2 = args.slice(1);
      }
      [node.amt] = amount(rest2, 1);
      return node;
    }
    if (shape2 === "reclaim") {
      if (args[0] === "all") {
        node.code = 70;
        node.all = true;
        node.amt = { n: 1, per: 0, div: 1, max: 0 };
        return node;
      }
      [node.amt] = amount(args, 1);
      return node;
    }
    if (shape2 === "place") {
      node.range = +args[0];
      if (!(node.range >= 0)) throw new FxError("place needs a range");
      node.amt = { n: 1, per: 0, div: 1, max: 0 };
      let any = 0;
      const words2 = args.slice(1).filter((w) => w !== "or");
      for (let k = 0; k < words2.length; k++) {
        if (words2[k] === "in") node.mask |= words2[++k].split("/").reduce((a, w) => a | (TERRAIN[w] || 0), 0);
        else if (words2[k] === "with") k--, words2.splice(k + 1, 1);
        else if (words2[k] === "!blight") any |= 8192;
        else {
          const p = pieces(words2[k]);
          if (!p) throw new FxError(`place: unknown "${words2[k]}"`);
          any |= p;
        }
      }
      node.where = args.slice(1).join(" ");
      node.arg = node.range | any << 8;
      return node;
    }
    if (shape2 === "who") {
      if (args[0] === "me") {
        node.arg = 1;
        args = args.slice(1);
      }
      [node.amt] = amount(args, dflt);
      return node;
    }
    if (shape2 === "incarna") {
      if (args[0] === "here") {
        node.arg = 3;
        node.amt = { n: 1, per: 0, div: 1, max: 0 };
        return node;
      }
      [node.amt] = amount(args, 1);
      node.arg = node.amt.n >= 9 ? 2 : 0;
      return node;
    }
    const [amt, rest] = amount(args, dflt);
    node.amt = amt;
    if (shape2 === "n") {
      if (rest.length) throw new FxError(`${name}: did not understand "${rest.join(" ")}"`);
      return node;
    }
    if (shape2 === "cap") {
      node.arg = rest[0] === "cap" ? +rest[1] : 9;
      return node;
    }
    if (shape2 === "to") {
      node.what = rest[0] === "to" ? rest[1] : "inv";
      node.mask = pieces(node.what);
      if (!node.mask || node.mask & ~7) throw new FxError(`${name}: can only hit Invaders, not "${node.what}"`);
      return node;
    }
    if (shape2 === "pieces") {
      node.what = rest[0];
      if (rest[0] === "quake") {
        node.code = 57;
        return node;
      }
      node.mask = pieces(rest[0] || "");
      if (!node.mask) throw new FxError(`${name}: unknown piece "${rest[0] ?? ""}"`);
      return node;
    }
    if (shape2 === "replace") {
      if (rest[1] !== "with") throw new FxError('replace needs "replace 1 town with 2 explorer"');
      node.what = rest[0];
      node.mask = pieces(rest[0]);
      const count2 = /^\d+$/.test(rest[2]) ? +rest[2] : 1;
      const into = /^\d+$/.test(rest[2]) ? rest[3] : rest[2];
      node.into = into;
      node.count = count2;
      node.arg = pieces(into) | count2 << 16;
      if (!node.mask || !pieces(into)) throw new FxError("replace: unknown piece");
      return node;
    }
    throw new FxError(`cannot read ${name}`);
  }
  function emit(tree, opts = {}) {
    const out = [];
    const land = opts.land !== false;
    const row = (op, a = 0, per = 0, div = 1, max = 0, mask = 0, arg = 0, len = 0) => [op, a, per, div, max, mask, arg, len];
    const one = (node, inLand) => {
      if (node.op === "if") {
        const yes = many(node.yes, inLand);
        const no = node.no ? many(node.no, inLand) : [];
        const skip = yes.length + (no.length ? 1 : 0);
        let head;
        if (node.cond.kind === "elements") {
          const [l, h] = packElements(node.cond.need);
          head = row(61, l, h, node.cond.neg ? 1 : 0, 0, 0, 0, skip);
        } else head = row(60, node.cond.kind, node.cond.value, node.cond.neg ? 1 : 0, 0, node.cond.mask, 0, skip);
        return [head, ...yes, ...no.length ? [row(64, 0, 0, 1, 0, 0, 0, no.length), ...no] : []];
      }
      if (node.op === "choose") {
        const parts = node.options.map((o) => many(o, inLand));
        const lens = parts.map((p) => p.length);
        const r = row(node.random ? 67 : 62, parts.length, lens[0] || 0, lens[1] || 0, lens[2] || 0, lens[3] || 0, lens[4] || 0, lens.reduce((a, b) => a + b, 0));
        return [r, ...parts.flat()];
      }
      if (node.op === "scope") {
        const body = many(node.body, true);
        return [row(63, SCOPES[node.scope], node.times, 1, 0, 0, node.scope === "players" ? 1 : 0, body.length), ...body];
      }
      if (node.op === "pay") {
        const body = many(node.body, inLand);
        return [row(39, node.n, 0, 1, 0, 0, 0, body.length), ...body];
      }
      let { code, arg } = node;
      if (node.op === "sacrifice" && !inLand) {
        code = 73;
        arg = 1;
      }
      const { amt } = node;
      return [row(code, amt.n, amt.per, amt.div, amt.max, node.mask, arg)];
    };
    const many = (list2, inLand) => list2.flatMap((n) => one(n, inLand));
    out.push(...many(tree, land));
    return out;
  }
  var compileFx = (src, opts) => emit(parse(src), opts);
  function innateTree(levels) {
    const tree = [];
    for (let k = 0; k < levels.length; k++) {
      if (levels[k].instead && k > 0) continue;
      const chain = [levels[k]];
      while (levels[k + chain.length]?.instead) chain.push(levels[k + chain.length]);
      const build = (j) => {
        if (j < 0) return null;
        return [{ op: "if", cond: { kind: "elements", need: parseNeed(chain[j].need) }, yes: parse(chain[j].fx), no: build(j - 1) }];
      };
      tree.push(...build(chain.length - 1));
    }
    return tree;
  }
  var words = (mask) => typeof mask === "string" ? mask.split("/").map((w) => PIECE_WORDS[ALIAS[w] || w] || w).join("/") : "";
  function amtText(a) {
    const n = a.all ? "all" : a.n;
    if (!a.per) return `${n}`;
    const what = PER_WORDS[a.perName] || PIECE_WORDS[a.perName] || a.perName[0].toUpperCase() + a.perName.slice(1);
    return `${n} per ${a.div > 1 ? `${a.div} ` : ""}${what}${a.max ? ` (max ${a.max * 1})` : ""}`;
  }
  var needText = (need) => need.map((n, i) => n ? `${n} ${ELEMENTS[i]}` : "").filter(Boolean).join(", ");
  function condText(c) {
    if (c.kind === "elements") return `with ${needText(c.need)}`;
    const t2 = c.text.replace(/^!/, "");
    const known = {
      self: "you target yourself",
      outnumber: "Dahan outnumber Invaders",
      sacred: "it is a Sacred Site",
      incarna: "your Incarna is there",
      healthy: "the island is healthy",
      ravaging: "Invaders are about to Ravage there",
      building: "Invaders are about to Build there",
      "dahan>towns": "Dahan outnumber Town/City",
      empowered: "your Incarna is empowered"
    };
    if (known[t2]) return c.neg ? t2 === "self" ? "you target another spirit" : `not: ${known[t2]}` : known[t2];
    const m = t2.replace("near-or-in ", "near ").match(/^(near )?([a-z/-]+)(?:(>=|<=|==)(\d+))?$/);
    if (!m) return t2;
    const [, near, name, cmp, num] = m;
    const label = name.split("/").map((w) => PIECE_WORDS[ALIAS[w] || w] || (w in TERRAIN ? w[0].toUpperCase() + w.slice(1) : PER_WORDS[w] || w)).join("/");
    const where = near ? " in an adjacent land" : "";
    if (name.split("/").every((w) => w in TERRAIN)) return `${c.neg !== (cmp === "<=") ? "not " : ""}in ${label}`;
    if (name === "terror") return `Terror Level is ${num} or ${cmp === "<=" ? "lower" : "higher"}`;
    if (name === "turn") return `it is turn ${num} or earlier`;
    if (!cmp) return `there is ${t2 !== c.text ? "no " : ""}${label}${where}`;
    return `there ${num === "1" ? "is" : "are"} ${cmp === "==" ? "exactly " : cmp === "<=" ? "at most " : "at least "}${num} ${label}${where}`;
  }
  var cap = (s) => s ? s[0].toUpperCase() + s.slice(1) : s;
  function describe(tree) {
    return tree.map(sentence).filter(Boolean).join(" ");
  }
  function sentence(n) {
    if (n.op === "if") {
      const yes = describe(n.yes);
      const no = n.no ? ` Otherwise: ${describe(n.no)}` : "";
      return `${cap(n.cond.kind === "elements" ? condText(n.cond) : `if ${condText(n.cond)}`)}: ${yes}${no}`;
    }
    if (n.op === "choose") return `${n.random ? "One at random" : "Choose one"}: ${n.options.map((o) => describe(o).replace(/\.$/, "") || "nothing").join(" — or — ")}.`;
    if (n.op === "scope") return `${SCOPE_WORDS[n.scope](n.times)}: ${describe(n.body)}`;
    if (n.op === "pay") return `Pay ${n.n} Energy: ${describe(n.body)}`;
    const a = amtText(n.amt);
    const what = words(n.what);
    switch (n.op) {
      case "fear":
        return n.amt.n ? `${a} Fear.` : "";
      case "damage":
        return `${a} Damage${n.what !== "inv" ? ` to ${what}` : ""}.`;
      case "each":
        return `${a} Damage to each ${n.what === "inv" ? "Invader" : what}.`;
      case "destroy":
        return `Destroy ${a} ${what}.`;
      case "remove":
        return `Remove ${a} ${what}.`;
      case "push":
        return `Push up to ${a} ${what}.`;
      case "push!":
        return `Push ${a} ${what}.`;
      case "gather":
        return `Gather up to ${a} ${what}.`;
      case "gather!":
        return `Gather ${a} ${what}.`;
      case "defend":
        return `Defend ${a}.`;
      case "add":
        return `Add ${a} ${what}.`;
      case "replace":
        return `Replace ${a} ${what} with ${n.count} ${words(n.into)}.`;
      case "downgrade":
        return `Downgrade ${a} ${what}.`;
      case "skip":
        return n.what === "all" ? "Invaders skip all actions there." : n.what === "any" ? `Invaders skip ${a} action there.` : `Invaders skip ${n.amt.n >= 90 ? "every" : a} ${cap(n.what)} there.`;
      case "isolate":
        return "Isolate the land.";
      case "energy":
        return n.amt.n < 0 ? `Lose ${-n.amt.n} Energy.` : `${n.arg ? "You gain" : "Gain"} ${a} Energy.`;
      case "gain":
        return `Gain ${n.amt.n > 1 ? n.amt.n : "a"} ${n.what ? cap(n.what) : ""} Power Card${n.amt.n > 1 ? "s" : ""}.`.replace("  ", " ");
      case "dahan-damage":
        return `${a} Damage to Dahan.`;
      case "safe":
        return "Dahan there cannot be damaged or destroyed.";
      case "dahan-hp":
        return `Dahan there have +${a} Health.`;
      case "sacrifice":
        return `Destroy ${a} of your Presence.`;
      case "sacrifice-target":
        return `That spirit destroys ${a} Presence.`;
      case "restore":
        return `Add ${a} destroyed Presence there.`;
      case "element":
        return `Gain ${a} ${n.what === "any" ? "Element of choice" : cap(n.what)}.`;
      case "plays":
        return `+${a} Card Play.`;
      case "reclaim":
        return n.all ? "Reclaim all cards." : `Reclaim ${a} card.`;
      case "range":
        return `+${a} Range with all powers.`;
      case "fast":
        return `${a} slow power may be fast.`;
      case "repeat-gift":
        return `Repeat ${a} Power Card costing ${n.arg} or less.`;
      case "no-heal":
      case "no-heal-all":
        return "Invaders do not heal this turn.";
      case "weaken":
        return `${a} Invader deals no Damage in Ravage.`;
      case "retaliate":
        return `Before Dahan strike back, ${a} Damage to ravaging Invaders.`;
      case "guard":
        return `Save ${a} Dahan that would be destroyed.`;
      case "no-blight":
        return "Blight cannot be added there.";
      case "boost":
        return `Damaging powers deal +${a} Damage.`;
      case "place":
        return `Add Presence at Range ${n.range >= 9 ? "any" : n.range}${n.where ? ` ${n.where.replace("!blight", "land without Blight")}` : ""}.`;
      case "drift":
        return `Push up to ${a} of your Presence.`;
      case "ravage":
        return "Invaders Ravage there.";
      case "build":
        return "Invaders Build there.";
      case "brawl":
        return `${n.amt.n >= 9 ? "Every" : a} Invader with Strife damages the others.`;
      case "upgrade":
        return `Upgrade ${a} Explorer/Town.`;
      case "drain":
        return `Lose ${a} Energy income.`;
      case "frail":
        return `Invaders there have -${a} Health.`;
      case "drown":
        return `Drown ${a} ${what}.`;
      case "no-cascade":
        return "Blight there does not cascade.";
      case "incarna":
        return n.arg === 3 ? "Move your Incarna there." : n.arg === 2 ? "Add or move your Incarna to a land with your Presence." : "Push your Incarna.";
      case "empower":
        return "Empower your Incarna.";
      case "resource":
        return n.amt.n < 0 ? `Spend ${-n.amt.n} marker.` : `Gain ${a} marker.`;
      case "soften-buildings":
        return `Town/City deal -${a} Damage.`;
      case "no-explore":
        return "Skip the next Explore.";
      case "no-build":
        return "Skip the next Build.";
      case "again":
        return "Repeat this power.";
      case "quake":
        return n.amt.n < 0 ? `Remove ${-n.amt.n} Quake.` : `Add ${a} Quake.`;
      case "forget":
        return "Forget a Power Card.";
      case "untrack":
        return `Return ${a} destroyed Presence to your tracks.`;
      case "pool":
        return n.amt.n < 0 ? `Remove ${-n.amt.n} Blight from the game.` : `Add ${a} Blight to the card.`;
      case "lost":
        return `Regain ${a} destroyed Presence.`;
      case "discord":
        return `Each Invader takes ${a} Damage per Strife it has.`;
      default:
        return "";
    }
  }
  function explain(src) {
    try {
      return { text: describe(parse(src)), error: "" };
    } catch (e) {
      if (!(e instanceof FxError)) throw e;
      return { text: "", error: e.message };
    }
  }

  // web/js/compile.js
  var G = { TURN: 0, FEAR: 1, EARNED: 2, FDRAWN: 3, TERROR: 4, POOL: 5, BLIGHTED: 6, RESULT: 7, REASON: 8, RAV: 13, BLD: 16, XTRA: 20, KE: 23, KT: 24, KC: 25, KD: 26, FEARALL: 33, BLIGHTS: 34 };
  var PLAYERS = 48;
  var PS = 40;
  var LANDS = 208;
  var LS = 48;
  var P = { ENERGY: 0, REVE: 1, REVP: 2, LOST: 3, EL: 11, INCARNA: 19, RES: 21, MARK: 22 };
  var L = { E: 0, T: 1, C: 5, D: 10, BLIGHT: 16, BEASTS: 17, DISEASE: 18, WILDS: 19, BADLANDS: 20, VITALITY: 21, SE: 22, ST: 23, SC: 24, P: 25, DEFEND: 29, ISO: 33, QUAKE: 44 };
  var FIELD = { e: L.E, t: L.T, c: L.C, dahan: L.D, blight: L.BLIGHT, beasts: L.BEASTS, disease: L.DISEASE, wilds: L.WILDS, badlands: L.BADLANDS, vitality: L.VITALITY, strife: L.ST, quake: L.QUAKE };
  var RULES = {
    "building-health": [0, 0, "Town and City health bonus"],
    "fear-per-card": [1, 4, "Fear per player for each fear card"],
    "dahan-health": [3, 2, "Dahan health"],
    "dahan-damage": [4, 2, "Damage each Dahan deals back"],
    "blight-threshold": [5, 2, "Ravage damage that adds blight"],
    "blight-per-player": [6, 2, "Healthy-island blight per player"],
    "extra-blight": [7, 1, "Extra blight in the starting pool"],
    "explorer-damage": [8, 1, "Explorer damage"],
    "town-damage": [9, 2, "Town damage"],
    "city-damage": [10, 3, "City damage"],
    "ravage-bonus": [11, 0, "Extra damage per ravaging land"],
    "energy-bonus": [12, 0, "Extra energy per spirit per turn"],
    "play-bonus": [13, 0, "Extra card plays per spirit per turn"],
    "start-energy": [14, 0, "Extra starting energy"],
    "cards-drawn": [15, 4, "Minor powers seen per draw"],
    "build-near-buildings": [16, 0, "Build next to this many Town/City even with no Invaders"],
    "high-immigration": [17, 0, "Extra build slot (1 = until stage II, 2 = always)"],
    "independent-resolve": [18, 0, "Extra slot builds again if no fear card resolved"],
    "heavy-mining": [19, 0, "Second blight at this much damage"],
    "mining-rush": [20, 0, "Blight also adds a town nearby"],
    "trading-port": [21, 0, "Coastal explores bring towns"],
    "chart-the-coastline": [22, 0, "Empty coasts next to a city build"],
    runoff: [23, 0, "Coastal ravage blight costs one more"],
    exports: [24, 0, "Ravaged inland lands near buildings gain a town"],
    "frontier-explorers": [25, 0, "Second explorer where there are no buildings"],
    "explorers-become-towns": [26, 0, "Builds turn spare explorers into towns"],
    "triangle-trade": [27, 0, "Coastal city builds add a town nearby"],
    "slow-healing": [28, 0, "Removed blight waits in groups of this many per player"],
    "persistent-explorers": [29, 0, "An extra explorer per board after exploring"],
    "migratory-herders": [30, 0, "Towns drift into building lands"],
    rural: [31, 0, "Inland cities become two towns"],
    "durable-towns": [32, 0, "+2 town health without blight"],
    wave: [33, 0, "Extra city and towns when this many cards have been drawn"],
    "far-flung-herds": [34, 0, "Ravage bonus when a town is adjacent"],
    hunters: [35, 0, "Ravage blight kills beasts"],
    "wary-explorers": [36, 0, "First explorer kill is a push and fear"],
    competition: [37, 0, "Lands with 3+ explorers ravage too"],
    entrench: [38, 0, "Extra build cards from the fear deck"],
    "fast-profit": [39, 0, "Clean boards gain an explorer and town after ravage"],
    mining: [40, 0, "Lands with 3+ invaders ravage instead of building"],
    "mining-boom": [41, 0, "Upgrade an explorer after building (2 = build too)"],
    "empire-ascendant": [42, 0, "Extra explorer while blight is low"],
    "max-turns": [58, 25, "Turn limit"],
    "blight-card": [60, 1, "Use a random blight card (0 = plain)"],
    "royal-backing": [61, 0, "Discard a card at setup and add towns"]
  };
  var ESCALATIONS = { "": 0, none: 0, "cash-crops": 1, "building-boom": 2, swayed: 3, "land-rush": 4, "stalk-the-predators": 5, "ports-sprawl": 6, "seek-prime-territory": 7, "mining-tunnels": 8 };
  var ESCALATION_TEXT = {
    "": "None",
    "cash-crops": "On each board, a land of the shown terrain gains blight if built up, otherwise a town.",
    "building-boom": "On each board, build in the land with the most Town/City.",
    swayed: "Explored lands where invaders match the Dahan lose a Dahan and gain a town.",
    "land-rush": "On each board with buildings, add a town to a land without one.",
    "stalk-the-predators": "On each board, add two explorers to lands with beasts.",
    "ports-sprawl": "The most built-up coast gains a town per player.",
    "seek-prime-territory": "Boards with little blight gain one or two towns in clean lands.",
    "mining-tunnels": "On each board, two explorers arrive in terrain not on a ravage or build card."
  };
  var LOSSES = { "": 0, none: 0, "buildings-in-land": 1, "towns-on-island": 2, "coastal-cities": 3, "heavy-blight": 4, "beasts-lost": 5, "stripped-land": 6 };
  var LOSS_TEXT = {
    "": "None",
    "buildings-in-land": "This many Town/City in one land",
    "towns-on-island": "More towns than this per player",
    "coastal-cities": "More coastal cities than this per board",
    "heavy-blight": "More blight than this per player from ravages of 8+ damage",
    "beasts-lost": "More beasts lost to hunters than remain",
    "stripped-land": "This many Invaders plus blight in one land"
  };
  var HOOKS = { "invader-start": 0, "after-ravage": 1, "after-build": 2, "after-explore": 3, "on-escalation": 4 };
  var TRAITS = {
    "sacred-in": [0, "One presence is a sacred site in this terrain", "terrain"],
    "sacred-defend": [1, "Defend at each sacred site"],
    quick: [2, "One slow power is fast per this many air"],
    "dahan-range": [3, "Pay 1 energy to reach any land with Dahan (2 = ignore range once per turn)"],
    "with-dahan": [4, "Presence travels with Dahan"],
    "with-beasts": [5, "Presence travels with beasts"],
    sworn: [6, "Loses presence when ravage kills Dahan"],
    choke: [7, "Gives up presence at sacred sites to stop ravage and build"],
    regen: [8, "Growth can use destroyed presence"],
    dream: [9, "Damage becomes fear (1 or 2)"],
    ocean: [10, "Lives in the ocean and drowns pieces"],
    "damage-bonus": [11, "Extra damage on every damaging power"],
    mud: [13, "Builds at sacred sites add an explorer"],
    watchers: [14, "Defending a land gathers a Dahan"],
    tailwind: [15, "Pushes a piece when presence arrives"],
    forbid: [16, "New sacred sites push Dahan out"],
    blaze: [17, "Arriving presence burns by fire showing"],
    fireproof: [18, "Own blight does not destroy presence"],
    "only-in": [19, "Presence is limited to this terrain", "terrain"],
    collapse: [20, "Destroyed presence deals this damage"],
    enthrall: [21, "Explorers ignored in ravage per presence"],
    bedrock: [22, "Blight up to presence count does no harm"],
    "blight-badlands": [23, "Blight counts as badlands"],
    "plague-death": [24, "Destroyed presence leaves disease"],
    mist: [25, "Damage does not heal; wounded lands give fear"],
    swarm: [26, "Sacred sites count as beasts"],
    discord: [27, "Pays 1 energy for a second strife"],
    downpour: [28, "Repeats land powers by water; sacred sites are wetlands"],
    relentless: [29, "Repeats powers from three presence"],
    community: [30, "Blight spares presence beside Dahan"],
    incarna: [31, "Has an Incarna (2 = strides, 3 = brings strife)"],
    limit: [35, "Presence limit on the island"],
    cool: [36, "Energy for gaining cards without fire"],
    "sacred-badlands": [37, "Sacred sites count as badlands"],
    peaks: [40, "+1 range from three presence"],
    predator: [41, "Can swap presence for beasts (2 = beasts are free)"],
    "presence-defend": [42, "Defend per presence"],
    "half-energy": [43, "Track energy is halved (2 = energy doubled, card plays halved)"],
    anchor: [12, "Extra ravage damage needed to blight sacred sites"],
    gathering: [32, "Lands with four Dahan are sacred sites with Defend 1"],
    madness: [33, "Arriving presence brings strife; destroyed presence gives fear"],
    transform: [34, "Destroyed towns and cities shrink and leave instead"],
    "dark-fire": [38, "Moon and fire count as each other"],
    "beast-range": [39, "+1 range to lands with beasts"],
    lair: [45, "Explorers ignored in ravage at the Incarna"],
    drift: [44, "Free presence steps each phase"],
    reach: [46, "Extra range on every power"],
    heat: [-46, "Invaders at sacred sites have -1 health"],
    home: [-47, "Dahan have +4 health beside presence"]
  };
  var WEIGHTS = {
    explorer: [0, 24],
    town: [1, 78],
    city: [2, 128],
    dahan: [3, 40],
    blight: [4, 210],
    fear: [5, 34],
    presence: [6, 42],
    sacred: [7, 24],
    energy: [8, 24],
    plays: [9, 90],
    element: [10, 26],
    card: [11, 110],
    reach: [12, 60],
    next: [13, 70],
    hold: [14, 14],
    build: [15, 80],
    slow: [16, 85],
    cost: [17, 12],
    reveal: [18, 40],
    income: [19, 24],
    tempo: [20, 90],
    dry: [21, 50],
    lost: [22, 40],
    edge: [23, 6],
    later: [24, 62],
    strike: [25, 55],
    threat: [26, 23],
    token: [27, 100],
    horizon: [28, 9],
    think: [29, 3],
    foresee: [30, 1]
  };
  var isLandPower = (c) => !["spirit", "another", "self"].includes(c.target);
  function parseTarget(text) {
    const t2 = { bits: 0, any: 0, all: 0, none: 0, min: 1 };
    for (const w of (text || "any").toLowerCase().split(/\s+/)) {
      if (w === "any" || !w) continue;
      const terr = w.split("/").reduce((a, x) => a >= 0 && x in TERRAIN ? a | TERRAIN[x] : -1, 0);
      if (terr > 0) {
        t2.bits |= terr;
        continue;
      }
      const neg = w[0] === "!";
      const [name, min] = w.replace("!", "").split(">=");
      const mask = name === "quake" ? 0 : pieces(name);
      if (!mask) {
        if (name === "quake") continue;
        throw new FxError(`unknown target "${w}"`);
      }
      if (neg) t2.none |= mask;
      else if (t2.any) t2.all |= mask;
      else {
        t2.any = mask;
        t2.min = +(min || 1);
      }
    }
    return t2;
  }
  function parseNode(text) {
    const n = { value: null, plus: 0, playsPlus: 0, need: Array(8).fill(0), fx: [] };
    const parts = [];
    let d = 0, cur = "";
    for (const ch of text.trim()) {
      if (ch === "[") d++;
      if (ch === "]") d--;
      if (ch === "+" && !d) {
        parts.push(cur);
        cur = "+";
      } else cur += ch;
    }
    parts.push(cur);
    for (let raw of parts) {
      raw = raw.trim();
      if (!raw || raw === "+") continue;
      const plus = raw[0] === "+";
      const w = raw.replace(/^\+/, "");
      if (/^\d+$/.test(w)) {
        if (plus) n.plus += +w;
        else n.value = +w;
      } else if (/^\d+\/$/.test(w)) n.plus += parseInt(w, 10);
      else if (w[0] === "[") n.fx.push(w.slice(1, -1).trim());
      else if (w === "any") n.fx.push("element any 1");
      else if (w === "reclaim") n.fx.push("reclaim 1");
      else if (w === "marker") n.fx.push("resource 1");
      else if (w === "minor") continue;
      else if (ELEMENTS.includes(w)) n.need[ELEMENTS.indexOf(w)]++;
      else throw new FxError(`unknown track space "${w}"`);
    }
    if (/\+0\/\+1/.test(text)) {
      n.playsPlus = 1;
      n.plus = 0;
    }
    return n;
  }
  function parseDeck(text) {
    return [...(text || "111-2222-33333").toUpperCase().replace(/[^123CS]/g, "")].map((ch) => ({ 1: 1, 2: 2, 3: 3, C: 4, S: 5 })[ch]);
  }
  var EDGES = [[0, 1, 0, 0], [1, 2, 1, 1], [2, 3, 0, 0]];
  function buildMap(names, boards) {
    const lands = [];
    names.forEach((name, b) => {
      const src = boards[name];
      for (let n = 0; n <= 8; n++) lands.push({ id: b * 9 + n, board: b, name, num: n, terrain: n ? src.terrains[n - 1] : "O", coastal: n >= 1 && n <= 3, adj: /* @__PURE__ */ new Set() });
      const link = (x, y) => {
        lands[b * 9 + x].adj.add(b * 9 + y);
        lands[b * 9 + y].adj.add(b * 9 + x);
      };
      src.internal_adjacencies.forEach(([x, y]) => link(x, y));
      [1, 2, 3].forEach((n) => link(0, n));
    });
    const edge = (b, k) => {
      const src = boards[names[b]];
      const at2 = [0, src.boundaries[0].length, src.boundaries[0].length + src.boundaries[1].length, src.envelope.length - 1];
      return { lands: src.envelope.slice(at2[k], at2[k + 1] + 1).reverse(), cuts: [0, ...[...src.boundaries[k]].sort((x, y) => x - y), 7] };
    };
    for (const [b1, b2, e1, e2] of EDGES) {
      if (b1 >= names.length || b2 >= names.length) continue;
      const x = edge(b1, e1), y = edge(b2, e2);
      let i = 1, j = y.cuts.length - 2;
      while (i < x.cuts.length && j >= 0) {
        const p = b1 * 9 + x.lands[i - 1], q = b2 * 9 + y.lands[j];
        lands[p].adj.add(q);
        lands[q].adj.add(p);
        if (x.cuts[i] + y.cuts[j] > 6) j--;
        else i++;
      }
    }
    return lands.map((l) => ({ ...l, adj: [...l.adj].sort((x, y) => x - y).slice(0, 11) }));
  }
  var TERR = { J: 1, M: 2, S: 4, W: 8, O: 16 };
  function setupBoard(b, map, boards, names, cfg, put) {
    const own = map.filter((l) => l.board === b && l.num);
    const icons = boards[names[b]].pieces;
    const state2 = own.map((l) => ({ l, p: { ...icons[l.num] || {} } }));
    if (cfg.tokens !== false) {
      const plain = state2.find((x) => !icons[x.l.num]);
      if (plain) plain.p.beasts = 1;
      const two = state2.find((x) => x.l.num === 2);
      two.p.disease = (two.p.disease || 0) + 1;
    }
    const at2 = {
      dahan: (x) => x.p.dahan || 0
    };
    const find2 = (where, forPresence) => {
      const w = where.toLowerCase();
      const last2 = (f) => state2.filter(f).at(-1);
      const first = (f) => state2.filter(f)[0];
      if (w[0] === "#") return state2.find((x) => x.l.num === +w.slice(1));
      const m = w.match(/^((?:jungle|mountain|sands|wetland)(?:\/(?:jungle|mountain|sands|wetland))*)(-low)?$/);
      if (m) {
        const f = (x) => m[1].split("/").some((k) => TERR[x.l.terrain] === TERRAIN[k]);
        return m[2] ? first(f) : last2(f);
      }
      const byDahan = [...state2].sort((x, y) => at2.dahan(y) - at2.dahan(x) || y.l.num - x.l.num);
      switch (w) {
        case "dahan1":
          return byDahan[0];
        case "dahan2":
          return byDahan[1];
        case "dahan-low":
          return first((x) => at2.dahan(x) === 1);
        case "inland-dahan":
          return last2((x) => x.l.num > 3 && at2.dahan(x)) || state2.at(-1);
        case "inland":
          return state2.at(-1);
        case "coast":
          return state2[1];
        case "highest":
          return state2.at(-1);
        case "blight":
          return last2((x) => x.p.blight) || state2.at(-1);
        case "beasts":
          return last2((x) => x.p.beasts) || last2((x) => !icons[x.l.num]) || state2.at(-1);
        case "t":
        case "t-icon":
          return last2((x) => icons[x.l.num]?.t) || state2.at(-1);
        case "no-town":
          return last2((x) => !x.p.t);
        case "no-building":
          return last2((x) => !x.p.t && !x.p.c);
        case "no-icon":
          return last2((x) => !icons[x.l.num]) || state2.at(-1);
        case "empty":
          return last2((x) => !Object.keys(x.p).length) || state2.at(-1);
        default:
          throw new FxError(`unknown setup land "${where}"${forPresence ? "" : ""}`);
      }
    };
    const drop = (spec, player) => {
      const m = spec.trim().match(/^(?:(\d+) )?([a-z]*)\s*@(.+)$/i) || spec.trim().match(/^(\d+)()@(.+)$/);
      if (!m) {
        const r = spec.trim().match(/^(resource|lost) (\d+)$/);
        if (r && player >= 0) {
          put.player(player, r[1] === "lost" ? P.LOST : P.RES, +r[2]);
          return;
        }
        throw new FxError(`cannot read setup "${spec}"`);
      }
      const n = +(m[1] || 1), what = m[2].toLowerCase(), where = m[3];
      if (where === "each-no-dahan") {
        state2.filter((x2) => !x2.p.dahan).forEach((x2) => {
          x2.p[what] = (x2.p[what] || 0) + n;
        });
        return;
      }
      if (where === "ocean") {
        put.presence(b * 9, player, n);
        return;
      }
      const x = find2(where, !what);
      if (!what || what === "presence") put.presence(x.l.id, player, n);
      else if (what === "incarna") put.incarna(player, x.l.id);
      else if (what in FIELD) x.p[what] = (x.p[what] || 0) + n;
      else throw new FxError(`unknown setup piece "${what}"`);
    };
    return { state: state2, drop };
  }
  function resolveAdversary(adv, level) {
    const out = { fear: [3, 3, 3], deck: "111-2222-33333", rules: {}, setup: [], hooks: {}, difficulty: adv?.base ?? 0, escalate: adv?.escalate || "", loss: adv?.loss || "", lossAt: adv?.lossAt || 0 };
    if (!adv) return out;
    Object.assign(out.rules, adv.rules || {});
    for (const [k, v] of Object.entries(adv.hooks || {})) out.hooks[k] = v;
    for (const lv of (adv.levels || []).slice(0, level)) {
      if (lv.fear) out.fear = lv.fear;
      if (lv.deck) out.deck = lv.deck;
      if (lv.difficulty !== void 0) out.difficulty = lv.difficulty;
      if (lv.escalate) out.escalate = lv.escalate;
      Object.assign(out.rules, lv.rules || {});
      out.setup.push(...lv.setup || []);
      for (const [k, v] of Object.entries(lv.hooks || {})) out.hooks[k] = out.hooks[k] ? `${out.hooks[k]}; ${v}` : v;
    }
    return out;
  }
  function applyAspect(spirit, aspect) {
    if (!aspect) return spirit;
    const s = structuredClone(spirit);
    s.name = `${spirit.name} (${aspect.name})`;
    s.traits = { ...s.traits, ...aspect.traits || {} };
    for (const k of Object.keys(s.traits)) if (s.traits[k] === 0 || s.traits[k] === null) delete s.traits[k];
    for (const k of ["growth", "energy", "plays", "setup"]) if (aspect[k]) s[k] = structuredClone(aspect[k]);
    if (aspect.setupAdd) s.setup = [...s.setup, ...aspect.setupAdd];
    if (aspect.dropInnates) s.innates = s.innates.filter((i) => !aspect.dropInnates.includes(i.name));
    if (aspect.innates) s.innates.push(...structuredClone(aspect.innates));
    if (aspect.dropCards) s.cards = s.cards.filter((c) => !aspect.dropCards.includes(c));
    if (aspect.cards) s.cards.push(...aspect.cards);
    if (aspect.startEnergy) s.startEnergy = (s.startEnergy || 0) + aspect.startEnergy;
    s.notes = [...s.notes || [], ...aspect.notes || []];
    return s;
  }
  function growthCost(text) {
    let have = 0, need = 0;
    for (const [op, n] of compileFx(text, { land: false })) if (op === 14) {
      have += n;
      need = Math.max(need, -have);
    }
    return need;
  }
  function compileGame(cfg, data2, opts = {}) {
    const { spirits, boards: names, level = 0 } = cfg;
    const n = spirits.length;
    if (n < 1 || n > 4) throw new Error("one to four spirits");
    const adv = resolveAdversary(cfg.adversary, level);
    if (cfg.deck) adv.deck = cfg.deck;
    for (const [k, v] of Object.entries(cfg.hooks || {})) if (v) adv.hooks[k] = adv.hooks[k] ? `${adv.hooks[k]}; ${v}` : v;
    const map = buildMap(names, data2.boards);
    const fxRows = [];
    const add2 = (rows) => {
      const at3 = fxRows.length;
      fxRows.push(...rows);
      return [at3, rows.length];
    };
    const guard = (label, f) => {
      try {
        return f();
      } catch (e) {
        if (e instanceof FxError) throw new Error(`${label}: ${e.message}`);
        throw e;
      }
    };
    const cards = [], index = /* @__PURE__ */ new Map();
    const banned = new Set(cfg.ban || []);
    const byId = new Map(data2.cards.map((c) => [c.id, c]));
    const addCard = (c) => {
      if (!index.has(c.id)) {
        index.set(c.id, cards.length);
        cards.push(c);
      }
      return index.get(c.id);
    };
    const hands = spirits.map((s, p) => [...s.cards, ...(cfg.extraCards || [])[p] || []].map((id2) => {
      const c = byId.get(id2);
      if (!c) throw new Error(`${s.name}: no card called "${id2}"`);
      return addCard(c);
    }));
    const minors = data2.cards.filter((c) => c.deck === "minor" && !banned.has(c.id)).slice(0, 160).map(addCard);
    const majors = data2.cards.filter((c) => c.deck === "major" && !banned.has(c.id)).slice(0, 160).map(addCard);
    const innateAt = spirits.map((s) => {
      const at3 = cards.length;
      for (const i of s.innates) cards.push({ ...i, id: `${s.id}:${i.name}`, innate: true, cost: 0, elements: [], owner: s.id });
      return at3;
    });
    const cardRows = cards.map((c) => guard(c.name, () => {
      const land = isLandPower(c);
      const tree = c.innate ? innateTree(c.levels) : null;
      const [at3, len] = add2(tree ? emit(tree, { land }) : compileFx(c.fx, { land }));
      const t2 = land ? parseTarget(c.target) : { bits: 0, any: 0, all: 0, none: 0, min: 1 };
      const need = Array(8).fill(0);
      for (const e of c.elements) need[ELEMENTS.indexOf(e)]++;
      const cond = c.far || c.hurry;
      const from = (c.from || "").split("/").reduce((a, w) => a | (TERRAIN[w] || 0), 0);
      return [
        0,
        c.cost || 0,
        c.speed === "slow" ? 1 : 0,
        ...packElements(need),
        c.innate ? 3 : c.deck === "major" ? 1 : c.deck === "minor" ? 0 : 2,
        land ? 0 : { spirit: 1, another: 2, self: 3 }[c.target],
        { presence: 0, sacred: 1, incarna: 2 }[c.src] || 0,
        from,
        c.range ?? 0,
        t2.bits,
        t2.all,
        t2.any,
        t2.none,
        at3,
        len,
        cond ? c.far ? 1 : 2 : 0,
        ...cond ? packElements(parseNeed(cond)) : [0, 0],
        t2.min,
        0,
        0,
        0,
        0
      ];
    }));
    const extras = [];
    const later = [];
    const spiritRows = spirits.map((s, p) => guard(s.name, () => {
      const growth2 = s.growth.map((g) => ({ pick: g.pick, options: g.options.map((o) => [...add2(compileFx(o, { land: false })), growthCost(o)]) }));
      const tracks = ["energy", "plays"].map((k) => s[k].map(parseNode).map((nd) => {
        const fx2 = nd.fx.length ? add2(compileFx(nd.fx.join("; "), { land: false })) : [0, 0];
        const main = nd.value !== null ? nd.value : nd.plus ? 100 + nd.plus : 0;
        const [l, h] = packElements(nd.need);
        return k === "energy" ? [main, nd.playsPlus ? 101 : 0, l, h, ...fx2] : [0, main, l, h, ...fx2];
      }));
      const traits = Array(56).fill(0);
      for (const [k, v] of Object.entries(s.traits || {})) {
        const t2 = TRAITS[k];
        if (!t2) throw new FxError(`unknown special rule "${k}"`);
        if (t2[0] >= 0) traits[t2[0]] = t2[2] === "terrain" ? String(v).split("/").reduce((a, w) => a | (TERRAIN[w] || 0), 0) : +v;
      }
      later.push({ growth: growth2, tracks, hand: hands[p] });
      return { s, traits };
    }));
    const hookRows = Object.entries(HOOKS).map(([k]) => adv.hooks[k] ? guard(`adversary ${k}`, () => add2(compileFx(adv.hooks[k]))) : [0, 0]);
    const fearList = data2.fear.filter((f) => !banned.has(f.name));
    const fearRows = fearList.map((f) => [0, ...f.levels.flatMap((l) => guard(f.name, () => add2(compileFx(l)))), 0]);
    const blightList = data2.blight.filter((b) => !banned.has(b.name));
    const blightRows = blightList.map((b) => guard(b.name, () => [b.healthy ? 1 : 0, b.blight, ...add2(compileFx(b.now)), ...add2(compileFx(b.each, { land: false })), ...add2(compileFx(b.nowEach, { land: false }))]));
    const fxWords = fxRows.length * 8;
    const pushWords = (w) => {
      const at3 = fxWords + extras.length;
      extras.push(...w);
      return at3;
    };
    const spiritWords = spiritRows.flatMap(({ s, traits }, p) => {
      const { growth: growth2, tracks, hand: hand2 } = later[p];
      const gAt = pushWords(growth2.flatMap((g) => [g.pick, g.options.length, ...g.options.flat()]));
      const eAt = pushWords(tracks[0].flat());
      const cAt = pushWords(tracks[1].flat());
      const hAt = pushWords(hand2);
      return [0, gAt, growth2.length, eAt, tracks[0].length, cAt, tracks[1].length, innateAt[p], s.innates.length, hAt, hand2.length, s.startEnergy || 0, 0, 0, 0, 0, ...traits];
    });
    const rules = Array(64).fill(0);
    for (const [k, [at3, d]] of Object.entries(RULES)) {
      void k;
      rules[at3] = d;
    }
    for (const src of [adv.rules, cfg.rules || {}]) {
      for (const [k, v] of Object.entries(src)) {
        if (!(k in RULES)) throw new Error(`unknown rule "${k}"`);
        rules[RULES[k][0]] = +v;
      }
    }
    rules[43] = ESCALATIONS[adv.escalate] ?? 0;
    rules[44] = LOSSES[adv.loss] ?? 0;
    rules[45] = adv.lossAt;
    spirits.forEach((s, p) => {
      if (s.traits?.heat) rules[46] = p + 1;
      if (s.traits?.home) rules[47] = p + 1;
    });
    hookRows.forEach(([a, l], k) => {
      rules[48 + k * 2] = a;
      rules[49 + k * 2] = l;
    });
    const weights = Array(32).fill(0);
    for (const [k, [at3, d]] of Object.entries(WEIGHTS)) weights[at3] = cfg.weights?.[k] ?? data2.weights?.[k] ?? d;
    const setup = [];
    const put = {
      presence: (land, p, k) => setup.push([land, L.P + p, k]),
      incarna: (p, land) => setup.push([-1, PLAYERS + p * PS + P.INCARNA, land]),
      player: (p, f, v) => setup.push([-1, PLAYERS + p * PS + f, v])
    };
    names.forEach((_, b) => {
      const { state: state2, drop } = setupBoard(b, map, data2.boards, names, cfg, put);
      adv.setup.forEach((x) => guard("adversary setup", () => drop(x, -1)));
      guard(spirits[b].name, () => spirits[b].setup.forEach((x) => drop(x, b)));
      (cfg.setup || []).forEach((x) => guard("scenario setup", () => drop(x, -1)));
      for (const { l, p } of state2) for (const [k, v] of Object.entries(p)) if (v) setup.push([l.id, FIELD[k], v]);
    });
    const N = map.length;
    const dist = new Int32Array(N * N).fill(99);
    for (let a = 0; a < N; a++) {
      dist[a * N + a] = 0;
      const q = [a];
      while (q.length) {
        const x = q.shift();
        if (x !== a && !map[x].num) continue;
        for (const y of map[x].adj) if (dist[a * N + y] === 99) {
          dist[a * N + y] = dist[a * N + x] + 1;
          q.push(y);
        }
      }
    }
    const order = parseDeck(adv.deck);
    const games = opts.games ?? 100;
    const log = opts.log ? 12e5 : 16;
    const size2 = LANDS + N * LS;
    const mem = [];
    const head = Array(64).fill(0);
    let at2 = 64;
    const block = (words2) => {
      const p = at2;
      mem.push([p, words2]);
      at2 += words2.length;
      return p;
    };
    const room = (k) => {
      const p = at2;
      at2 += k;
      return p;
    };
    head[0] = n;
    head[1] = N;
    head[3] = size2;
    head[4] = block(map.flatMap((l) => {
      const r = [TERR[l.terrain], l.coastal ? 1 : 0, l.board, l.num, l.adj.length, ...l.adj];
      while (r.length < 16) r.push(0);
      return r;
    }));
    head[5] = block(dist);
    head[6] = block(cardRows.flat());
    head[7] = cards.length;
    head[8] = block([...fxRows.flat(), ...extras]);
    head[9] = block(spiritWords);
    head[10] = block(rules);
    head[11] = block(weights);
    head[12] = block(fearRows.flat());
    head[13] = Math.min(160, fearRows.length);
    head[14] = block(blightRows.flat());
    head[15] = blightRows.length;
    head[16] = block(order);
    head[17] = order.length;
    head[18] = block(minors);
    head[19] = minors.length;
    head[20] = block(majors);
    head[21] = majors.length;
    head[30] = block(setup.flat());
    head[31] = setup.length;
    head[32] = adv.fear[0];
    head[33] = adv.fear[1];
    head[34] = adv.fear[2];
    head[22] = room(n * 64 * 3);
    head[23] = room(16 + 5 * 160);
    head[25] = room(cards.length * 6);
    head[36] = room(2048);
    head[2] = room(size2 * 16);
    head[24] = room(games * 12);
    head[26] = room(log);
    head[27] = log;
    head[37] = opts.log ? 1 : 0;
    return { names: spirits.map((s) => s.name), head, blocks: mem, words: at2, map, cards, size: size2, games, adversary: adv, fearList, blightList, players: n, order };
  }

  // web/js/store.js
  var KEY = "island-lab-1";
  var KINDS = ["adversaries", "scenarios", "spirits", "aspects", "cards"];
  var blank = () => ({
    table: { seats: [{ spirit: "lightnings-swift-strike", aspect: "", board: "A" }, { spirit: "vital-strength-of-the-earth", aspect: "", board: "B" }], adversary: "prussia", level: 2, scenario: "" },
    custom: Object.fromEntries(KINDS.map((k) => [k, []])),
    games: 200,
    runs: [],
    seed: 1,
    seen: {}
  });
  function read() {
    try {
      return JSON.parse(localStorage.getItem(KEY));
    } catch {
      return null;
    }
  }
  var saved = globalThis.window?.claude?.hot?.data?.state || read();
  var state = { ...blank(), ...saved || {} };
  for (const k of KINDS) state.custom[k] ||= [];
  var timer = 0;
  function save() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        localStorage.setItem(KEY, JSON.stringify(state));
      } catch {
      }
    }, 200);
  }
  globalThis.window?.claude?.hot?.snapshot?.(() => ({ state }));
  function data() {
    const out = { ...base_default };
    for (const k of KINDS) out[k] = [...base_default[k] || [], ...state.custom[k]];
    return out;
  }
  var find = (kind2, id2) => data()[kind2].find((x) => x.id === id2);
  function spiritOf(seat) {
    const s = find("spirits", seat.spirit) || base_default.spirits[0];
    return applyAspect(s, seat.aspect && find("aspects", seat.aspect));
  }
  function config(table = state.table, change = {}) {
    const sc = table.scenario ? find("scenarios", table.scenario) : null;
    return {
      spirits: table.seats.map(spiritOf),
      boards: table.seats.map((s) => s.board),
      adversary: find("adversaries", table.adversary),
      level: table.level,
      rules: sc?.rules,
      setup: sc?.setup,
      hooks: sc?.hooks,
      deck: sc?.deck,
      ...change
    };
  }
  function describeTable(t2 = state.table) {
    const adv = find("adversaries", t2.adversary);
    const foe = !adv || adv.id === "none" ? "no adversary" : `${adv.name} ${t2.level}`;
    const sc = t2.scenario ? `, ${find("scenarios", t2.scenario)?.name ?? ""}` : "";
    return `${t2.seats.map((s) => spiritOf(s).name).join(" + ")} vs ${foe}${sc}`;
  }
  var slug = (s) => s.toLowerCase().replace(/'/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "untitled";

  // web/js/dom.js
  var $ = (q, el = document) => el.querySelector(q);
  var $$ = (q, el = document) => [...el.querySelectorAll(q)];
  var esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var pct = (v) => `${Math.round(v * 100)}%`;
  var SEAT = ["#ff7d5c", "#f1c968", "#c99cff", "#7fe0ff"];
  var t = 0;
  function toast(text) {
    const el = $("#toast");
    el.textContent = text;
    clearTimeout(t);
    t = setTimeout(() => {
      el.textContent = "";
    }, 4500);
  }
  var options = (list2, value) => list2.map(([v, n]) => `<option value="${esc(v)}"${String(v) === String(value) ? " selected" : ""}>${esc(n)}</option>`).join("");
  var groupBy = (list2, key) => {
    const m = /* @__PURE__ */ new Map();
    for (const x of list2) {
      const k = key(x);
      if (!m.has(k)) m.set(k, []);
      m.get(k).push(x);
    }
    return m;
  };
  var bar = (name, v, { lo, hi, text, color, me, id: id2 } = {}) => `<div class="b${me ? " me" : ""}"><span>${id2 ? `<button data-pick="${esc(id2)}">${esc(name)}</button>` : esc(name)}</span><i><u style="width:${(v * 100).toFixed(1)}%${color ? `;--c:${color}` : ""}"></u>${lo !== void 0 ? `<s style="left:${(lo * 100).toFixed(1)}%;width:${((hi - lo) * 100).toFixed(1)}%"></s>` : ""}</i><em>${esc(text ?? pct(v))}</em></div>`;

  // web/js/table.js
  var BOARDS = "ABCDEFGH".split("");
  var changed = () => {
  };
  function onTable(f) {
    changed = f;
  }
  function spiritOptions(value) {
    const own = new Set(state.custom.spirits.map((s) => s.id));
    const groups = groupBy([...data().spirits].sort((a, b) => a.name.localeCompare(b.name)), (s) => own.has(s.id) ? "My spirits" : s.set || "Other");
    return [...groups].map(([g, list2]) => `<optgroup label="${esc(g)}">${options(list2.map((s) => [s.id, s.name]), value)}</optgroup>`).join("");
  }
  function drawTable() {
    const t2 = state.table;
    const adv = find("adversaries", t2.adversary) || find("adversaries", "none");
    if (!find("adversaries", t2.adversary)) t2.adversary = "none";
    t2.level = Math.min(t2.level, adv.levels.length);
    const el = $("#table");
    el.innerHTML = `${t2.seats.map((s, i) => {
      const asp = data().aspects.filter((a) => a.spirit === s.spirit);
      return `<div class="seat"><i class="dot" style="background:${SEAT[i]}"></i><select id="sp${i}" aria-label="Spirit ${i + 1}">${spiritOptions(s.spirit)}</select><select id="bd${i}" aria-label="Board for spirit ${i + 1}">${options(BOARDS.map((b) => [b, b]), s.board)}</select>${t2.seats.length > 1 ? `<button class="x" data-drop="${i}" aria-label="Remove spirit ${i + 1}">×</button>` : "<span></span>"}
      ${asp.length ? `<select id="as${i}" class="wide" aria-label="Aspect for spirit ${i + 1}">${options([["", "No aspect"], ...asp.map((a) => [a.id, `${a.name}${a.unsure ? " (rough)" : ""}`])], s.aspect)}</select>` : ""}</div>`;
    }).join("")}
  <div class="foe"><select id="adv" aria-label="Adversary">${options(data().adversaries.map((a) => [a.id, a.id === "none" ? a.name : `vs ${a.name}`]), t2.adversary)}</select>
    <select id="lvl" aria-label="Adversary level">${options(Array.from({ length: adv.levels.length + 1 }, (_, k) => [k, `Level ${k}`]), t2.level)}</select>
    <select id="scn" class="wide" aria-label="Scenario or house rules">${options([["", "No scenario"], ...data().scenarios.map((s) => [s.id, s.name])], t2.scenario)}</select></div>
  ${t2.seats.length < 4 ? '<button id="addseat">Add spirit</button>' : ""}`;
  }
  function bindTable() {
    const el = $("#table");
    el.addEventListener("change", (e) => {
      const t2 = state.table, id2 = e.target.id, v = e.target.value;
      const seat = t2.seats[+id2.slice(2)];
      if (id2.startsWith("sp")) {
        seat.spirit = v;
        seat.aspect = "";
      } else if (id2.startsWith("as")) seat.aspect = v;
      else if (id2.startsWith("bd")) {
        const other = t2.seats.find((s) => s !== seat && s.board === v);
        if (other) other.board = seat.board;
        seat.board = v;
      } else if (id2 === "adv") {
        t2.adversary = v;
        const n = find("adversaries", v).levels.length;
        t2.level = Math.min(t2.level || Math.min(2, n), n);
      } else if (id2 === "lvl") t2.level = +v;
      else if (id2 === "scn") t2.scenario = v;
      done(id2);
    });
    el.addEventListener("click", (e) => {
      const t2 = state.table;
      if (e.target.id === "addseat") {
        const free = data().spirits.find((s) => !t2.seats.some((x) => x.spirit === s.id));
        t2.seats.push({ spirit: free.id, aspect: "", board: BOARDS.find((b) => !t2.seats.some((x) => x.board === b)) });
        done(`sp${t2.seats.length - 1}`);
      } else if (e.target.dataset.drop) {
        t2.seats.splice(+e.target.dataset.drop, 1);
        done("sp0");
      }
    });
  }
  function done(focus) {
    save();
    drawTable();
    document.getElementById(focus)?.focus();
    changed();
  }

  // web/js/engine.js
  async function loadEngine(bytes) {
    const { instance } = await WebAssembly.instantiate(bytes, {});
    const e = instance.exports;
    e.__wasm_call_ctors?.();
    return e;
  }
  var REASONS = {
    1: "Island cleared at Terror Level I",
    2: "Only explorers left at Terror Level II",
    3: "No cities left at Terror Level III",
    4: "Fear deck emptied"
  };
  var LOSS_REASONS = {
    1: "Too much blight",
    2: "A spirit lost all its presence",
    3: "Invader deck ran out",
    5: "Turn limit",
    11: "Capital grew too large",
    12: "Too many towns",
    13: "Too many coastal cities",
    14: "Irreparable damage",
    15: "Hunters wiped out the beasts",
    16: "Land stripped bare"
  };
  function runBatch(engine2, cfg, data2, { games = 100, seed = 1, log = false } = {}) {
    const c = compileGame(cfg, data2, { games, log });
    const p = engine2.blood_alloc(c.words * 4, 16) >>> 0;
    if (!p) throw new Error("not enough memory for this game");
    const m = new Int32Array(engine2.memory.buffer, p, c.words);
    m.fill(0);
    m.set(c.head, 0);
    for (const [at2, words2] of c.blocks) m.set(words2, at2);
    engine2.si_run(p, c.words, seed, games);
    const mem = new Int32Array(engine2.memory.buffer, p, c.words);
    const rows = [];
    for (let k = 0; k < games; k++) {
      const r = mem.subarray(c.head[24] + k * 12, c.head[24] + k * 12 + 12);
      rows.push({ win: r[0], reason: r[1], turns: r[2], terror: r[3], fear: r[4], blight: r[5], explorers: r[6] % 1e3, towns: Math.floor(r[6] / 1e3) % 1e3, cities: Math.floor(r[6] / 1e6), dahan: r[7], fearCards: r[8], blighted: r[9], pool: r[10], seed: r[11] });
    }
    const cards = c.cards.map((card, k) => {
      const r = mem.subarray(c.head[25] + k * 6, c.head[25] + k * 6 + 6);
      return { id: card.id, name: card.name, innate: !!card.innate, held: r[0], played: r[1], used: r[2], wins: r[3], seen: r[4], value: r[5] };
    });
    const replay = log ? mem.slice(c.head[26], c.head[26] + mem[28]) : null;
    engine2.blood_free?.(p, c.words * 4, 16);
    return { rows, cards, replay, game: c };
  }
  function readReplay(replay, size2) {
    const steps2 = [];
    let i = 0;
    let events = [];
    while (i < replay.length) {
      const [code, a, b, c] = replay.subarray(i, i + 4);
      i += 4;
      if (code === 99) {
        steps2.push({ tag: a, events, state: replay.slice(i, i + size2) });
        events = [];
        i += b || size2;
      } else if (code === 0) break;
      else events.push({ code, a, b, c });
    }
    return steps2;
  }
  function wilson(w, n) {
    if (!n) return [0, 0, 1];
    const z = 1.96, p = w / n, d = 1 + z * z / n;
    const mid = (p + z * z / (2 * n)) / d, r = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
    return [p, Math.max(0, mid - r), Math.min(1, mid + r)];
  }

  // web/js/pool.js
  var engine = null;
  var ready = loadEngine(base_default.wasm).then((e) => {
    engine = e;
    return e;
  });
  function playOne(cfg, seed) {
    return runBatch(engine, cfg, data(), { games: 1, seed, log: true });
  }
  var size = Math.max(1, Math.min(8, (navigator.hardwareConcurrency || 2) - 1));
  var workers = null;
  var queue = [];
  var jobs = /* @__PURE__ */ new Map();
  var next = 1;
  async function open() {
    if (workers) return;
    workers = [];
    const make = () => new Promise((done2) => {
      let w;
      try {
        w = new Worker("worker.js");
      } catch {
        done2(null);
        return;
      }
      const t2 = setTimeout(() => {
        w.terminate();
        done2(null);
      }, 2e4);
      w.onmessage = (e) => {
        if (e.data === "ready") {
          clearTimeout(t2);
          w.onmessage = (m) => finish(w, m.data);
          done2(w);
        }
      };
      w.onerror = () => {
        clearTimeout(t2);
        done2(null);
      };
      w.postMessage({ wasm: base_default.wasm });
    });
    const first = await make();
    if (first) workers = [first, ...(await Promise.all(Array.from({ length: size - 1 }, make))).filter(Boolean)];
  }
  function finish(w, m) {
    w.busy = false;
    const j = jobs.get(m.id);
    jobs.delete(m.id);
    if (j) {
      if (m.error) j.fail(new Error(m.error));
      else j.done(m.out);
    }
    pump();
  }
  function pump() {
    if (!workers.length) {
      const j = queue.shift();
      if (!j) return;
      inline(j).then(j.done, j.fail).then(pump);
      return;
    }
    for (const w of workers) {
      if (w.busy) continue;
      const j = queue.shift();
      if (!j) return;
      w.busy = true;
      jobs.set(j.id, j);
      w.postMessage({ id: j.id, cfg: j.cfg, data: { ...data(), wasm: null }, opt: j.opt });
    }
  }
  async function inline({ cfg, opt }) {
    const rows = [], cards = /* @__PURE__ */ new Map();
    for (let k = 0; k < opt.games; k++) {
      await new Promise((r2) => {
        setTimeout(r2);
      });
      const r = slim(runBatch(engine, cfg, data(), { games: 1, seed: opt.seed + k }));
      rows.push(...r.rows);
      merge(cards, r.cards);
    }
    return { rows, cards: [...cards.values()] };
  }
  function merge(map, list2) {
    for (const c of list2) {
      const t2 = map.get(c.id);
      if (!t2) map.set(c.id, { ...c });
      else for (const k of ["held", "played", "used", "wins", "seen", "value"]) t2[k] += c[k];
    }
  }
  var slim = (r) => ({ rows: r.rows, cards: r.cards.filter((c) => c.held || c.used || c.seen) });
  async function batch(cfg, opt) {
    await ready;
    await open();
    return new Promise((done2, fail) => {
      queue.push({ id: next++, cfg, opt, done: done2, fail });
      pump();
    });
  }
  function cancelAll() {
    queue.forEach((j) => j.fail(new Error("stopped")));
    queue = [];
  }
  async function simulate(cfg, games, seed, tick) {
    const chunk = Math.max(5, Math.min(25, Math.ceil(games / 20)));
    const total = { rows: [], cards: /* @__PURE__ */ new Map() };
    const parts = [];
    for (let at2 = 0; at2 < games; at2 += chunk) {
      parts.push(batch(cfg, { games: Math.min(chunk, games - at2), seed: seed + at2 }).then((r) => {
        total.rows.push(...r.rows);
        merge(total.cards, r.cards);
        tick?.(total);
      }));
    }
    await Promise.all(parts);
    total.rows.sort((a, b) => a.seed - b.seed);
    return total;
  }

  // web/js/story.js
  var PIECE = { 1: "Explorer", 2: "Town", 4: "City", 8: "Dahan", 16: "Blight", 32: "Beasts", 64: "Disease", 128: "Wilds", 256: "Badlands", 512: "Vitality", 1024: "Presence", 2048: "Strife" };
  var TNAME = { 1: "Jungle", 2: "Mountain", 4: "Sands", 8: "Wetland", 16: "Ocean", 32: "Coastal" };
  function invaderCard(v) {
    if (!v) return "";
    const stage = v >> 10 & 3;
    const t2 = v & 47;
    const names = Object.entries(TNAME).filter(([b]) => t2 & +b).map(([, n]) => n);
    return `${names.join(" + ") || "Salt"}${stage ? ` (${"I".repeat(stage)})` : ""}`;
  }
  function landName(game2, l) {
    const x = game2.map[l];
    if (!x) return "";
    return x.num ? `${x.name}${x.num}` : `${x.name} ocean`;
  }
  function tell(e, game2) {
    const at2 = (l) => landName(game2, l);
    const who = (p) => game2.names[p] ?? "Spirit";
    const card = (c) => game2.cards[c]?.name ?? "?";
    switch (e.code) {
      case 1:
        return { kind: "turn", text: `Turn ${e.a}` };
      case 2:
        return { kind: "growth", text: `${who(e.a)} grows: option ${growthNames(e.b).join(" and ") || "none"}` };
      case 3:
        return { kind: "play", text: `${who(e.a)} plays ${card(e.b)}` };
      case 4:
        return { kind: "power", land: e.c < 100 ? e.c : void 0, text: `${who(e.a)} uses ${card(e.b)}${e.c >= 100 ? e.c - 100 === e.a ? "" : ` on ${who(e.c - 100)}` : ` in ${at2(e.c)}`}` };
      case 5:
        return { kind: "ravage", land: e.a, text: `Ravage in ${at2(e.a)}: ${e.b} damage${e.c > e.b ? ` (${e.c - e.b} defended)` : ""}` };
      case 7:
        return { kind: "stop", land: e.a, text: `Disease stops the build in ${at2(e.a)}` };
      case 8:
        return { kind: "stop", land: e.a, text: `Wilds stop explorers in ${at2(e.a)}` };
      case 9:
        return { kind: "bad", text: "Escalation" };
      case 10:
        return { kind: "bad", land: e.a, text: `Blight added in ${at2(e.a)}` };
      case 11:
        return { kind: "good", land: e.a, text: `Blight removed from ${at2(e.a)}` };
      case 12:
        return { kind: "good", land: e.a, text: `${["Explorer", "Town", "City"][e.b]} ${e.c ? "removed" : "destroyed"} in ${at2(e.a)}` };
      case 13:
        return { kind: "bad", land: e.a, text: `${e.b > 1 ? `${e.b} ` : ""}Dahan destroyed in ${at2(e.a)}` };
      case 14:
        return { kind: "bad", land: e.a, text: `${who(e.b)} loses presence in ${at2(e.a)}` };
      case 15:
        return { kind: "move", land: e.b, from: e.a, text: `${PIECE[e.c] || "Piece"} moves ${at2(e.a)} → ${at2(e.b)}` };
      case 16:
        return { kind: "bad", land: e.a, text: `${["Explorer", "Town", "City"][e.b]} added in ${at2(e.a)}` };
      case 17:
        return { kind: "growth", land: e.a, text: `${who(e.b)} adds presence in ${at2(e.a)}` };
      case 18:
        return { kind: "growth", text: `${who(e.a)} gains ${card(e.b)}` };
      case 19:
        return { kind: "fear", text: `Fear card: ${game2.fearList[e.a]?.name} (Terror Level ${e.b})` };
      case 20:
        return { kind: "invader", text: e.a === 3 ? `Explore ${invaderCard(e.b)}` : `${{ 1: "Ravage", 2: "Build", 4: "Extra build" }[e.a]} ${invaderCard(e.b) || "—"}${e.c ? `, ${invaderCard(e.c)}` : ""}` };
      case 21:
        return { kind: "good", land: e.a, text: `${PIECE[e.b] || "Token"} added in ${at2(e.a)}` };
      case 22:
        return { kind: "move", land: e.a, text: `${who(e.b)}'s Incarna moves to ${at2(e.a)}` };
      case 23:
        return { kind: "growth", text: `${who(e.a)} forgets ${card(e.b)}` };
      case 24:
        return { kind: "bad", text: `Blight card flips: ${game2.blightList[e.a]?.name ?? "Blighted Island"}` };
      case 90:
        return { kind: "end", text: e.a === 1 ? `Victory. ${REASONS[e.b] || ""}` : `Defeat. ${LOSS_REASONS[e.b] || ""}` };
      default:
        return null;
    }
  }
  function growthNames(bits) {
    const out = [];
    for (let k = 0; k < 20; k++) if (bits >> k & 1) out.push(k + 1);
    return out;
  }
  function readState(st, game2) {
    const lands = game2.map.map((l, k) => {
      const a = LANDS + k * LS;
      const sum = (f, n) => {
        let t2 = 0;
        for (let i = 0; i < n; i++) t2 += st[a + f + i];
        return t2;
      };
      return {
        ...l,
        e: st[a],
        t: sum(L.T, 4),
        c: sum(L.C, 5),
        dahan: sum(L.D, 6),
        blight: st[a + L.BLIGHT],
        beasts: st[a + L.BEASTS],
        disease: st[a + L.DISEASE],
        wilds: st[a + L.WILDS],
        badlands: st[a + L.BADLANDS],
        vitality: st[a + L.VITALITY],
        strife: st[a + L.SE] + st[a + L.ST] + st[a + L.SC],
        presence: [0, 1, 2, 3].map((p) => st[a + L.P + p]),
        defend: st[a + L.DEFEND],
        quake: st[a + L.QUAKE]
      };
    });
    const players = Array.from({ length: game2.players }, (_, p) => {
      const q = PLAYERS + p * PS;
      return { energy: st[q], energyShown: st[q + P.REVE], playsShown: st[q + P.REVP], lost: st[q + P.LOST], elements: Array.from(st.slice(q + P.EL, q + P.EL + 8)), incarna: st[q + P.INCARNA], markers: st[q + P.RES] };
    });
    return { turn: st[G.TURN], fear: st[G.FEAR], terror: st[G.TERROR], fearCards: st[G.FDRAWN], pool: st[G.POOL], blighted: st[G.BLIGHTED], ravage: [0, 1, 2].map((k) => st[G.RAV + k]).filter(Boolean), build: [0, 1, 2].map((k) => st[G.BLD + k]).filter(Boolean), extra: st[G.XTRA], totalFear: st[G.FEARALL], lands, players };
  }

  // web/js/mosaic.js
  var W = 1.24;
  var H = 1;
  function cells(pts) {
    return pts.map((p, i) => {
      let poly = [[0, 0, -1], [W, 0, -2], [W, H, -3], [0, H, -4]];
      for (let j = 0; j < pts.length && poly.length; j++) {
        if (j === i) continue;
        const q = pts[j];
        const nx = q[0] - p[0], ny = q[1] - p[1];
        const c = (q[0] ** 2 + q[1] ** 2 - (q[2] || 0) - p[0] ** 2 - p[1] ** 2 + (p[2] || 0)) / 2;
        const side = (v) => c - v[0] * nx - v[1] * ny;
        const out = [];
        for (let k = 0; k < poly.length; k++) {
          const a = poly[k], b = poly[(k + 1) % poly.length];
          const sa = side(a), sb = side(b);
          if (sa >= 0) out.push(a);
          if (sa >= 0 !== sb >= 0) {
            const t2 = sa / (sa - sb);
            out.push([a[0] + (b[0] - a[0]) * t2, a[1] + (b[1] - a[1]) * t2, sa >= 0 ? j : a[2]]);
          }
        }
        poly = out;
      }
      return poly;
    });
  }
  var hash = (n) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  function rough(a, b, seed, amp) {
    const flip = a[0] > b[0] || a[0] === b[0] && a[1] > b[1];
    const [s, e] = flip ? [b, a] : [a, b];
    const dx = e[0] - s[0], dy = e[1] - s[1];
    const len = Math.hypot(dx, dy);
    const n = Math.max(2, Math.round(len / 0.05));
    const pts = [];
    for (let k = 1; k < n; k++) {
      const t2 = k / n;
      const w = (hash(seed * 31 + k) - 0.5) * 2 * amp * Math.min(1, len * 4) * Math.sin(Math.PI * t2) ** 0.5;
      pts.push([s[0] + dx * t2 - dy / len * w, s[1] + dy * t2 + dx / len * w]);
    }
    return flip ? pts.reverse() : pts;
  }
  function paths(pts, k, ox, oy) {
    const polys = cells(pts);
    return polys.map((poly, i) => {
      const out = [];
      poly.forEach((a, n) => {
        const b = poly[(n + 1) % poly.length];
        const seed = a[2] >= 0 ? Math.min(i, a[2]) * 17 + Math.max(i, a[2]) : 200 + a[2] * -3 + i;
        out.push(a, ...rough(a, b, seed, a[2] === -4 ? 0.045 : a[2] < 0 ? 0.012 : 0.02));
      });
      const q = out.map((v) => [ox + v[0] * k, oy + v[1] * k]);
      const mid = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2];
      let d = "";
      q.forEach((v, n) => {
        const nx = q[(n + 1) % q.length];
        const m2 = mid(v, nx);
        d += n ? `Q${v[0].toFixed(1)} ${v[1].toFixed(1)} ${m2[0].toFixed(1)} ${m2[1].toFixed(1)}` : `M${m2[0].toFixed(1)} ${m2[1].toFixed(1)}`;
      });
      const m = mid(q[0], q[1]);
      return `${d}Q${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}Z`;
    });
  }
  function centre(poly) {
    let a = 0, x = 0, y = 0;
    poly.forEach((p, k) => {
      const q = poly[(k + 1) % poly.length];
      const c = p[0] * q[1] - q[0] * p[1];
      a += c;
      x += (p[0] + q[0]) * c;
      y += (p[1] + q[1]) * c;
    });
    return [x / (3 * a), y / (3 * a)];
  }

  // web/js/watch.js
  var FILL = { J: "var(--jungle)", M: "var(--mountain)", S: "var(--sands)", W: "var(--wetland)" };
  var TERRAIN2 = { J: "jungle", M: "mountain", S: "sands", W: "wetland" };
  var PHASE = ["Setup", "Growth and card plays", "Fear and ravage", "Explore", "Time passes", "Fast powers done", "End", "Power", "Build"];
  var game = null;
  var steps = [];
  var at = 0;
  var picked = -1;
  var timer2 = 0;
  function stopWatch() {
    clearInterval(timer2);
    timer2 = 0;
  }
  async function drawWatch(el) {
    stopWatch();
    el.innerHTML = '<p class="wait">Playing a game…</p>';
    await ready;
    load(state.seed);
    frame(el);
  }
  function load(seed) {
    state.seed = seed;
    save();
    const r = playOne(config(), seed);
    game = r.game;
    game.row = r.rows[0];
    steps = readReplay(r.replay, game.size).filter((s) => s.events.length || s.tag === 0 || s.tag === 6).map((s) => ({ tag: s.tag, view: readState(s.state, game), lines: s.events.map((e) => tell(e, game)).filter(Boolean) }));
    at = Math.min(state.seen.at ?? 0, steps.length - 1);
    if (state.seen.seed !== seed || state.seen.table !== describeTable()) at = 0;
    picked = -1;
  }
  function frame(el) {
    el.innerHTML = `<div class="watch"><div>
    <div class="status" id="status"></div>
    <div class="isle"><div id="board"></div>
      <div class="bar"><button id="prev" aria-label="Back one step">Back</button><button id="play" class="go">Play</button><button id="next">Next</button>
      <input type="range" id="scrub" min="0" max="${steps.length - 1}" value="${at}" aria-label="Step"><button id="again">New game</button><button id="loss">Find a loss</button><button id="win">Find a win</button></div></div>
    <div class="players" id="players"></div></div>
    <div><div id="land"></div><div class="log" id="log" tabindex="0" aria-label="Game log"></div></div></div>`;
    const log = $("#log");
    let turn = -1;
    log.innerHTML = steps.map((s, i) => {
      const head = s.view.turn !== turn ? `<h3>${s.view.turn ? `Turn ${s.view.turn}` : "Setup"}</h3>` : "";
      turn = s.view.turn;
      const lines = s.lines.filter((l) => l.kind !== "turn");
      return `${head}<section data-step="${i}">${lines.map((l) => `<p class="${l.kind}">${esc(l.text)}</p>`).join("") || `<p class="small">${PHASE[s.tag]}</p>`}</section>`;
    }).join("");
    log.onclick = (e) => {
      const s = e.target.closest("[data-step]");
      if (s) go(+s.dataset.step);
    };
    $("#prev").onclick = () => go(at - 1);
    $("#next").onclick = () => go(at + 1);
    $("#scrub").oninput = (e) => go(+e.target.value);
    $("#play").onclick = () => {
      if (timer2) {
        stopWatch();
        $("#play").textContent = "Play";
      } else {
        if (at >= steps.length - 1) go(0);
        $("#play").textContent = "Pause";
        timer2 = setInterval(() => {
          if (at >= steps.length - 1) {
            stopWatch();
            $("#play").textContent = "Play";
          } else go(at + 1);
        }, 900);
      }
    };
    const hunt = (want) => {
      for (let k = 1; k <= 60; k++) {
        const seed = state.seed + k;
        const r = playOne(config(), seed);
        if (want === null || r.rows[0].win === 1 === want) {
          load(seed);
          at = 0;
          frame(el);
          return;
        }
      }
      toast(`No ${want ? "win" : "loss"} in the next 60 games.`);
    };
    $("#again").onclick = () => hunt(null);
    $("#loss").onclick = () => hunt(false);
    $("#win").onclick = () => hunt(true);
    go(at);
  }
  function watchSeed(seed) {
    state.seed = seed;
    state.seen = {};
    save();
  }
  function go(k) {
    if (!steps.length || !$("#board")) {
      stopWatch();
      return;
    }
    at = Math.max(0, Math.min(steps.length - 1, k));
    state.seen = { at, seed: state.seed, table: describeTable() };
    save();
    const s = steps[at], v = s.view;
    $("#scrub").value = at;
    const cards = (list2) => list2.map(invaderCard).join(", ") || "none";
    const end = steps.length - 1 === at;
    const row = game.row;
    $("#status").innerHTML = `<div><b>${v.turn ? `Turn ${v.turn}` : "Setup"}</b>${end ? `${row.win ? "Win" : "Loss"}: ${esc((row.win ? REASONS : LOSS_REASONS)[row.reason] || "")}` : PHASE[s.tag]}</div>
    <div><b>${"I".repeat(v.terror)}</b>Terror level</div><div><b>${v.totalFear}</b>Fear, ${v.fearCards} cards earned</div><div><b>${v.pool}</b>Blight left${v.blighted ? ", island blighted" : ""}</div>
    <div><b class="small" style="font-size:18px">${esc(cards(v.ravage))}</b>Ravages next</div><div><b class="small" style="font-size:18px">${esc(cards(v.build))}</b>Builds next</div>`;
    $("#players").innerHTML = v.players.map((p, i) => {
      const els = p.elements.map((n, e) => n ? `${n} ${ELEMENTS[e]}` : "").filter(Boolean).join(", ");
      return `<div><b style="color:${SEAT[i]}">${esc(game.names[i])}</b> <span class="small">${p.energy} energy, tracks ${p.energyShown} and ${p.playsShown} open${p.lost ? `, ${p.lost} presence destroyed` : ""}${els ? `, elements: ${els}` : ""}</span></div>`;
    }).join("");
    const hit = new Set(s.lines.map((l) => l.land).filter((x) => x !== void 0));
    drawBoard(v, hit, s.lines.filter((l) => l.kind === "move" && l.from !== void 0));
    $$("#log section").forEach((x) => x.classList.toggle("now", +x.dataset.step === at));
    const now = $(`#log section[data-step="${at}"]`), log = $("#log");
    if (now) log.scrollTop = now.offsetTop - log.offsetTop - log.clientHeight / 3;
    landInfo(v);
  }
  function landInfo(v) {
    const l = v.lands[picked];
    if (!l) {
      $("#land").innerHTML = "";
      return;
    }
    const list2 = [["e", "explorers"], ["t", "towns"], ["c", "cities"], ["dahan", "dahan"], ["blight", "blight"], ["beasts", "beasts"], ["wilds", "wilds"], ["disease", "disease"], ["badlands", "badlands"], ["vitality", "vitality"], ["strife", "strife"], ["defend", "defend"]].filter(([k]) => l[k]).map(([k, n]) => `${l[k]} ${n}`);
    $("#land").innerHTML = `<h3>${landName(game, picked)}, ${TERRAIN2[l.terrain]}${l.coastal ? ", coastal" : ""}</h3><p>${list2.join(", ") || "Empty"}. Next to ${l.adj.filter((x) => game.map[x].num).map((x) => landName(game, x)).join(", ")}.</p>`;
  }
  var shapes = /* @__PURE__ */ new Map();
  function shape(name, x, y, k) {
    const key = `${name}${x},${y},${k}`;
    if (!shapes.has(key)) {
      const pts = base_default.boards[name].at;
      shapes.set(key, { d: paths(pts, k, x, y), c: cells(pts).map(centre).map(([a, b]) => [x + a * k, y + b * k]) });
    }
    return shapes.get(key);
  }
  function drawBoard(v, hit, moves) {
    const n = game.players;
    const k = 520, sea = 90, pad = 26;
    const narrow = $("#board").clientWidth < 640;
    const perRow = n === 1 ? 1 : narrow ? 1 : 2;
    const cw = W * k + sea + pad, ch = H * k + pad * 2;
    const rows = Math.ceil(n / perRow);
    const places = Array.from({ length: n }, (_, b) => [b % perRow * cw + sea, Math.floor(b / perRow) * ch + pad]);
    const near = new Set(picked >= 0 ? game.map[picked].adj : []);
    const centres = [];
    let lands = "", tokens = "";
    places.forEach(([x, y], b) => {
      const s = shape(game.map[b * 9].name, x, y, k);
      centres[b * 9] = [x - sea / 2, y + H * k / 2];
      for (let i = 1; i <= 8; i++) {
        const id2 = b * 9 + i, l = v.lands[id2];
        centres[id2] = s.c[i - 1];
        lands += `<path class="land${id2 === picked ? " on" : near.has(id2) ? " near" : hit.has(id2) ? " hit" : ""}" data-land="${id2}" d="${s.d[i - 1]}" fill="${FILL[l.terrain]}"/>`;
      }
      tokens += pieces2(v.lands[b * 9], x - sea / 2, y + H * k / 2, sea, true);
      for (let i = 1; i <= 8; i++) tokens += pieces2(v.lands[b * 9 + i], ...s.c[i - 1], 190, false);
    });
    const arrows = moves.slice(0, 30).map((m) => {
      const a = centres[m.from], c = centres[m.land];
      return a && c ? `<path d="M${a[0]} ${a[1]}Q${(a[0] + c[0]) / 2 + (c[1] - a[1]) * 0.18} ${(a[1] + c[1]) / 2 - (c[0] - a[0]) * 0.18} ${c[0]} ${c[1]}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 11" stroke-linecap="round" marker-end="url(#arr)" pointer-events="none"/>` : "";
    }).join("");
    $("#board").innerHTML = `<svg viewBox="0 0 ${perRow * cw} ${rows * ch}" role="img" aria-label="The island"><defs><marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0l10 5-10 5z" fill="#fff"/></marker></defs>${lands}${arrows}<g pointer-events="none">${tokens}</g></svg>`;
    $("#board").onclick = (e) => {
      const id2 = e.target.dataset?.land;
      picked = id2 === void 0 || +id2 === picked ? -1 : +id2;
      go(at);
    };
  }
  function pieces2(l, cx, cy, wide, ocean) {
    const items = [];
    const add2 = (id2, c) => {
      if (c > 0) items.push([id2, c]);
    };
    add2("c", l.c);
    add2("t", l.t);
    add2("e", l.e);
    add2("d", l.dahan);
    add2("b", l.blight);
    for (const t2 of ["beasts", "wilds", "disease", "badlands", "vitality", "strife", "quake", "defend"]) add2(t2, l[t2]);
    l.presence.forEach((c, p) => {
      if (c > 0) items.push([`presence${p}`, c]);
    });
    const size2 = items.length > 6 ? 31 : 36, step = size2 + 13;
    const per = ocean ? 1 : Math.max(2, Math.min(4, Math.floor(wide / step)));
    const rows = Math.ceil(items.length / per);
    let out = ocean ? "" : `<text x="${cx}" y="${cy - rows * (size2 + 4) / 2 - 5}" text-anchor="middle" font-size="21" fill="#08262d" opacity=".72">${l.name}${l.num}</text>`;
    items.forEach(([id2, c], i) => {
      const r = Math.floor(i / per), n = Math.min(per, items.length - r * per);
      const x = cx + (i % per - (n - 1) / 2) * step - size2 / 2 - 4, y = cy + (r - rows / 2) * (size2 + 4) + 4;
      const p = id2.match(/^presence(\d)$/);
      out += p ? `<circle cx="${x + size2 / 2}" cy="${y + size2 / 2}" r="${size2 / 2 - 3}" fill="${SEAT[p[1]]}" stroke="#08262d" stroke-width="3"/>` : `<use href="#p-${id2}" x="${x}" y="${y}" width="${size2}" height="${size2}"/>`;
      if (c > 1 || id2 === "defend") out += `<text x="${x + size2 - 1}" y="${y + size2 - 1}" font-size="23" fill="#fff" stroke="#08262d" stroke-width="5" paint-order="stroke">${c}</text>`;
    });
    return out;
  }

  // web/js/simulate.js
  var last = null;
  async function drawSimulate(el, autorun) {
    el.innerHTML = `<div class="row"><h2 style="flex:1 1 260px">Simulate</h2><label for="games" class="small">Games</label><select id="games" style="width:110px">${options([[50, 50], [200, 200], [500, 500], [1e3, 1e3], [3e3, 3e3]], state.games)}</select><button class="go" id="run">Run</button></div>
  <div id="res"></div><div id="runs"></div>`;
    $("#games").onchange = (e) => {
      state.games = +e.target.value;
      save();
    };
    $("#run").onclick = go2;
    if (last && last.title === describeTable()) show(last);
    else $("#res").innerHTML = `<p style="margin-top:16px">${esc(describeTable())}. Run it to see how often the AI wins, how games end and which cards pull their weight.</p>`;
    drawRuns();
    if (autorun) go2();
  }
  async function go2() {
    const btn = $("#run");
    if (btn.dataset.busy) {
      cancelAll();
      return;
    }
    btn.dataset.busy = 1;
    btn.textContent = "Stop";
    const title = describeTable(), games = state.games, cfg = config();
    let t2 = 0;
    const pack = (total) => ({ title, rows: total.rows.slice(), cards: [...total.cards.values()], games });
    try {
      const total = await simulate(cfg, games, 1, (x) => {
        if (Date.now() - t2 > 150 && $("#res")) {
          t2 = Date.now();
          show(pack(x), x.rows.length);
        }
      });
      last = pack(total);
      const w = total.rows.filter((r) => r.win).length;
      state.runs = [{ title, wins: w, games, turns: avg(total.rows, "turns"), table: structuredClone(state.table) }, ...state.runs.filter((r) => r.title !== title)].slice(0, 14);
      save();
      if ($("#res")) {
        show(last);
        drawRuns();
      }
    } catch (e) {
      if (e.message !== "stopped") toast(e.message);
    }
    if ($("#run")) {
      $("#run").textContent = "Run";
      delete $("#run").dataset.busy;
    }
  }
  var avg = (rows, k) => rows.reduce((s, r) => s + r[k], 0) / (rows.length || 1);
  function show(r, progress) {
    const n = r.rows.length, wins = r.rows.filter((x) => x.win), losses = r.rows.filter((x) => !x.win);
    const [p, lo, hi] = wilson(wins.length, n);
    const ends = {};
    for (const x of r.rows) {
      const k = `${x.win ? "Win: " : "Loss: "}${(x.win ? REASONS : LOSS_REASONS)[x.reason]}`;
      ends[k] ||= { n: 0, win: x.win };
      ends[k].n++;
    }
    const turns = {};
    for (const x of r.rows) {
      turns[x.turns] ||= [0, 0];
      turns[x.turns][x.win ? 0 : 1]++;
    }
    const tmax = Math.max(...Object.values(turns).map(([a, b]) => a + b));
    const cards = r.cards.filter((c) => !c.innate && c.held >= Math.max(3, n * 0.03)).map((c) => ({ ...c, rate: c.wins / c.held, per: c.used ? c.value / c.used : 0 }));
    const own = new Set(state.table.seats.flatMap((s) => find("spirits", s.spirit)?.cards || []));
    const seen = cards.filter((c) => c.used).sort((a, b) => b.per - a.per);
    const table = (list2) => `<div class="scroll"><table><thead><tr><th>Card</th><th class="n">Used per game</th><th class="n">Impact</th></tr></thead><tbody>${list2.map((c) => `<tr><td>${esc(c.name)}</td><td class="n">${(c.used / n).toFixed(1)}</td><td class="n">${Math.round(c.per / 10)}</td></tr>`).join("")}</tbody></table></div>`;
    $("#res").innerHTML = `<p style="margin:14px 0 0"><b>${esc(r.title)}</b></p>${progress ? `<progress max="${r.games}" value="${progress}" aria-label="Games played"></progress>` : ""}
  <div class="big"><div><b>${pct(p)}</b>won, likely ${pct(lo)} to ${pct(hi)}</div><div class="s"><b>${avg(r.rows, "turns").toFixed(1)}</b>turns</div><div class="s"><b>${avg(r.rows, "fear").toFixed(0)}</b>fear</div><div class="s"><b>${avg(r.rows, "blight").toFixed(1)}</b>blight added</div><div class="s"><b>${avg(r.rows, "dahan").toFixed(1)}</b>dahan lost</div></div>
  <div class="cols"><section><h3>How games end</h3>${Object.entries(ends).sort((a, b) => b[1].n - a[1].n).map(([k, v]) => bar(k, v.n / n, { color: v.win ? "var(--leaf)" : "var(--coral)" })).join("")}</section>
  <section><h3>When they end</h3>${Object.entries(turns).map(([t2, [a, b]]) => `<div class="b"><span>Turn ${t2}</span><i><u style="width:${a / tmax * 100}%"></u><u style="left:${a / tmax * 100}%;width:${b / tmax * 100}%;--c:var(--coral)"></u></i><em>${a + b}</em></div>`).join("")}<p class="small">Green is won, coral is lost.</p></section>
  <section><h3>Spirit's own cards</h3>${table(seen.filter((c) => own.has(c.id)))}</section>
  <section><h3>Best gained cards</h3>${table(seen.filter((c) => !own.has(c.id)).slice(0, 12))}</section>
  <section><h3>Watch one</h3><p>Open a game from this run in the replay.</p><div class="chips">${losses.slice(0, 6).map((x) => `<button data-seed="${x.seed}">Loss, turn ${x.turns}</button>`).join("")}${wins.slice(0, 6).map((x) => `<button data-seed="${x.seed}">Win, turn ${x.turns}</button>`).join("")}</div></section></div>
  <p class="small" style="margin-top:18px">Impact is the AI's own estimate of how much a use improved the island, where a town is worth about 8 and a blight about 22.</p>`;
    $$("[data-seed]").forEach((b) => {
      b.onclick = () => {
        watchSeed(+b.dataset.seed);
        location.hash = "#watch";
      };
    });
  }
  function drawRuns() {
    const el = $("#runs");
    if (!el || !state.runs.length) return;
    el.innerHTML = `<section style="margin-top:34px"><h3>Earlier runs</h3>${state.runs.map((r, i) => {
      const [p, lo, hi] = wilson(r.wins, r.games);
      return bar(r.title, p, { lo, hi, id: String(i), me: r.title === describeTable() });
    }).join("")}<p class="small">Pick a run to load its table. The white line is the likely range.</p><button class="quiet" id="clear">Clear list</button></section>`;
    $$("[data-pick]", el).forEach((b) => {
      b.onclick = () => {
        state.table = structuredClone(state.runs[+b.dataset.pick].table);
        save();
        dispatchEvent(new Event("table"));
      };
    });
    $("#clear").onclick = () => {
      state.runs = [];
      save();
      el.innerHTML = "";
    };
  }

  // web/js/draft.js
  var busy = false;
  var results = null;
  var picks = [];
  function drawDraft(el) {
    const seats = state.table.seats;
    el.innerHTML = `<h2>Draft</h2><div class="cols" style="margin-top:16px"><section><h3>Which spirit fits this table?</h3><p>Tries every spirit in one seat and keeps the rest of the table as it is.</p>
   <div class="row"><select id="seat" aria-label="Seat to fill" style="flex:1 1 200px">${options(seats.map((s, i) => [i, seats.length > 1 ? `Replace ${spiritOf(s).name}` : "My spirit"]), 0)}</select>
   <select id="dg" aria-label="Games each" style="flex:0 0 130px">${options([[20, "20 each"], [50, "50 each"], [150, "150 each"]], 50)}</select><button class="go" id="rank">Rank</button></div>
   <label for="asp" class="row" style="font-weight:500;margin-top:8px"><input type="checkbox" id="asp"> Include aspects</label></section>
   <section><h3>Which card should I take?</h3><p>Adds each card to ${esc(spiritOf(seats[0]).name)}'s starting hand and plays the same games with each.</p>
   <div class="row"><input id="cardq" list="cardlist" placeholder="Card name" aria-label="Card name" style="flex:1 1 200px"><datalist id="cardlist">${data().cards.filter((c) => ["minor", "major"].includes(c.deck)).map((c) => `<option value="${esc(c.name)}">`).join("")}</datalist><button id="addc">Add</button><button id="four">Deal four minors</button></div>
   <div id="hand" style="margin-top:10px"></div></section></div><div id="out" style="margin-top:26px"></div>`;
    $("#rank").onclick = () => busy ? cancelAll() : rank();
    $("#addc").onclick = () => {
      const c = data().cards.find((x) => x.name.toLowerCase() === $("#cardq").value.trim().toLowerCase());
      if (!c) {
        toast("No card with that name.");
        return;
      }
      if (!picks.includes(c.id)) picks.push(c.id);
      $("#cardq").value = "";
      hand();
    };
    $("#four").onclick = () => {
      const m = data().cards.filter((c) => c.deck === "minor");
      picks = [];
      while (picks.length < 4) {
        const c = m[Math.floor(Math.random() * m.length)].id;
        if (!picks.includes(c)) picks.push(c);
      }
      hand();
    };
    hand();
    if (results) show2();
  }
  function cardText(c) {
    const e = explain(c.fx);
    const where = ["spirit", "another", "self"].includes(c.target) ? { spirit: "any spirit", another: "another spirit", self: "yourself" }[c.target] : `range ${c.range >= 9 ? "any" : c.range}${c.src === "sacred" ? " from a sacred site" : ""}${c.target === "any" ? "" : `, ${c.target.replace(/\binv\b/, "a land with Invaders").replace("!", "no ")}`}`;
    return `${c.cost} energy, ${c.speed}, ${where}, ${(c.elements || []).join(" ")}. ${e.text || e.error}`;
  }
  function hand() {
    $("#hand").innerHTML = picks.map((id2) => {
      const c = find("cards", id2);
      return `<div class="level" style="margin-top:8px"><b>${esc(c.name)}</b> <button class="quiet" style="float:right" data-un="${esc(id2)}">Remove</button><p class="say">${esc(cardText(c))}</p></div>`;
    }).join("") + (picks.length ? '<button class="go" id="test" style="margin-top:12px">Compare these</button>' : "");
    $$("[data-un]").forEach((b) => {
      b.onclick = () => {
        picks = picks.filter((p) => p !== b.dataset.un);
        hand();
      };
    });
    if ($("#test")) $("#test").onclick = () => busy ? cancelAll() : compare();
  }
  async function run(list2, games, title, foot) {
    busy = true;
    results = { title, foot, list: list2.map((x) => ({ ...x, wins: 0, n: 0 })), games };
    const btn = $("#rank");
    btn.textContent = "Stop";
    show2();
    let t2 = 0;
    try {
      await Promise.all(results.list.map((x) => simulate(x.cfg, games, 1, (r) => {
        x.n = r.rows.length;
        x.wins = r.rows.filter((q) => q.win).length;
        if (Date.now() - t2 > 200) {
          t2 = Date.now();
          show2();
        }
      })));
    } catch (e) {
      if (e.message !== "stopped") toast(e.message);
    }
    busy = false;
    if ($("#rank")) {
      $("#rank").textContent = "Rank";
      show2();
    }
  }
  function rank() {
    const seat = +$("#seat").value, games = +$("#dg").value;
    const taken = new Set(state.table.seats.filter((_, i) => i !== seat).map((s) => s.spirit));
    const list2 = [];
    for (const s of data().spirits) {
      if (taken.has(s.id)) continue;
      const add2 = (aspect, name) => {
        const seats = state.table.seats.map((x, i) => i === seat ? { ...x, spirit: s.id, aspect } : x);
        list2.push({ name, seats, me: state.table.seats[seat].spirit === s.id && (state.table.seats[seat].aspect || "") === aspect, cfg: config({ ...state.table, seats }), solo: base_default.weights.solo?.[s.id] });
      };
      add2("", s.name);
      if ($("#asp").checked) for (const a of data().aspects.filter((a2) => a2.spirit === s.id)) add2(a.id, `${s.name}, ${a.name}`);
    }
    const rest = { ...state.table, seats: state.table.seats };
    run(list2, games, state.table.seats.length > 1 ? `Best partner for ${state.table.seats.filter((_, i) => i !== seat).map((s) => spiritOf(s).name).join(" + ")} ${describeTable(rest).replace(/^.* vs/, "vs")}` : `Best spirit ${describeTable(rest).replace(/^.* vs/, "vs")}`, "solo");
  }
  function compare() {
    const base = { name: "No extra card", cfg: config(), me: true };
    run([base, ...picks.map((id2) => ({ name: find("cards", id2).name, cfg: config(state.table, { extraCards: [[id2]] }) }))], 300, `Extra starting card for ${spiritOf(state.table.seats[0]).name}`, "card");
  }
  function show2() {
    const el = $("#out");
    if (!el || !results) return;
    const list2 = [...results.list].map((x, i) => ({ ...x, i, w: wilson(x.wins, x.n) })).sort((a, b) => b.w[0] - a.w[0]);
    const done2 = list2.reduce((s, x) => s + x.n, 0) / (list2.length * results.games);
    el.innerHTML = `<h3>${esc(results.title)}</h3>${done2 < 1 && busy ? `<progress max="1" value="${done2}" aria-label="Progress"></progress>` : ""}
   ${list2.map((x) => {
      const weak = results.foot === "solo" && x.solo !== void 0 && x.solo < 0.4;
      return bar(`${x.name}${weak ? " *" : ""}`, x.w[0], { lo: x.w[1], hi: x.w[2], me: x.me, id: x.seats ? String(x.i) : void 0, color: weak ? "var(--mist)" : void 0, text: x.n ? pct(x.w[0]) : "" });
    }).join("")}
   <p class="small" style="margin-top:10px">${results.foot === "solo" ? "* The AI wins under 40% of easy solo games with this spirit, so its score here says more about the AI than the spirit. Pick a name to put it in the seat." : "All rows play the same seeds. Differences inside the white lines are noise."}</p>`;
    $$("[data-pick]", el).forEach((b) => {
      b.onclick = () => {
        state.table.seats = structuredClone(results.list[+b.dataset.pick].seats);
        save();
        dispatchEvent(new Event("table"));
      };
    });
  }

  // web/js/workshop.js
  var LABEL = { adversaries: "Adversaries", scenarios: "Scenarios", spirits: "Spirits", aspects: "Aspects", cards: "Cards" };
  var NEW = {
    adversaries: () => ({ name: "New adversary", base: 1, escalate: "building-boom", loss: "", lossAt: 0, levels: [{ name: "First level", difficulty: 3, fear: [3, 3, 3], rules: {}, setup: [] }] }),
    scenarios: () => ({ name: "New scenario", about: "", rules: {}, setup: [], hooks: {} }),
    spirits: () => ({ name: "New spirit", complexity: "moderate", traits: {}, setup: ["2@jungle"], growth: [{ pick: 1, options: ["reclaim all; gain 1; energy 1", "place 1; place 1", "gain 1; place 2"] }], energy: ["1", "2", "2", "3", "4", "5"], plays: ["1", "2", "2", "3", "4", "5"], innates: [{ name: "First innate", speed: "slow", src: "sacred", range: 1, target: "any", levels: [{ need: "1 sun 2 plant", fx: "damage 1" }, { need: "2 sun 3 plant", fx: "damage 2; fear 1" }] }], cards: base_default.spirits[1].cards.slice(), notes: [], elements: [] }),
    aspects: () => ({ name: "New aspect", spirit: state.table.seats[0].spirit, traits: {}, setupAdd: [], notes: [] }),
    cards: () => ({ name: "New card", deck: "minor", cost: 1, speed: "fast", elements: ["sun", "plant"], src: "presence", range: 1, target: "any", fx: "defend 2; if dahan { damage 1 }" })
  };
  var HOOK_TEXT = { "invader-start": "At the start of the invader phase", "after-ravage": "After ravage", "after-build": "After build", "after-explore": "After explore", "on-escalation": "On an escalation card" };
  var kind = "adversaries";
  var id = "";
  var undo = [];
  var test = null;
  var filter = "";
  var mine = () => state.custom[kind].find((x) => x.id === id);
  var item = () => data()[kind].find((x) => x.id === id);
  function drawWorkshop(el) {
    if (!item()) id = (state.custom[kind][0] || data()[kind].find((x) => x.id !== "none")).id;
    el.innerHTML = `<div class="row"><h2 style="flex:1 1 220px">Workshop</h2><div class="chips" id="kinds">${KINDS.map((k) => `<button data-kind="${k}"${k === kind ? ' class="go"' : ""}>${LABEL[k]}</button>`).join("")}</div></div>
  <div class="shop" style="margin-top:18px"><div><button class="go" id="new" style="width:100%">New ${LABEL[kind].slice(0, -1).replace(/ie$/, "y").toLowerCase().replace("adversarie", "adversary")}</button>
  <input id="filter" placeholder="Search" aria-label="Search the list" value="${esc(filter)}" style="margin:8px 0"><div class="list" id="list"></div>
  <details><summary>Import or share</summary><p class="small">Paste designs here, or copy yours to send to a friend.</p><textarea id="json" aria-label="Designs as text"></textarea><div class="row" style="margin-top:8px"><button id="imp">Import</button><button id="exp">Copy all mine</button></div></details></div>
  <div id="edit"></div></div>`;
    $("#kinds").onclick = (e) => {
      if (e.target.dataset.kind) {
        kind = e.target.dataset.kind;
        id = "";
        undo = [];
        test = null;
        filter = "";
        drawWorkshop(el);
      }
    };
    $("#new").onclick = () => {
      add(NEW[kind]());
      drawWorkshop(el);
    };
    $("#filter").oninput = (e) => {
      filter = e.target.value;
      list(el);
    };
    $("#imp").onclick = () => importText($("#json").value, el);
    $("#exp").onclick = async () => {
      const t2 = JSON.stringify(state.custom, null, 1);
      $("#json").value = t2;
      try {
        await navigator.clipboard.writeText(t2);
        toast("Copied.");
      } catch {
        $("#json").select();
        toast("Select the text and copy it.");
      }
    };
    list(el);
    form(el);
  }
  function list(el) {
    const q = filter.toLowerCase(), own = state.custom[kind];
    const row = (x) => `<button data-id="${esc(x.id)}"${x.id === id ? ' aria-current="true"' : ""}>${esc(x.name)}${kind === "aspects" ? ` <small>${esc(find("spirits", x.spirit)?.name ?? "")}</small>` : ""}</button>`;
    const official = base_default[kind].filter((x) => x.id !== "none" && x.name.toLowerCase().includes(q));
    $("#list").innerHTML = `${own.length ? `<b class="small">Mine</b>${own.filter((x) => x.name.toLowerCase().includes(q)).map(row).join("")}` : ""}<b class="small">${kind === "scenarios" ? "Examples" : "Official"}</b>${official.slice(0, 120).map(row).join("")}${official.length > 120 ? `<small>${official.length - 120} more, search to find them</small>` : ""}`;
    $("#list").onclick = (e) => {
      const b = e.target.closest("[data-id]");
      if (b) {
        id = b.dataset.id;
        undo = [];
        test = null;
        drawWorkshop(el);
      }
    };
  }
  function add(x) {
    const names = new Set(data()[kind].map((y) => y.id));
    let k = `my-${slug(x.name)}`, n = 2;
    while (names.has(k)) k = `my-${slug(x.name)}-${n++}`;
    state.custom[kind].unshift({ ...x, id: k });
    id = k;
    undo = [];
    save();
  }
  function importText(text, el) {
    let j;
    try {
      j = JSON.parse(text);
    } catch {
      toast("That is not a design export. Paste the whole text.");
      return;
    }
    let n = 0;
    for (const k of KINDS) for (const x of Array.isArray(j?.[k]) ? j[k] : []) {
      if (typeof x?.id !== "string" || typeof x?.name !== "string") continue;
      state.custom[k] = [x, ...state.custom[k].filter((y) => y.id !== x.id)].filter((y) => !base_default[k].some((b) => b.id === y.id));
      n++;
    }
    save();
    toast(`Imported ${n} design${n === 1 ? "" : "s"}.`);
    drawWorkshop(el);
  }
  var get = (o, path) => path.split(".").reduce((x, k) => x?.[k], o);
  function set(o, path, v) {
    const keys = path.split(".");
    const last2 = keys.pop();
    const at2 = keys.reduce((x, k) => x[k] ??= {}, o);
    if (v === void 0) delete at2[last2];
    else at2[last2] = v;
  }
  var READ = {
    text: (v) => v,
    num: (v) => v === "" ? 0 : +v,
    list: (v) => v.split(",").map((x) => x.trim()).filter(Boolean),
    nums: (v) => (v.match(/\d+/g) || []).map(Number).slice(0, 3),
    track: (v) => {
      const out = [];
      let d = 0, cur = "";
      for (const c of v) {
        if (c === "[") d++;
        if (c === "]") d--;
        if (c === "," && !d) {
          out.push(cur.trim());
          cur = "";
        } else cur += c;
      }
      out.push(cur.trim());
      return out.filter(Boolean);
    },
    growth: (v) => v.split(/\n\s*\n/).map((g) => {
      const lines = g.split("\n").map((x) => x.trim()).filter(Boolean);
      const m = lines[0]?.match(/^pick (\d)$/i);
      if (m) lines.shift();
      return { pick: m ? +m[1] : 1, options: lines };
    }).filter((g) => g.options.length),
    cards: (v) => v.split("\n").map((x) => x.trim()).filter(Boolean).map((n) => data().cards.find((c) => c.name.toLowerCase() === n.toLowerCase())?.id ?? n),
    names: (v) => v.split("\n").map((x) => x.trim()).filter(Boolean),
    opt: (v) => v || void 0,
    optlist: (v) => v.trim() ? READ.list(v) : void 0,
    opttrack: (v) => v.trim() ? READ.track(v) : void 0,
    optgrowth: (v) => v.trim() ? READ.growth(v) : void 0
  };
  var cardName = (c) => data().cards.find((x) => x.id === c)?.name ?? c;
  var SHOW = {
    list: (v) => (v || []).join(", "),
    nums: (v) => (v || []).join(" "),
    track: (v) => (v || []).join(", "),
    growth: (v) => (v || []).map((g) => `${g.pick > 1 ? `pick ${g.pick}
` : ""}${g.options.join("\n")}`).join("\n\n"),
    cards: (v) => (v || []).map(cardName).join("\n"),
    names: (v) => (v || []).join("\n")
  };
  SHOW.optlist = SHOW.list;
  SHOW.opttrack = SHOW.track;
  SHOW.optgrowth = SHOW.growth;
  var count = 0;
  function field(label, path, type = "text", { hint = "", wide = false, area = false, choices, rows = 3 } = {}) {
    const v = get(item(), path), n = `f${count++}`;
    const text = (SHOW[type] || ((x) => x ?? ""))(v);
    const attr = `id="${n}" data-path="${path}" data-type="${type}"`;
    return `<div${wide ? ' class="wide"' : ""}><label for="${n}">${label}${hint ? `<span>${hint}</span>` : ""}</label>${choices ? `<select ${attr}>${choices}</select>` : area ? `<textarea ${attr} rows="${rows}">${esc(text)}</textarea>` : `<input ${attr}${type === "num" ? ' type="number"' : ""} value="${esc(text)}">`}</div>`;
  }
  function fx(label, path, hint = "", type = "opt") {
    return `${field(label, path, type, { area: true, rows: 2, wide: true, hint }).replace(/<\/div>$/, "")}<p class="say" data-say="${path}"></p></div>`;
  }
  function ruleBox(path, table, title) {
    const now = get(item(), path) || {};
    const terrain = (k) => table[k]?.[2] === "terrain";
    return `<div class="wide rules"><b>${title}</b>${Object.entries(now).map(([k, v]) => `<div><label for="r-${path}-${k}" style="font-weight:500">${esc(table[k]?.[table === RULES ? 2 : 1] ?? k)}</label><input id="r-${path}-${k}" data-path="${path}.${k}" data-type="${terrain(k) ? "text" : "num"}" value="${esc(v)}"${terrain(k) ? "" : ' type="number"'}><button data-del="${path}.${k}" aria-label="Remove">×</button></div>`).join("")}
  <select data-addrule="${path}" aria-label="Add to ${title}">${options([["", "Add a rule…"], ...Object.entries(table).filter(([k]) => !(k in now)).map(([k, r]) => [k, r[table === RULES ? 2 : 1]])], "")}</select></div>`;
  }
  var hooks = (path) => `<details class="wide"${Object.keys(get(item(), path) || {}).length ? " open" : ""}><summary>Custom effects by phase</summary><div class="form">${Object.keys(HOOKS).map((h) => fx(HOOK_TEXT[h], `${path}.${h}`)).join("")}</div></details>`;
  var SETUP = "Per board, like t@#3, c@#2, beasts@jungle";
  var DECK = "Stages in order: 111-2222-33333. C is the coastal card, S the salt card";
  var FORMS = {
    adversaries: (x) => `<div class="form">${field("Name", "name")}${field("Base difficulty", "base", "num")}
    ${field("Escalation", "escalate", "text", { choices: options(Object.keys(ESCALATIONS).filter((k) => k !== "none").map((k) => [k, k ? k.replace(/-/g, " ") : "none"]), x.escalate || ""), hint: ESCALATION_TEXT[x.escalate || ""] })}
    ${field("Extra loss condition", "loss", "text", { choices: options(Object.keys(LOSSES).filter((k) => k !== "none").map((k) => [k, k ? k.replace(/-/g, " ") : "none"]), x.loss || ""), hint: LOSS_TEXT[x.loss || ""] })}${x.loss ? field("Loss number", "lossAt", "num") : ""}</div>
    ${x.levels.map((l, i) => `<div class="level"><div class="row"><h3 style="flex:1;margin:0">Level ${i + 1}</h3>${x.levels.length > 1 ? `<button class="quiet" data-cut="levels.${i}">Remove</button>` : ""}</div><div class="form">${field("Name", `levels.${i}.name`)}${field("Difficulty", `levels.${i}.difficulty`, "num")}${field("Fear cards", `levels.${i}.fear`, "nums", { hint: "Per terror level, like 3 4 3" })}${field("Invader deck", `levels.${i}.deck`, "opt", { hint: "Blank keeps the last one" })}${field("Setup pieces", `levels.${i}.setup`, "list", { hint: SETUP, wide: true })}${ruleBox(`levels.${i}.rules`, RULES, "Rules")}${hooks(`levels.${i}.hooks`)}</div></div>`).join("")}
    <button data-push="levels" style="margin-top:12px">Add level</button>`,
    scenarios: () => `<div class="form">${field("Name", "name")}${field("What it is", "about", "text", { wide: true })}${field("Invader deck", "deck", "opt", { hint: `${DECK}. Blank uses the adversary's`, wide: true })}${field("Setup pieces", "setup", "list", { hint: SETUP, wide: true })}${ruleBox("rules", RULES, "Rules")}${hooks("hooks")}</div>`,
    spirits: (x) => `<div class="form">${field("Name", "name")}${field("Extra starting energy", "startEnergy", "num")}${field("Setup", "setup", "list", { hint: "Like 2@sands, 1@jungle, beasts@jungle", wide: true })}
    ${growth(x, "growth", "growth")}${field("Energy track", "energy", "track", { hint: "Like 1,2,2,fire,3+any", wide: true })}${field("Card play track", "plays", "track", { hint: "Like 1,2,2,3,reclaim,4", wide: true })}
    ${field("Starting cards", "cards", "cards", { area: true, rows: 5, hint: "One name per line. Your own cards work too", wide: true })}${ruleBox("traits", TRAITS, "Special rules")}</div>${innates(x)}`,
    aspects: (x) => `<div class="form">${field("Name", "name")}${field("Spirit", "spirit", "text", { choices: spiritOptions(x.spirit) })}${field("Extra setup", "setupAdd", "list", { hint: "Like 1@jungle, wilds@sands" })}${field("Extra starting energy", "startEnergy", "num")}
    ${ruleBox("traits", TRAITS, "Special rules (0 removes one)")}${growth(x, "growth", "optgrowth", "Blank keeps the printed growth")}${field("Energy track", "energy", "opttrack", { hint: "Blank keeps the printed track" })}${field("Card play track", "plays", "opttrack", { hint: "Blank keeps the printed track" })}
    ${field("Innates to remove", "dropInnates", "names", { area: true, rows: 2, hint: `One per line: ${esc((find("spirits", x.spirit)?.innates || []).map((i) => i.name).join("; "))}` })}${field("Cards to add", "cards", "cards", { area: true, rows: 2, hint: "One name per line" })}${field("Cards to remove", "dropCards", "cards", { area: true, rows: 2, hint: "One name per line" })}</div>${innates(x)}`,
    cards: (x) => `<div class="form">${field("Name", "name")}${field("Deck", "deck", "text", { choices: options([["minor", "Minor powers"], ["major", "Major powers"], ["unique", "Only where I add it"], ...["minor", "major", "unique"].includes(x.deck) ? [] : [[x.deck, find("spirits", x.deck)?.name ?? x.deck]]], x.deck) })}${field("Cost", "cost", "num")}${field("Speed", "speed", "text", { choices: options([["fast", "Fast"], ["slow", "Slow"]], x.speed) })}
    ${field("Elements", "elements", "list", { hint: ELEMENTS.join(", ") })}${target("", x)}${fx("Effect", "fx", "See the guide for the full language", "text")}</div>`
  };
  var isGift = (t2) => ["spirit", "another", "self"].includes(t2);
  function target(p, x) {
    return `${field("Target", `${p}target`, "text", { hint: "any, jungle/sands, dahan, !blight, spirit, another, self" })}${isGift(x.target) ? "" : `${field("Range", `${p}range`, "num")}${field("Range from", `${p}src`, "text", { choices: options([["presence", "Presence"], ["sacred", "Sacred site"], ["incarna", "Incarna"]], x.src || "presence") })}`}`;
  }
  var growth = (x, path, type, hint) => `${field("Growth", path, type, { area: true, rows: 6, wide: true, hint: hint || 'One option per line. Leave a blank line between groups; start a group with "pick 2" to choose two' }).replace(/<\/div>$/, "")}<div data-growth="${path}"></div></div>`;
  var innates = (x) => `${(x.innates || []).map((n, i) => `<div class="level"><div class="row"><h3 style="flex:1;margin:0">Innate ${i + 1}</h3><button class="quiet" data-cut="innates.${i}">Remove</button></div><div class="form">${field("Name", `innates.${i}.name`)}${field("Speed", `innates.${i}.speed`, "text", { choices: options([["fast", "Fast"], ["slow", "Slow"]], n.speed) })}${target(`innates.${i}.`, n)}
  ${n.levels.map((l, j) => `<div class="wide pair">${field(`Threshold ${j + 1}`, `innates.${i}.levels.${j}.need`, "text", { hint: "Like 2 sun 3 plant" })}${fx("Effect", `innates.${i}.levels.${j}.fx`, l.instead ? "Replaces the level above" : "", "text").replace(' class="wide"', "")}</div>`).join("")}<div class="row wide"><button data-push="innates.${i}.levels">Add threshold</button>${n.levels.length > 1 ? `<button class="quiet" data-cut="innates.${i}.levels.${n.levels.length - 1}">Remove last</button>` : ""}</div></div></div>`).join("")}<button data-push="innates" style="margin-top:12px">Add innate</button>`;
  function check(x) {
    const t2 = state.table, one = { spirits: [spiritOf(t2.seats[0])], boards: ["A"], adversary: find("adversaries", "none"), level: 0 };
    try {
      if (kind === "adversaries") compileGame({ ...one, adversary: x, level: x.levels.length }, data());
      if (kind === "scenarios") compileGame({ ...one, rules: x.rules, setup: x.setup, hooks: x.hooks, deck: x.deck }, data());
      if (kind === "spirits") compileGame({ ...one, spirits: [x] }, data());
      if (kind === "aspects") compileGame({ ...one, spirits: [applyAspect(find("spirits", x.spirit), x)] }, data());
      if (kind === "cards") compileGame({ ...one, extraCards: [[x.id]] }, data());
      return "";
    } catch (e) {
      return e.message;
    }
  }
  function form(el) {
    const x = item(), own = !!mine();
    count = 0;
    $("#edit").innerHTML = `<div class="row" style="margin-bottom:12px">${own ? '<button class="go" id="use">Use at the table</button><button id="try">Test it</button><button id="undo">Undo</button><button id="dup">Duplicate</button><button class="quiet" id="del">Delete</button>' : '<button class="go" id="copy">Make my version</button><span class="small">Official entries stay as they are. Your version starts as a copy.</span>'}</div>
  <p class="say" id="ok"></p><div id="testout"></div><fieldset ${own ? "" : "disabled"} style="border:0;margin:0;padding:0">${FORMS[kind](x)}</fieldset>`;
    says();
    const box = $("#edit");
    const remember = () => {
      undo.push(JSON.stringify(mine()));
      if (undo.length > 60) undo.shift();
    };
    const redraw = () => {
      save();
      const y = scrollY;
      form(el);
      scrollTo(0, y);
    };
    let stamp = 0;
    box.oninput = (e) => {
      const p = e.target.dataset.path;
      if (!p || !mine()) return;
      if (Date.now() - stamp > 1200) remember();
      stamp = Date.now();
      set(mine(), p, READ[e.target.dataset.type](e.target.value));
      save();
      says();
      if (p === "name") list(el);
    };
    box.onchange = (e) => {
      const a = e.target.dataset.addrule;
      if (a && e.target.value) {
        remember();
        const k = e.target.value;
        const t2 = a === "traits" ? TRAITS[k] : RULES[k];
        set(mine(), `${a}.${k}`, a === "traits" ? t2[2] === "terrain" ? "wetland" : 1 : t2[1] || 1);
        redraw();
      } else if (e.target.matches("select[data-path]")) redraw();
    };
    box.onclick = (e) => {
      const d = e.target.dataset, m = mine();
      if (e.target.id === "copy") {
        add({ ...structuredClone(x), name: `${x.name} (mine)`, from: x.id, ...kind === "cards" && !["minor", "major"].includes(x.deck) ? { deck: "unique" } : {} });
        drawWorkshop(el);
        return;
      }
      if (!m) return;
      if (d.del) {
        remember();
        set(m, d.del, void 0);
        redraw();
      }
      if (d.cut) {
        remember();
        const k = d.cut.split(".");
        get(m, k.slice(0, -1).join(".")).splice(+k.at(-1), 1);
        redraw();
      }
      if (d.push) {
        remember();
        if (!get(m, d.push)) set(m, d.push, []);
        const arr = get(m, d.push);
        arr.push(d.push === "levels" ? { name: `Level ${arr.length + 1}`, difficulty: (arr.at(-1)?.difficulty ?? 1) + 2, fear: [...arr.at(-1)?.fear || [3, 3, 3]], rules: {}, setup: [] } : d.push === "innates" ? structuredClone(NEW.spirits().innates[0]) : { need: arr.at(-1)?.need ?? "1 sun", fx: "damage 1" });
        redraw();
      }
      if (e.target.id === "undo") {
        const u = undo.pop();
        if (u) {
          Object.keys(m).forEach((k) => delete m[k]);
          Object.assign(m, JSON.parse(u));
          save();
          drawWorkshop(el);
        } else toast("Nothing to undo.");
      }
      if (e.target.id === "dup") {
        add({ ...structuredClone(m), name: `${m.name} 2` });
        drawWorkshop(el);
      }
      if (e.target.id === "del") {
        const gone = m;
        state.custom[kind] = state.custom[kind].filter((y) => y !== m);
        clean(gone.id);
        save();
        id = "";
        toast(`Deleted ${gone.name}.`);
        drawWorkshop(el);
      }
      if (e.target.id === "use") use(m);
      if (e.target.id === "try") tryIt(m);
    };
    if (test && test.id === id) showTest();
  }
  function clean(gone) {
    const t2 = state.table;
    if (t2.adversary === gone) t2.adversary = "none";
    if (t2.scenario === gone) t2.scenario = "";
    for (const s of t2.seats) {
      if (s.aspect === gone) s.aspect = "";
      if (s.spirit === gone) {
        s.spirit = "river-surges-in-sunlight";
        s.aspect = "";
      }
    }
    for (const s of state.custom.spirits) s.cards = s.cards.filter((c) => c !== gone);
    for (const a of state.custom.aspects) if (a.cards) a.cards = a.cards.filter((c) => c !== gone);
    state.custom.aspects = state.custom.aspects.filter((a) => a.spirit !== gone);
    dispatchEvent(new Event("retable"));
  }
  function says() {
    const x = item(), bad = check(x);
    const ok = $("#ok");
    ok.textContent = bad ? `Cannot run yet: ${bad}` : "";
    ok.classList.toggle("err", !!bad);
    $$("[data-say]").forEach((p) => {
      const v = get(x, p.dataset.say);
      const e = v ? explain(v) : { text: "" };
      p.textContent = e.error ? `Not understood: ${e.error}` : e.text;
      p.classList.toggle("err", !!e.error);
    });
    $$("[data-growth]").forEach((p) => {
      const g = get(x, p.dataset.growth) || [];
      p.innerHTML = g.map((q, i) => q.options.map((o, j) => {
        const e = explain(o);
        return `<p class="say${e.error ? " err" : ""}">${g.length > 1 ? `Group ${i + 1}, option` : "Option"} ${j + 1}: ${esc(e.error ? `not understood: ${e.error}` : e.text)}</p>`;
      }).join("")).join("");
    });
  }
  function use(m) {
    const t2 = state.table;
    if (kind === "adversaries") {
      t2.adversary = m.id;
      t2.level = m.levels.length;
    }
    if (kind === "scenarios") t2.scenario = m.id;
    if (kind === "spirits") {
      t2.seats[0].spirit = m.id;
      t2.seats[0].aspect = "";
    }
    if (kind === "aspects") {
      t2.seats[0].spirit = m.spirit;
      t2.seats[0].aspect = m.id;
    }
    if (kind === "cards") {
      toast(m.deck === "unique" ? "Add it to a spirit or an aspect to use it." : `It is in the ${m.deck} deck now.`);
      return;
    }
    save();
    dispatchEvent(new Event("retable"));
    toast(`${m.name} is at the table.`);
  }
  async function tryIt(m) {
    const bad = check(m);
    if (bad) {
      toast(bad);
      return;
    }
    const t2 = state.table, seat = t2.seats[0], rest = t2.seats.slice(1);
    let a, b, name = "Without it";
    if (m.from) name = data()[kind].find((x) => x.id === m.from)?.name ?? name;
    const old = m.from && data()[kind].some((x) => x.id === m.from) ? m.from : null;
    const lv = Math.min(m.levels?.length ?? 0, Math.max(1, t2.level));
    if (kind === "adversaries") {
      b = config({ ...t2, adversary: m.id, level: lv });
      a = config({ ...t2, adversary: old || "none", level: old ? Math.min(lv, find("adversaries", old).levels.length) : 0 });
      name = `${name}${old ? `, level ${lv}` : ""}`;
    }
    if (kind === "scenarios") {
      b = config({ ...t2, scenario: m.id });
      a = config({ ...t2, scenario: old || "" });
    }
    if (kind === "spirits") {
      b = config({ ...t2, seats: [{ ...seat, spirit: m.id, aspect: "" }, ...rest] });
      a = config({ ...t2, seats: [{ ...seat, spirit: old || (seat.spirit === m.id ? "river-surges-in-sunlight" : seat.spirit), aspect: "" }, ...rest] });
      if (!old) name = a.spirits[0].name;
    }
    if (kind === "aspects") {
      b = config({ ...t2, seats: [{ ...seat, spirit: m.spirit, aspect: m.id }, ...rest] });
      a = config({ ...t2, seats: [{ ...seat, spirit: m.spirit, aspect: old || "" }, ...rest] });
      if (!old) name = find("spirits", m.spirit).name;
    }
    if (kind === "cards") {
      b = config(t2, { extraCards: [[m.id]] });
      a = config(t2, { extraCards: old ? [[old]] : [] });
      if (!old) name = "No extra card";
    }
    const vs = kind === "adversaries" ? a.spirits.map((s) => s.name).join(" + ") : `${a.spirits.map((s) => s.name).join(" + ")} vs ${b.adversary.name} ${b.level}`;
    test = { id: m.id, name: kind === "adversaries" ? `${m.name}, level ${lv}` : m.name, base: name, vs, rows: [[], []] };
    const mineTest = test;
    $("#try").disabled = true;
    showTest();
    try {
      await Promise.all([a, b].map((cfg, i) => simulate(cfg, 300, 1, (r) => {
        mineTest.rows[i] = r.rows.slice();
        if (test === mineTest) showTest();
      })));
    } catch (e) {
      toast(e.message);
    }
    if ($("#try")) $("#try").disabled = false;
  }
  function showTest() {
    const el = $("#testout");
    if (!el || test.id !== id) return;
    const line = (n, rows, me) => {
      const [p, lo, hi] = wilson(rows.filter((r) => r.win).length, rows.length);
      return bar(n, p, { lo, hi, me, text: rows.length ? pct(p) : "" });
    };
    const avg2 = (rows, k) => (rows.reduce((s, r) => s + r[k], 0) / (rows.length || 1)).toFixed(1);
    const [a, b] = test.rows;
    el.innerHTML = `<div class="level" style="margin:0 0 16px"><h3>Win rate, 300 games each</h3>${line(test.base, a)}${line(test.name, b, true)}<p class="say">${esc(test.vs)}. Game length ${avg2(a, "turns")} to ${avg2(b, "turns")} turns, fear ${avg2(a, "fear")} to ${avg2(b, "fear")}, blight ${avg2(a, "blight")} to ${avg2(b, "blight")}.</p></div>`;
  }

  // web/js/guide.js
  function drawGuide(el) {
    const notes = [...base_default.cards.filter((c) => c.note).map((c) => [c.name, c.note]), ...base_default.spirits.flatMap((s) => (s.notes || []).map((n) => [s.name, n])), ...base_default.aspects.flatMap((a) => (a.notes || []).map((n) => [`${a.name} aspect`, n]))];
    const solo = base_default.weights.solo || {};
    el.innerHTML = `<h2>Guide</h2><div class="cols" style="margin-top:16px"><section><h3>How far to trust it</h3>
  <p>Use it to compare, not to predict your own win rate. The AI plans one turn at a time, so it falls behind a strong human from about adversary level 3, and more with spirits that need long set-ups. It handles France worst: too many towns end most of its games from level 2.</p>
  <p>Read differences between two runs of the same table size. With 200 games, gaps under about 10 points are noise.</p>
  <h3>Left out</h3><p>Event cards, so beasts, disease and strife get no event actions. Choices made between spirits, trading and table talk. Second and later repeats of some very unusual powers.</p>
  <h3>Setup by place</h3><p>Boards sit in one standard layout per player count. The drawing keeps each board's true neighbours but not its printed outline. Spirits' starting positions are from memory, so check yours in the workshop.</p></section>
  <section><h3>How well the AI plays each spirit</h3><p class="small">Solo, no adversary. A good player wins nearly all of these.</p>${Object.entries(solo).sort((a, b) => b[1] - a[1]).map(([id2, v]) => bar(data().spirits.find((s) => s.id === id2)?.name ?? id2, v, { color: v < 0.4 ? "var(--mist)" : void 0 })).join("")}</section></div>
  <details style="margin-top:22px"><summary>Effect language, for the workshop</summary>
  <p>Write what happens in the target land, separated by <code>;</code>. The workshop shows each effect in plain English as you type.</p>
  <div class="scroll"><table><tbody>${[
      ["fear 2; defend 3", "Simple amounts"],
      ["damage 1 per dahan max 4", "Scaling, with a cap"],
      ["damage 2 to t/c", "Only towns and cities"],
      ["each 1", "Damage to every invader"],
      ["destroy 1 t; remove 1 e/t; downgrade 1 t/c; replace 1 c with 2 t", "e, t, c are explorer, town, city; inv is any of them"],
      ["push 2 e/t; push! 1 dahan; gather 1 beasts", "With ! it must happen"],
      ["add 1 wilds; remove 1 blight", "Tokens: beasts disease wilds badlands vitality strife quake"],
      ["skip ravage; skip build; isolate", "Stop invader actions"],
      ["if dahan>=2 { damage 2 } else { defend 2 }", "Conditions: pieces, terrain, terror>=2, near beasts, sacred, presence>=2, ravaging, building, 3 sun 2 fire"],
      ["choose { damage 2 | push 3 e/t }", "The AI picks"],
      ["random { fear 2 | add 1 blight }", "One at random; the AI plans on the first"],
      ["adjacent 1 { fear 1 }", "Elsewhere: adjacent, each-adjacent, own, each-own, any, every, boards, players, origin"],
      ["energy 1; gain minor 1; reclaim 1; plays 1; place 2 with !blight", "Things a spirit gets; add me after energy to pay the user"],
      ["fast 1; me { fast 1 }", "A gift that its user shares"],
      ["pay 2 { again 1 }", "Pay energy to do more; again repeats the power"]
    ].map(([a, b]) => `<tr><td><code>${esc(a)}</code></td><td>${esc(b)}</td></tr>`).join("")}</tbody></table></div>
  <h3 style="margin-top:18px">Tracks and setup</h3><p>Energy and plays are comma lists, such as <code>1,2,2,fire,3+any,reclaim,+1</code>. Setup pieces are <code>2@sands</code> for presence in the highest sands, or <code>t@#3</code> for a town in land 3. Places: jungle, mountain, sands, wetland, #1 to #8, dahan1, dahan2, coast, inland, blight, beasts, empty, no-town, no-building, ocean.</p>
  <h3>Escalations and loss conditions</h3><div class="scroll"><table><tbody>${[...Object.entries(ESCALATION_TEXT), ...Object.entries(LOSS_TEXT)].filter(([k]) => k).map(([k, v]) => `<tr><td><code>${k}</code></td><td>${esc(v)}</td></tr>`).join("")}</tbody></table></div></details>
  <details><summary>Rules an adversary or scenario can change (${Object.keys(RULES).length})</summary><div class="scroll"><table><tbody>${Object.entries(RULES).map(([k, [, d, t2]]) => `<tr><td>${esc(t2)}</td><td><code>${k}</code></td><td class="n">${d}</td></tr>`).join("")}</tbody></table></div></details>
  <details><summary>Spirit special rules (${Object.keys(TRAITS).length})</summary><div class="scroll"><table><tbody>${Object.entries(TRAITS).map(([k, [, t2]]) => `<tr><td><code>${k}</code></td><td>${esc(t2)}</td></tr>`).join("")}</tbody></table></div></details>
  <details><summary>Cards and spirits that are simplified (${notes.length})</summary><div class="scroll"><table><tbody>${notes.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join("")}</tbody></table></div></details>
  <p class="small" style="margin-top:22px">A fan-made tool for private play-testing. Spirit Island is by R. Eric Reuss, published by Greater Than Games. Card and board facts come from community projects; wording here is generated, not copied.</p>`;
    void pct;
  }

  // web/js/app.js
  var VIEWS = { watch: drawWatch, simulate: drawSimulate, draft: drawDraft, workshop: drawWorkshop, guide: drawGuide };
  function route() {
    const name = location.hash.slice(1);
    const view = name in VIEWS ? name : "watch";
    $$("#tabs a").forEach((a) => a.hash === `#${view}` ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    $("#tabs [aria-current]").scrollIntoView({ block: "nearest", inline: "nearest" });
    $("#table").style.display = view === "guide" ? "none" : "";
    stopWatch();
    Promise.resolve().then(() => VIEWS[view]($("#view"))).catch((e) => {
      $("#view").innerHTML = "<p></p>";
      $("#view p").textContent = `This setup cannot run: ${e.message}`;
      toast(e.message);
    });
  }
  state.table.seats = state.table.seats.filter((s) => find("spirits", s.spirit)).slice(0, 4);
  if (!state.table.seats.length) state.table.seats = [{ spirit: "river-surges-in-sunlight", aspect: "", board: "A" }];
  if (state.table.scenario && !find("scenarios", state.table.scenario)) state.table.scenario = "";
  drawTable();
  bindTable();
  onTable(route);
  addEventListener("table", () => {
    drawTable();
    route();
  });
  addEventListener("retable", drawTable);
  addEventListener("hashchange", route);
  route();
})();
