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
    { id: "overenthusiastic-arson", name: "Overenthusiastic Arson", set: "Jagged Earth", deck: "grinning-trickster-stirs-up-trouble", cost: 1, speed: "fast", elements: ["fire", "air"], target: "any", fx: "destroy 1 t; damage 1; worth -30", src: "presence", range: 1, note: "the discard gamble is averaged" },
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
    { id: "wrack-with-pain-and-grief", name: "Wrack with Pain and Grief", set: "Nature Incarnate", deck: "wounded-waters-bleeding", cost: 1, speed: "slow", elements: ["water", "plant", "animal"], target: "inv", fx: "fear 2; push 1 e; push 1 t", src: "presence", range: 1 }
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
    { id: "shifting-memory-of-ages", name: "Shifting Memory of Ages", complexity: "moderate", set: "Jagged Earth", elements: ["moon", "air", "earth"], traits: {}, setup: ["2@sands", "resource 1"], growth: [{ pick: 1, options: ["reclaim all; place 0", "gain 1; place 2", "place 1; energy 2", "energy 9"] }], energy: ["0", "1", "2", "3+marker", "4", "reclaim", "5", "6+marker"], plays: ["1", "2", "2", "[if resource>=2 { resource -2; plays 1 }]", "3"], innates: [{ name: "Learn the Invaders' Tactics", speed: "fast", levels: [{ need: "2 earth", fx: "defend 2" }, { need: "1 air 2 earth", fx: "defend 3", instead: true }, { need: "2 moon 3 air 4 earth", fx: "defend 10", instead: true }], target: "inv", src: "presence", range: 1 }, { name: "Observe the Ever-Changing World", speed: "fast", levels: [{ need: "1 moon", fx: "resource 1" }, { need: "2 moon 1 air", fx: "resource 2", instead: true }], target: "self" }], cards: ["boon-of-ancient-memories", "elemental-teachings", "share-secrets-of-survival", "study-the-invaders-fears"], notes: ["Element markers are counted and spent automatically as elements of choice."] },
    { id: "stones-unyielding-defiance", name: "Stone's Unyielding Defiance", complexity: "moderate", set: "Jagged Earth", elements: ["sun", "earth"], traits: { bedrock: 1 }, setup: ["2@mountain", "1@mountain-low"], growth: [{ pick: 1, options: ["reclaim all; element earth 2; place 3 in mountain", "place 2; energy 3", "gain 1; place 1"] }], energy: ["2", "3", "+0/+1+minor", "4", "+0/+1+minor", "6", "+0/+1+minor"], plays: ["1", "earth", "earth", "earth+reclaim", "earth+any", "2+earth"], innates: [{ name: "Hold the Island Fast with a Bulwark of Will", speed: "fast", levels: [{ need: "4 earth", fx: "worth 40" }], target: "self" }, { name: "Let Them Break Themselves Against the Stone", speed: "fast", levels: [{ need: "3 earth", fx: "retaliate 2" }, { need: "5 earth", fx: "retaliate 2" }, { need: "7 earth 2 sun", fx: "again 1" }], target: "any", src: "presence", range: 0 }], cards: ["scarred-and-stony-land", "plows-shatter-on-rocky-ground", "jagged-shards-push-from-the-earth", "stubborn-solidity"], notes: [] },
    { id: "fractured-days-split-the-sky", name: "Fractured Days Split the Sky", complexity: "very high", set: "Jagged Earth", elements: ["sun", "moon", "air"], traits: {}, setup: ["1@dahan-low", "2@highest", "resource 2"], growth: [{ pick: 1, options: ["element air 1; reclaim all; resource 2", "element moon 1; gain 1; place 2; resource 1", "element moon 1; gain 1; place 2; plays 2", "element sun 1; drift 1; gain 1; resource 1", "element sun 1; drift 1; gain 1; energy 2"] }], energy: ["1", "1", "2", "2", "2", "3"], plays: ["1", "1", "1", "2", "2", "3"], innates: [{ name: "Slip the Flow of Time", speed: "fast", levels: [{ need: "3 moon 1 air", fx: "fast 1" }, { need: "2 sun 2 moon", fx: "reclaim 1" }, { need: "3 sun 2 air", fx: "plays 1" }], target: "spirit" }, { name: "Visions of a Shifting Future", speed: "slow", levels: [{ need: "1 sun 2 moon 2 air", fx: "worth 40" }, { need: "2 sun 3 moon 2 air", fx: "any 1 { skip explore }" }], target: "self" }], cards: ["absolute-stasis", "pour-time-sideways", "the-past-returns-again", "blur-the-arc-of-years"], notes: ["Time is a counter that does not take presence off the tracks. Days That Never Were gains an ordinary power card."] },
    { id: "starlight-seeks-its-form", name: "Starlight Seeks Its Form", complexity: "very high", set: "Jagged Earth", elements: ["sun", "moon", "air"], traits: {}, setup: ["1@blight"], growth: [{ pick: 3, options: ["reclaim 2", "place 0; energy 1", "energy 1", "drift 2", "gain 1", "plays 1", "reclaim all; energy -2"] }], energy: ["1", "2", "any", "any+[energy 1]", "4", "any", "4", "any+[energy 1]"], plays: ["2", "any", "any", "any", "3", "any", "3+reclaim"], innates: [{ name: "Air Moves, Earth Endures", speed: "fast", levels: [{ need: "3 air", fx: "choose { push 2 e | push 1 t }" }, { need: "3 earth", fx: "defend 5" }], target: "any", src: "presence", range: 1 }, { name: "Fire Burns, Water Soothes", speed: "slow", levels: [{ need: "3 fire", fx: "fear 1; damage 2" }, { need: "3 water", fx: "remove 1 blight" }], target: "any", src: "sacred", range: 1 }, { name: "Wood Seeks Growth, Humans Seek Freedom", speed: "slow", levels: [{ need: "3 plant", fx: "if presence { gain 1 }" }, { need: "3 animal", fx: "choose { damage 1 per dahan | push 3 dahan }" }], target: "any", src: "presence", range: 2 }, { name: "Stars Blaze in the Daytime Sky", speed: "slow", levels: [{ need: "4 sun", fx: "fear 3; energy 1; reclaim 1" }], target: "self" }], cards: ["boon-of-reimagining", "gather-the-scattered-light-of-stars", "shape-the-self-anew", "peace-of-the-nighttime-sky"], notes: ["The six tracks are folded into two and its growth choices are all open from the start with lower values."] },
    { id: "grinning-trickster-stirs-up-trouble", name: "Grinning Trickster Stirs Up Trouble", complexity: "moderate", set: "Jagged Earth", elements: ["moon", "fire", "air", "animal"], traits: { discord: 1 }, setup: ["1@dahan1", "1@#4"], growth: [{ pick: 2, options: ["reclaim all; drift 1; energy -1", "place 2", "gain 1", "energy 1 per cards; energy 1"] }], energy: ["1", "moon", "2", "any", "fire", "3"], plays: ["2", "[own 1 { push 1 dahan }]", "3", "3", "4", "air", "5"], innates: [{ name: "Let's See What Happens", speed: "fast", levels: [{ need: "1 moon 1 fire 2 air", fx: "choose { fear 2 | damage 1; fear 1 | defend 3; add 1 strife | remove 1 blight | push 2 e/t }" }, { need: "2 moon 1 fire 2 air", fx: "energy 1" }], target: "any", src: "presence", range: 1 }, { name: "Why Don't You and Them Fight", speed: "fast", levels: [{ need: "3 air", fx: "add 1 strife" }, { need: "3 sun", fx: "if dahan { damage 2; dahan-damage 2 }", instead: true }, { need: "3 fire", fx: "if dahan { damage 2; dahan-damage 2 }" }, { need: "3 animal", fx: "if beasts { damage 2 } else { gather 1 beasts }" }], target: "any", src: "presence", range: 0 }], cards: ["unexpected-tigers", "impersonate-authority", "incite-the-mob", "overenthusiastic-arson"], notes: ["Let's See What Happens uses an average minor power instead of a random one."] },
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
    { id: "spreading-hostility", spirit: "keeper-of-the-forbidden-wilds", name: "Spreading Hostility", traits: { forbid: 0, "sacred-badlands": 1, "half-energy": 1 }, growth: [{ pick: 2, options: ["reclaim all; energy 1", "gain 1", "place 3 with wilds/presence; energy 1", "element fire 1; drift 2; any 1 { if presence { damage 1 } }"] }], notes: ["Growth 4 is read as: gain 1 fire, push a presence twice, 1 Damage at Range 0."] },
    { id: "tactician", spirit: "thunderspeaker", name: "Tactician", growth: [{ pick: 1, options: ["reclaim all; gain 1; gain 1", "place 2 with dahan; place 1 with dahan", "place 1; energy 2; gain 1"] }], notes: ["The replacement growth option is a guess until checked against the panel."], unsure: true },
    { id: "nourishing-earth", spirit: "vital-strength-of-the-earth", name: "Nourishing Earth", dropInnates: ["Gift of Strength"], innates: [{ name: "Imbue with Nourishing Vitality", speed: "fast", src: "sacred", range: 1, target: "!blight", levels: [{ need: "1 water 1 plant", fx: "gather 1 dahan" }, { need: "1 water 2 plant", fx: "add 1 vitality" }, { need: "1 water 1 earth 2 plant", fx: "dahan-hp 2; if dahan>=2 { add 1 dahan }" }] }], notes: ["The extra minor power after gaining a major is not modelled."] },
    { id: "enticing", spirit: "bringer-of-dreams-and-nightmares", name: "Enticing", dropInnates: ["Night Terrors"], innates: [{ name: "Enthrall with Dreams", speed: "fast", src: "presence", range: 0, target: "any", levels: [{ need: "1 moon 1 air", fx: "weaken 1" }, { need: "2 moon 1 air 1 animal", fx: "weaken 1; gather 1 e/t" }, { need: "3 moon 2 air 1 animal", fx: "weaken 1; gather 1 dahan" }] }], notes: ["Innate wording is paraphrased from memory of the panel."], unsure: true },
    { id: "violence", spirit: "bringer-of-dreams-and-nightmares", name: "Violence", traits: { dream: 2 }, notes: ["Dreamed destruction gives 1/3/5 Fear. Double card-play cost for damaging cards is not modelled, so expect it to look stronger than it is."], unsure: true },
    { id: "encircle", spirit: "sharp-fangs-behind-the-leaves", name: "Encircle", traits: { predator: 0 }, dropInnates: ["Ranging Hunt"], innates: [{ name: "Encircle the Unsuspecting Prey", speed: "slow", src: "presence", range: 1, target: "any", levels: [{ need: "1 plant 2 animal", fx: "gather 1 beasts; damage 1" }, { need: "1 moon 3 animal", fx: "if near-or-in beasts>=2 { damage 1 }" }, { need: "1 moon 2 plant 4 animal", fx: "damage 1 per near-beasts max 5" }] }], notes: ["+1 Range towards lands with Beasts is not modelled."] },
    { id: "stranded", spirit: "shroud-of-silent-mist", name: "Stranded", traits: { drift: 2 }, energy: ["0+[own 1 { isolate }]", "1", "water", "2", "air"], notes: ["Isolates one land with your Presence every turn and drifts further."] },
    { id: "deeps", spirit: "oceans-hungry-grasp", name: "Deeps", setupAdd: ["1@ocean"], notes: ["Modelled only as an extra starting Presence in the ocean; sinking lands is not simulated."], unsure: true }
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
  var weights_default = { explorer: 29, town: 77, city: 193, dahan: 25, blight: 221, fear: 90, presence: 26, sacred: 56, energy: 23, plays: 115, element: 10, card: 173, reach: 49, next: 39, hold: 9, build: 90, slow: 76, cost: 10, reveal: 148, income: 14, tempo: 91, dry: 13, lost: 48, edge: 9, later: 41, strike: 92, threat: 8, token: 48, horizon: 4, think: 3, foresee: 0 };

  // web/engine.wasm
  var engine_default = __toBinary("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IlusIVwgHEEUaiJdrCFeIDGsIV8gM6whYCAdrCFhIB+sIWIgIawhYyA1rCFkIDesIWUgOawhZiA7rCFnID+sIWggQawhaSBDrCFqIEWsIWsgR6whbCBJrCFtIEusIW4gTawhbyAHIAFIIXAgAUEwaiJxIAFIIXIgAUEJaiJzrCF0IAusIXUgAUEfaiJ2rCF3IAFBHGoieKwheSABQR5qInqsIXsgDawhfCAPrCF9IBGsIX4gAUEbaiJ/rCGAASABQQVqIoEBrCGCASABQQtqIoMBrCGEASATrCGFASAVrCGGASAXrCGHASAZrCGIASAJrCGJASAFQQpKIYoBQQAhiwEDQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAIIsBQQBIIAMgiwFqIowBIANIRw0AIIwBQYCAgIB/akH/////fU0NdSCMAUEDdCKNAUEASCKOASAIII0BaiIHIAhIRw12AkAgACkDCCIGIAesWA0AIAdBB2oijwEgB0gNeAJAIAYgjwGsWA0AAkAgBiCJAVgNACAAKAIAIhsgCUECdGooAgANdCAbII8BQQJ0aigCACGQAQJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAIBsgB0ECdGooAgAijwFBWWoOGgMGBgYGBgYGBgYGBgYGBgYGBgYGBgABBAUCBgtBASGMASAbIAYgASACIAcQNEEBcUUNrwEMsAELIBQNPSAGIIUBWA08IAYgB0EBaiKMAaxYDTsgBiAHQQJqIo8BrFgNOiAbIAYgASAbIBNBAnRqKAIAIo0BQQAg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IFYgjAFqIgcgVkhzDRwgACAHIBsQhAEaCyCiASEbCyClAUECcUUNHCAqDRYgKQ0dIAApAwggVVgNFyAAKAIAIChBAnRqKAIAIo0BQQFIDRsgjAFBA2oiByCMAUgNHiAAKQMIIFVYDRggACgCACAoQQJ0akEANgIAAkAgByCOAUgNACAAICggjQEQhAEaII0BIQcDQCAAIAEgAkEBEDIaIAdBf2oiBw0ACyCNAUEASCAbII0BaiIHIBtIRw0uIAchGwwcCyCMAUEASCAoIIwBaiIHIChIc0UNGQwsC0Hx1crDAEEAEAsAC0GPlpvMBUE5EAgAC0GPlpvMBUHTABAIAAtBj5abzAVB2wAQCAALQfHVysMAQQAQCwALQY+Wm8wFQeoAEAgAC0GPlpvMBUGDARAIAAtB8dXKwwBBABALAAtB8dXKwwBBABALAAtBj5abzAVBhwEQCAALQfHVysMAQQAQCwALQY+Wm8wFQasBEAgAC0GPlpvMBUG3ARAIAAtBgebxigRBABALAAtB8dXKwwBBABALAAtBgebxigRBABALAAtB8dXKwwBBABALAAtBgebxigRBABALAAtB8dXKwwBBABALAAtBgebxigRBABALAAtB8dXKwwBBABALAAtBgebxigRBABALAAtBj5abzAVBhwIQCAALQfHVysMAQQAQCwALQYHm8YoEQQAQCwALIAAgByCNARCEARoMAQtBj5abzAVB5AEQCAALICcNASAAKQMIIFRYDQMCQAJAIAAoAgAgJkECdGooAgAijQFBAUgNACCMAUECaiIHIIwBSA0EIAApAwggVFgNBiAAKAIAICZBAnRqQQA2AgACQCAHII4BSA0AIAAgKCCNARCEARogjQEhBwNAIAAgASACQQEQMhogB0F/aiIHDQALII0BQQBIIBsgjQFqIo0BIBtIc0UNAgwUCyCMAUEASCAmIIwBaiIHICZIcw0SIAAgByCNARCEARoLIBshjQELICUNASAAKQMIIFNYDQUCQAJAIAAoAgAgI0ECdGooAgAiG0EBSA0AIIwBQQFqIgcgjAFIDQQgACkDCCBTWA0IIAAoAgAgI0ECdGpBADYCAAJAIAcgjgFIDQAgACAoIBsQhAEaIBshBwNAIAAgASACQQEQMhogB0F/aiIHDQALIBtBAEggjQEgG2oiogEgjQFIcw0UDAILIIwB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AAtBx5rctgRB6AAQCAALQcea3LYEQecAEAgAC0Hx1crDAEEAEAsAC0Hx1crDAEEAEAsAC0GHnd8+QQMQCAALQYed3z5BAhAIAAtB8dXKwwBBABALAAtBvcuz9ANBARAIAAtBvcuz9ANBABAIAAtB8dXKwwBBABALAAtBgebxigRBABALAAtB8dXKwwBBABALAAtBusyOxAFBAhAIAAtB8dXKwwBBABALAAtBx5rctgRBqgEQCAALQYHm8YoEQQAQCwALQYHm8YoEQQAQCwALQfHVysMAQQAQCwALQcea3LYEQcgBEAgAC0HHmty2BEGTARAIAAtBx5rctgRBigEQCAALvRIGAX8BfgF/AX4FfwN+AkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAgAUEKaiICIAFIDQAgACkDCCACrCIDWA0BIAAoAgAgAkECdCICakF+NgIAIAAgARAVGiAAKQMIIANYDQIgACgCACACakF/NgIAIAApAwggAUEHaiIErCIFWA0DAkAgACgCACAEQQJ0aigCAA0AIAAgAUEAEIIBGiABQR1qIgIgAUgNBSAAKQMIIgMgAqxYDQYCQCAAKAIAIgYgAkECdGooAgAiAkEBSA0AIANCDlgNCCACQf////9+akH/////fU0NCSACQQN0QXhqIgJBAEggBkE4aigCACIHIAJqIgIgB0hHDQogAkEEaiIIIAJIDQsgAyAIrFgNDCACQQVqIgkgAkgNDSADIAmsWA0OIAYoAgAiB0EBSA0AIAFBJGoiCiABSA0PIAYgCEECdGooAgAhCCAGIAlBAnRqKAIAIQYgCqwhA0EAIQIgCkECdCEJA0AgACkDCCADWA0RIAAoAgAgCWogAjYCACAAIAEgCCAGQQEQdhogByACQQFqIgJHDQALCyABQSpqIgIgAUgNECAAKQMIIAKsIgtYDREgACgCACACQQJ0aigCACEIIAAgARBAGiAAKQMIIgMgBVgNEiAAKAIAIgcgBEECdGooAgANACADIAtYDRMgAyABQRRqIgasIgtYDRQCQCAHIAZBAnRqKAIAIglFDQAgByACQQJ0aigCACEKIAAgAUEUQQQgCUEAEG4aIAApAwggC1gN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rCABWg0AIAAgAkECdGooAgAiAkEASCAEIAJqIgggBEhHDQEMDgtB8dXKwwBBABALAAtBweOapQZB4QEQCAALAkAgAqwgAVoNACAAIAJBAnRqKAIADwtB8dXKwwBBABALAAsCQCAErCABWg0AIAAgBEECdGooAgAhBCAAIAEgAiADQYABEIwBIgJBAEggBCACaiIIIARIRg0LQcHjmqUGQcwBEAgAC0Hx1crDAEEAEAsACyAAIAJBAnRqKAIADwsCQCACrCABWg0AIAAgAkECdGooAgAPC0Hx1crDAEEAEAsACyAAIAEgBxBVIgRBASAEQQFIGyIEQQBIIAIgBGoiCCACSEYNB0HB45qlBkGvARAIAAsgACABIAAgAkECdGooAgAiAkEAIAJBAEobEF8PCwJAIAKsIAFaDQAgACACQQJ0aigCAA8LQfHVysMAQQAQCwALAkAgBKwgAVoNACAAIARBAnRqKAIAIQQgACABIAIgA0EQEIwBIgJBAEggBCACaiIIIARIRg0FQcHjmqUGQYsBEAgAC0Hx1crDAEEAEAsACwJAAkACQAJAAkACQAJAAkACQCACrCABWg0AIAdBEmoiBCAHSA0BIASsIAFaDQIgACAEQQJ0aigCACIEQQBIIAAgAkECdGooAgAiBSAEaiICIAVIRw0DIAdBE2oiBCAHSA0EIASsIAFaDQUgACAEQQJ0aigCACIEQQBIIAIgBGoiBCACSEcNBiAHQRRqIgIgB0gNByACrCABWg0IIAAgAkECdGooAgAiAkEASCAEIAJqIgggBEhGDQxBweOapQZB7wAQCAALQfHVysMAQQAQCwALQcHjmqUGQfkAEAgAC0Hx1crDAEEAEAsAC0HB45qlBkHxABAIAAtBweOapQZB/gAQCAALQfHVysMAQQAQCwALQcHjmqUGQfAAEAgAC0HB45qlBkGDARAIAAtB8dXKwwBBABALAAsgACACQQJ0aigCAA8LAkACQAJAIAJBJGoiAqwgAVoNACAAIAJBAnRqKAIAIgJBACACQQBKGyICQQBIIAQgAmoiAiAESEcNASACrCABWg0CIAAgAkECdGooAgAPC0Hx1crDAEEAEAsAC0HB45qlBkHFABAIAAtB8dXKwwBBABALAAsgBKwgAVoNASAAIARBAnRqKAIAIQQgACABIAIgAxCjASICQQBIIAQgAmoiCCAESEYNAEHB45qlBkE2EAgACyAIDwtB8dXKwwBBABALAAsCQCACrCABWg0AIAAgAkECdGooAgAPC0Hx1crDAEEAEAsACwJAIAKsIAFaDQAgACACQQJ0aigCAA8LQfHVysMAQQAQCwALAkAgAqwgAVoNACAAIAJBAnRqKAIADwtB8dXKwwBBABALAAuBBwQBfgZ/An4CfyAAIAEQSBogACABQQAQmgEaAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAIAApAwgiAkIKWA0AIAAoAgAiA0EoaigCACIEQTpqIgUgBEgNASACIAWsWA0CIAFBB2oiBiABSA0LIAMgBUECdGooAgAhByABQRxqIgggAUgNDAJAIAIgBqwiCVgNACAIrCEKIAGsIQIgBkECdCEEA0AgAyAEaigCAA0QIAApAwggAlgNBSAAKAIAIAFBAnQiC2oiBSgCACIDQQFqIgwgA0gNBiAFIAw2AgAgACkDCCACWA0HIAAoAgAgC2ooAgAiAyAHSg0PIAAgAUEBIANBAEEAEG4aIAApAwggClgNCCAAKAIAIAhBAnRqQQA2AgAgACkDCEIAUQ0JAkAgACgCACgCACIFQQFIDQBBACEDA0AgACABIAMQHRogBSADQQFqIgNHDQALCyAAIAFBARCaARogACABQQBBARBGGiAAIAFBBRCaARogACkDCCAJWA0KIAAoAgAgBGooAgANECAAIAEQKhogACABQQMQmgEaIAApAwggCVgNCyAAKAIAIARqKAIADRAgACABQQFBARBGGiAAKQMIIAlYDQwgACgCACAEaigCAA0QIAAgARBKGgJAIAAoAgAgACkDCCABEGAiA0UNACAAIAFBASADEGEaCyAAIAFBBBCaARogACgCACEDIAApAwggCVYNAAsLQfHVysMAQQAQCwALQfHVysMAQQAQCwALQciZ1qsGQQIQCAALQfHVysMAQQAQCwALQZOMkYUGQQgQCwALQZOMkYUGQQcQCAALQfHVysMAQQAQCwALQYHm8YoEQQAQCwALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQZbqvakEQRIQCAALAkACQCACIAasIglYDQAgAyAGQQJ0aigCAA0DIAAgAUEBEIQBGiAAKQMIIgIgAa1YDQEgACgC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HyALQQM2AgAgDCAGKAIAIgsgCGoiBSALSHMhCAsgCEEBcQ0fIAVBAmoiCCAFSA0gIAkgCKxYDSEgCiAIQQJ0akEANgIAIANBAWoiA0HAAEcNAAsgD0HAAGohDyAEIBBHDQALCyABQRtqIgggAUgNHyAAKQMIIgkgCKxYDSAgACgCACIFIAhBAnRqQQA2AgAgAUEeaiIIIAFIDSEgCSAIrFgNIiAFIAhBAnRqQQA2AgAgAUElaiIIIAFIDSMgCSAIrFgNJCAFIAhBAnRqQQA2AgAgAUEmaiIIIAFIDSUgCSAIrFgNJiAFIAhBAnRqQQA2AgAgAUEnaiIIIAFIDScgCSAIrFgNKCAFIAhBAnRqQQA2AgAgCSABQQlqIgisWA0pIAUgCEECdGpBADYCAEEADwtB8dXKwwBBABALAAtBvcuz9ANBARAIAAtBvcuz9ANBABAIAAtBk/udBUG2ARAIAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBk/udBUG8ARAIAAtBgebxigRBABALAAtBk/udBUHCARAIAAtBgebxigRBABALAAtBktmxoQRBBBAIAAtBktmxoQRBABAIAAtBk/udBUHOARAIAAtB8dXKwwBBABALAAtBgebxigRBABALAAtBktmxoQRBABAIAAtBk/udBUHhARAIAAtBgebxigRBABALAAtBk/udBUHqARAIAAtBgebxigRBABALAAtBk/udBUHwARAIAAtBgebxigRBABALAAtBk/udBUH2ARAIAAtBgebxigRBABALAAtBk/udBUH8ARAIAAtBgebxigRBABALAAtBk/udBUGCAhAIAAtBgebxigRBABALAAtBgebxigRBABALAAtBktmxoQRBBhAIAAtB8dXKwwBBABALAAtB8dXKwwBBABALAAtBgebxigRBABALAAtBk/udBUGjARAIAAtBgebxigRBABALAAtBk/udBUGdARAIAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtBk/udBUGXARAIAAtBgebxigRBABALAAtBk/udBUGOARAIAAtBgebxigRBABALAAtBk/udBUH1ABAIAAtBk/udBUEsEAgAC0Hx1crDAEEAEAsAC0GT+50FQdIAEAgAC0GT+50FQS0QCAALQfHVysMAQQAQCwALQZP7nQVBzQAQCAALQZP7nQVBLhAIAAtB8dXKwwBBABALAAtBk/udBUHIABAIAAtBk/udBUEvEAgAC0Hx1crDAEEAEAsAC0GT+50FQcMAEAgAC0GT+50FQTAQCAALQfHVysMAQQAQCwALQZP7nQVBPhAIAAtBk/udBUExEAgAC0Hx1crDAEEAEAsAC0GT+50FQTkQCAALQfHVysMAQQAQCwALQZP7nQVBNBAIAAtB8dXKwwBBABALAAtBk/udBUEXEAgAC0Hx1crDAEEAEAsAC0Htv8mEA0EAEAgAC0Htv8mEA0EEEAgAC0Htv8mEA0EBEAgACyABQQAQhgEaQZP7nQVBEBAIAAuuEgYBfhN/CH4FfwF+A38CQAJAAkACQAJAIAKsQsgAfiIEQiCIpyAEpyIFQR91Rg0AIAApAwhCCVgNAUGTzs+GBEEHEAgACwJAAkACQAJAIAFBMGoiBiABTg0AIAApAwgiBEIKVA0EIAVBAEggACgCAEEkaigCACIGIAVqIgAgBkhzDQMgAEEDaiIGIABIDQIgBCAGrFgNAUG9y7P0A0EBEAgACwJAIAJBKGwiB0EASCAGIAdqIgggBkhzRQ0AIAApAwgiBEIKVA0EIAVBAEggACgCAEEkaigCACIGIAVqIgAgBkhzDQMgAEEDaiIGIABIDQIgBCAGrFgNAUG9y7P0A0EAEAgACwJAAkACQAJAAkACQAJAIAhBC2oiCSAITg0AIAApAwgiBEIKVA0KIAVBAEggACgCACIKQSRqKAIAIgYgBWoiACAGSHMNCSAAQQNqIgYgAEgNCCAEIAasWA0HIAhBAWoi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");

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
    "near-beasts": 30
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
      if (head === "choose") {
        if (tk[i++] !== "{") throw new FxError("choose needs { a | b }");
        const options2 = [];
        for (; ; ) {
          options2.push(statements("|", "}"));
          if (tk[i++] === "}") break;
        }
        if (options2.length > 5) throw new FxError("choose takes at most five options");
        return { op: "choose", options: options2 };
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
    players: 3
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
        const r = row(62, parts.length, lens[0] || 0, lens[1] || 0, lens[2] || 0, lens[3] || 0, lens[4] || 0, lens.reduce((a, b) => a + b, 0));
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
    if (n.op === "choose") return `Choose one: ${n.options.map((o) => describe(o).replace(/\.$/, "") || "nothing").join(" — or — ")}.`;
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
    "dahan-range": [3, "Pay 1 energy to reach any land with Dahan"],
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
    predator: [41, "Can swap presence for beasts"],
    "presence-defend": [42, "Defend per presence"],
    "half-energy": [43, "Track energy is halved"],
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
      const m = w.match(/^(jungle|mountain|sands|wetland)(-low)?$/);
      if (m) {
        const f = (x) => TERR[x.l.terrain] === TERRAIN[m[1]];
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
        const r = spec.trim().match(/^resource (\d+)$/);
        if (r && player >= 0) {
          put.player(player, P.RES, +r[1]);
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
      const growth2 = s.growth.map((g) => ({ pick: g.pick, options: g.options.map((o) => add2(compileFx(o, { land: false }))) }));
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
      const gAt = pushWords(growth2.flatMap((g) => [g.pick, g.options.length, ...g.options.flatMap(([a, l]) => [a, l, 0])]));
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
    const where = ["spirit", "another", "self"].includes(c.target) ? { spirit: "any spirit", another: "another spirit", self: "yourself" }[c.target] : `range ${c.range >= 9 ? "any" : c.range}${c.src === "sacred" ? " from a sacred site" : ""}${c.target === "any" ? "" : `, ${c.target.replace("!", "no ")}`}`;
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
   <p class="small" style="margin-top:10px">${results.foot === "solo" ? "* The AI wins under 40% of easy solo games with this spirit, so its score here says more about the AI than the spirit. Pick a name to put it in the seat." : "All rows play the same 300 seeds. Differences inside the white lines are noise."}</p>`;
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
    const notes = [...base_default.cards.filter((c) => c.note).map((c) => [c.name, c.note]), ...base_default.spirits.flatMap((s) => s.notes.map((n) => [s.name, n])), ...base_default.aspects.flatMap((a) => a.notes.map((n) => [`${a.name} aspect`, n]))];
    const solo = base_default.weights.solo || {};
    el.innerHTML = `<h2>Guide</h2><div class="cols" style="margin-top:16px"><section><h3>How far to trust it</h3>
  <p>Use it to compare, not to predict your own win rate. The AI plans one turn at a time, so it falls behind a strong human from about adversary level 3, and more with spirits that need long set-ups.</p>
  <p>Read differences between two runs of the same table size. With 200 games, gaps under about 10 points are noise.</p>
  <h3>Left out</h3><p>Event cards, so beasts, disease and strife get no event actions. Choices made between spirits, trading and table talk. Second and later repeats of some very unusual powers.</p>
  <h3>Setup by place</h3><p>Boards sit in one standard layout per player count. The drawing keeps each board's true neighbours but not its printed outline.</p></section>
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
      ["adjacent 1 { fear 1 }", "Elsewhere: adjacent, each-adjacent, own, each-own, any, every, boards, players, origin"],
      ["energy 1; gain minor 1; reclaim 1; plays 1; place 2 with !blight", "Things a spirit gets; add me after energy to pay the user"],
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
