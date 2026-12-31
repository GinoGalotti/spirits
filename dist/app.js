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
    { id: "finder-of-paths-unseen", name: "Finder of Paths Unseen", complexity: "very high", set: "Promo2", elements: ["sun", "moon", "air", "water"], traits: { ways: 1, mourn: 1 }, setup: ["1@#3", "1@#1"], growth: [{ pick: 1, options: ["reclaim all; gain 1", "place 1; plays 1", "gain 1; place 2", "place 9; energy 2"] }], energy: ["0", "sun", "1+moon", "2+water", "air+[drift 1]", "+2", "+1+[range 1]", "+1+any"], plays: ["1", "earth", "+1", "+1", "[own 1 { push 1 t/c }]"], innates: [{ name: "Lay Paths They Cannot Help but Walk", speed: "fast", levels: [{ need: "2 moon 2 air", fx: "push 1 per 2 inv e/t/c; push 1 per 2 dahan dahan" }, { need: "2 sun 2 air", fx: "push 1 e/t/c/dahan/beasts" }, { need: "2 moon 4 air 3 water", fx: "again 1" }], target: "any", src: "presence", range: 0 }, { name: "Close the Ways", speed: "fast", levels: [{ need: "1 air 2 water", fx: "isolate" }, { need: "2 air 2 earth", fx: "again 1" }, { need: "3 air 2 plant", fx: "again 1" }], target: "any", src: "presence", range: 1 }], cards: ["travelers-boon", "offer-passage-between-worlds", "aid-from-the-spirit-speakers", "paths-tied-by-nature", "ways-of-shore-and-heartland", "a-circuitous-and-wending-journey"], notes: ["Open the Ways joins one pair of lands in each power, for every spirit. Invaders never use the link."] },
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

  // web/data/scripts.json
  var scripts_default = [
    {
      id: "lightnings-swift-strike-bank-five-plays-loop",
      spirit: "lightnings-swift-strike",
      name: "Bank, five plays, loop",
      lean: "bottom",
      draft: "free",
      origin: "notes",
      idea: "The opening most players use. Skip turn 1, then play cheap cards every turn so the innate is on every turn.",
      turns: [
        {
          growth: "G2TT",
          play: [
            "none"
          ],
          do: "Save the energy. Two energy a turn from here."
        },
        {
          growth: "G2BB",
          play: [
            "Shatter Homesteads",
            "Harbingers of the Lightning",
            "Lightning's Boon"
          ],
          do: "Everything except Raging Storm. Three fire turns the innate on."
        },
        {
          growth: "G1 m",
          play: [
            "Shatter Homesteads",
            "Harbingers of the Lightning",
            "Lightning's Boon"
          ],
          do: "Take a free card with fire and air. Play the same cards again."
        },
        {
          growth: "G1 m",
          play: [
            "Shatter Homesteads",
            "Harbingers of the Lightning",
            "Lightning's Boon"
          ],
          do: "Again, until your hand fills every play."
        },
        {
          growth: "G1 m",
          play: [
            "Shatter Homesteads",
            "Harbingers of the Lightning",
            "Lightning's Boon"
          ],
          do: "Again."
        },
        {
          growth: "G2BB",
          play: [],
          do: "The last plays on the track."
        },
        {
          growth: "G1 m",
          play: [],
          do: "Reclaim every turn and play a full hand with the innate on."
        }
      ],
      then: "Never pay for Raging Storm while it would cost you the innate.",
      trust: 5,
      gain: 30,
      style: true
    },
    {
      id: "lightnings-swift-strike-double-top-then-burst",
      spirit: "lightnings-swift-strike",
      name: "Double top, then burst",
      lean: "mixed",
      draft: "minor",
      origin: "notes",
      idea: "Bank energy first, then empty your hand every second turn. The innate wants three fire and two air, so the cards you add should carry fire.",
      turns: [
        {
          growth: "G2TT",
          play: [
            "Shatter Homesteads",
            "Harbingers of the Lightning"
          ],
          do: "Break the town that would become a city. Send Dahan where the next ravage lands."
        },
        {
          growth: "G3B",
          play: [
            "Raging Storm",
            "Lightning's Boon"
          ],
          do: "Play everything left. The innate is live with one more fire card."
        },
        {
          growth: "G1 m",
          play: [
            "Shatter Homesteads",
            "Harbingers of the Lightning"
          ],
          do: "Take the cheapest fire and air minor. Set up the innate for next turn."
        },
        {
          growth: "G2BB",
          play: [],
          do: "Five plays from here. Alternate reclaim with a big turn."
        }
      ],
      then: "Then loop reclaim and burst. Destroying towns before they build is worth more than killing explorers.",
      trust: 1,
      gain: 8
    },
    {
      id: "lightnings-swift-strike-sparking-sparking-aim-the-innate-early",
      spirit: "lightnings-swift-strike",
      aspect: "sparking",
      name: "Sparking: aim the innate early",
      lean: "mixed",
      draft: "minor",
      origin: "notes",
      idea: "You need one sun, one air and three fire. Point the innate at yourself for the first two turns, then at the land that hurts.",
      turns: [
        {
          growth: "G2TT",
          play: [
            "Shatter Homesteads",
            "Harbingers of the Lightning"
          ],
          do: "Innate on yourself."
        },
        {
          growth: "G3B",
          play: [
            "Lightning's Boon",
            "Smite the Land with Fulmination"
          ],
          do: "Play every card you have."
        },
        {
          growth: "G1 m",
          play: [
            "Shatter Homesteads",
            "Harbingers of the Lightning"
          ],
          do: "Look for a free fire card, ready for a full innate on turn 4."
        },
        {
          growth: "G2BB",
          play: [],
          do: "Everything, with the innate at full strength."
        }
      ],
      then: "Free fire cards first, sun second.",
      trust: 1,
      gain: 14
    },
    {
      id: "river-surges-in-sunlight-double-bottom",
      spirit: "river-surges-in-sunlight",
      name: "Double bottom",
      lean: "bottom",
      draft: "minor",
      origin: "notes",
      idea: "Plays first, energy never. River's Bounty pays for itself and grows a Dahan camp that kills what ravages.",
      turns: [
        {
          growth: "G2BB",
          play: [
            "Wash Away",
            "River's Bounty"
          ],
          do: "Push away the pieces that would build a city. Gather two Dahan so River's Bounty adds a third."
        },
        {
          growth: "G2BB",
          play: [
            "River's Bounty",
            "Boon of Vigor",
            "Flash Floods"
          ],
          do: "Reclaim River's Bounty from the track. Three sun and water cards turn on the innate."
        },
        {
          growth: "G1 m",
          play: [
            "Wash Away",
            "River's Bounty"
          ],
          do: "Take a cheap sun and water minor. Put a sacred site next to the inland lands."
        },
        {
          growth: "G2BB",
          play: [],
          do: "Four or five plays. Drown a land with the innate every turn."
        }
      ],
      then: "Keep one sacred site in the middle of the board. Majors only if the game drags on.",
      trust: 3,
      gain: 12
    },
    {
      id: "river-surges-in-sunlight-travel-travel-bounty-engine",
      spirit: "river-surges-in-sunlight",
      aspect: "travel",
      name: "Travel: Bounty engine",
      lean: "bottom",
      draft: "minor",
      origin: "notes",
      idea: "Four cheap cards and a reclaim each turn. Energy stays near zero, so events that ask you to pay will hurt.",
      turns: [
        {
          growth: "G2BB",
          play: [
            "Wash Away",
            "River's Bounty"
          ],
          do: "Stop the cities."
        },
        {
          growth: "G2BB",
          play: [
            "River's Bounty",
            "Boon of Vigor",
            "Flash Floods"
          ],
          do: "Reclaim River's Bounty and play the rest."
        },
        {
          growth: "G1 m",
          play: [
            "Wash Away",
            "River's Bounty"
          ],
          do: "One more cheap card that you are happy to reclaim."
        },
        {
          growth: "G2BB",
          play: [],
          do: "Massive Flooding every turn from here."
        }
      ],
      then: "Stay on the bottom track until the innate is at its middle level each turn.",
      trust: 2,
      gain: 12
    },
    {
      id: "river-surges-in-sunlight-major-version",
      spirit: "river-surges-in-sunlight",
      name: "Major version",
      lean: "mixed",
      draft: "major",
      origin: "notes",
      idea: "For England, Scotland and Sweden, where pushing is not enough. One early major replaces Flash Floods.",
      turns: [
        {
          growth: "G2TB",
          play: [
            "River's Bounty",
            "Wash Away"
          ],
          do: "Two energy next turn."
        },
        {
          growth: "G3B M",
          play: [
            "Boon of Vigor"
          ],
          do: "Take a major and forget Flash Floods. Save energy."
        },
        {
          growth: "G1 m",
          play: [
            "River's Bounty",
            "Boon of Vigor"
          ],
          do: "Reclaim, then play the major as soon as you can pay."
        },
        {
          growth: "G2BB",
          play: [],
          do: "The track gives a card back each turn from here. Alternate with growth 1."
        }
      ],
      then: "If no major fits water and sun, take a minor and go back to the double bottom plan."
    },
    {
      id: "river-surges-in-sunlight-full-bottom-reclaim-loop",
      spirit: "river-surges-in-sunlight",
      name: "Full bottom, reclaim loop",
      lean: "bottom",
      draft: "minor",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/river-opening1/",
      idea: "Your own cards have the right elements, so the innate reaches its top level by turn 4. After that you reclaim every turn.",
      turns: [
        {
          growth: "G2BB",
          play: [
            "River's Bounty",
            "Wash Away"
          ],
          do: "River's Bounty and any other card."
        },
        {
          growth: "G2BB",
          play: [
            "River's Bounty",
            "Boon of Vigor",
            "Flash Floods"
          ],
          do: "River's Bounty is almost always the card to take back."
        },
        {
          growth: "G1 m",
          play: [
            "River's Bounty"
          ],
          do: "Play the new minor with it. Hold cards that carry the sun, water and earth for next turn."
        },
        {
          growth: "G2BB",
          play: [
            "River's Bounty"
          ],
          do: "Four cards, for Massive Flooding at full strength."
        },
        {
          growth: "G1 m",
          play: [],
          do: "From here gain a minor every turn and keep the innate on."
        }
      ],
      then: "When you can skip a reclaim, around turn 7 to 9, take a major and forget Flash Floods.",
      trust: 5,
      gain: 13
    },
    {
      id: "vital-strength-of-the-earth-slow-and-heavy",
      spirit: "vital-strength-of-the-earth",
      name: "Slow and heavy",
      lean: "top",
      draft: "major",
      origin: "draft",
      idea: "Your presence defends by itself, so the opening is about reaching two plays with energy for majors.",
      turns: [
        {
          growth: "G3B",
          play: [
            "Guard the Healing Land"
          ],
          do: "Use a sacred site to hold the first ravage."
        },
        {
          growth: "G3B",
          play: [
            "A Year of Perfect Stillness",
            "Draw of the Fruitful Earth"
          ],
          do: "Freeze the worst land and gather Dahan for later."
        },
        {
          growth: "G1T",
          play: [
            "Guard the Healing Land"
          ],
          do: "Dahan in the defended land strike back."
        },
        {
          growth: "G2T M",
          play: [
            "Rituals of Destruction"
          ],
          do: "Income of four or more pays for a major each turn."
        }
      ],
      then: "Stay top. Stillness every reclaim cycle, with majors between."
    },
    {
      id: "thunderspeaker-energy-spike-then-reclaim-loop",
      spirit: "thunderspeaker",
      name: "Energy spike, then reclaim loop",
      lean: "mixed",
      draft: "minor",
      origin: "notes",
      idea: "Kill the explorer before it builds, move the Dahan, then hit with everything on turn 2.",
      turns: [
        {
          growth: "G3B",
          play: [
            "Sudden Ambush",
            "Voice of Thunder"
          ],
          do: "Sudden Ambush is fast: clear an explorer before the build. Send Dahan to the lands that ravage next."
        },
        {
          growth: "G2TT",
          play: [
            "Words of Warning",
            "Manifestation of Power and Glory"
          ],
          do: "Gather with the innate first, so Manifestation hits with more Dahan."
        },
        {
          growth: "G1 mm",
          play: [
            "Words of Warning",
            "Voice of Thunder"
          ],
          do: "Two minors, sun and fire first. This is the start of the loop."
        },
        {
          growth: "G3B",
          play: [
            "Manifestation of Power and Glory",
            "Sudden Ambush"
          ],
          do: "Third play. Attack or defend with Dahan on both sides of the ravage."
        }
      ],
      then: "Manifestation every other turn. Open air for the fourth play, or keep taking two minors on reclaim."
    },
    {
      id: "thunderspeaker-town-and-city-on-turn-1",
      spirit: "thunderspeaker",
      name: "Town and city on turn 1",
      lean: "mixed",
      draft: "minor",
      origin: "notes",
      idea: "When a town and a city must go on turn 1. Weaker later than the standard opening.",
      turns: [
        {
          growth: "G3B",
          play: [
            "Manifestation of Power and Glory",
            "Voice of Thunder"
          ],
          do: "Manifestation takes the city. Lead the Furious Assault takes the town."
        },
        {
          growth: "G2TT",
          play: [
            "Words of Warning",
            "Sudden Ambush"
          ],
          do: "Defend with Dahan and clear a second land."
        },
        {
          growth: "G1 mm",
          play: [
            "Manifestation of Power and Glory",
            "Voice of Thunder"
          ],
          do: "Back to the loop."
        }
      ]
    },
    {
      id: "thunderspeaker-hybrid",
      spirit: "thunderspeaker",
      name: "Hybrid",
      lean: "mixed",
      draft: "minor",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/thunderspeaker-opening1/",
      idea: "Strong first turn, then elements from the top track while energy growth pays for the big card.",
      turns: [
        {
          growth: "G3B",
          play: [
            "Manifestation of Power and Glory",
            "Sudden Ambush"
          ],
          do: "Manifestation with Voice of Thunder if Sudden Ambush would not empty a land."
        },
        {
          growth: "G2TT",
          play: [
            "Words of Warning",
            "Voice of Thunder"
          ],
          do: "Words and whatever is left."
        },
        {
          growth: "G1 mm",
          play: [],
          do: "Two plays."
        },
        {
          growth: "G3B",
          play: [],
          do: "Bank for Manifestation."
        },
        {
          growth: "G2BB",
          play: [],
          do: "Third play and the track reclaim."
        },
        {
          growth: "G1 mm",
          play: [],
          do: "Then top track."
        }
      ],
      then: "Swap turns 4 and 5 for the third play a turn earlier."
    },
    {
      id: "thunderspeaker-top-track-first",
      spirit: "thunderspeaker",
      name: "Top track first",
      lean: "top",
      draft: "mixed",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/thunderspeaker-opening3/",
      idea: "Quiet start for better scaling. Suits slow adversaries, England most of all.",
      turns: [
        {
          growth: "G2TT",
          play: [
            "Sudden Ambush"
          ],
          do: "Or Voice of Thunder."
        },
        {
          growth: "G2TT",
          play: [
            "Words of Warning"
          ],
          do: "The track now carries the innate's elements."
        },
        {
          growth: "G3B",
          play: [
            "Voice of Thunder",
            "Manifestation of Power and Glory"
          ],
          do: "Big turn."
        },
        {
          growth: "G1 mm",
          play: [],
          do: "One of the two can be a major. Never take a second one."
        },
        {
          growth: "G2BB",
          play: [],
          do: "Third play."
        }
      ]
    },
    {
      id: "a-spread-of-rampant-green-extra-play-every-turn",
      spirit: "a-spread-of-rampant-green",
      name: "Extra play every turn",
      lean: "mixed",
      draft: "mixed",
      origin: "notes",
      idea: "Growth gives an extra play, so the bottom track can wait until turn 2. Presence is your shield: give one up at a sacred site to stop a build.",
      turns: [
        {
          growth: "G3T m",
          play: [
            "Fields Choked with Growth"
          ],
          do: "Take a cheap plant card. Choke one build."
        },
        {
          growth: "G2BB",
          play: [
            "Overgrow in a Night",
            "Stem the Flow of Fresh Water",
            "Gift of Proliferation"
          ],
          do: "Three cards turn on the innate."
        },
        {
          growth: "G1B m",
          play: [
            "Fields Choked with Growth",
            "Stem the Flow of Fresh Water"
          ],
          do: "Reclaim while the board is quiet."
        },
        {
          growth: "G3B M",
          play: [],
          do: "Majors from here. Fill the bottom track, then top."
        }
      ],
      then: "Five on the bottom, then top. Replace the presence you give up."
    },
    {
      id: "a-spread-of-rampant-green-top-first-extra-play",
      spirit: "a-spread-of-rampant-green",
      name: "Top first, extra play",
      lean: "top",
      draft: "minor",
      origin: "guide",
      link: "https://steamah.com/spirit-island-spirit-guides-winning-with-every-spirit/",
      idea: "Growth 2 already gives the extra play, so take the plant elements and energy on top first.",
      turns: [
        {
          growth: "G2TT",
          play: [
            "Stem the Flow of Fresh Water",
            "Gift of Proliferation"
          ],
          do: "Extra presence at once."
        },
        {
          growth: "G2TT",
          play: [
            "Fields Choked with Growth",
            "Overgrow in a Night"
          ],
          do: "Give up a presence to stop a city."
        },
        {
          growth: "G1T m",
          play: [],
          do: "Reclaim."
        },
        {
          growth: "G2BB",
          play: [],
          do: "Whichever track you need."
        }
      ],
      then: "Later, presence you place with cards cannot come from the destroyed pile. Keep some on the tracks."
    },
    {
      id: "oceans-hungry-grasp-drown-for-energy",
      spirit: "oceans-hungry-grasp",
      name: "Drown for energy",
      lean: "bottom",
      draft: "minor",
      origin: "notes",
      idea: "Your income is what you drown, so go for plays. Every coastal town pushed in is fear and energy.",
      turns: [
        {
          growth: "G2BB",
          play: [
            "Call of the Deeps",
            "Tidal Boon"
          ],
          do: "Both presence into the sea. Tidal Boon pushes a town in and pays for itself."
        },
        {
          growth: "G3B m",
          play: [
            "Swallow the Land-Dwellers",
            "Grasping Tide"
          ],
          do: "Third play. Moon and water minors with a push to the coast."
        },
        {
          growth: "G1 m",
          play: [
            "Call of the Deeps",
            "Tidal Boon"
          ],
          do: "Reclaim and keep the innate at its first level or better."
        },
        {
          growth: "G2BT",
          play: [],
          do: "Four plays. Move inland pieces towards the coast."
        }
      ],
      then: "Stay on plays until four, then earth and water on top for the second innate."
    },
    {
      id: "oceans-hungry-grasp-energy-first-then-a-major",
      spirit: "oceans-hungry-grasp",
      name: "Energy first, then a major",
      lean: "top",
      draft: "mixed",
      origin: "guide",
      link: "https://steamah.com/spirit-island-spirit-guides-winning-with-every-spirit/",
      idea: "For boards with trouble inland, which your own cards do not reach.",
      turns: [
        {
          growth: "G2TT",
          play: [
            "Call of the Deeps"
          ],
          do: "Moon and water for the first innate."
        },
        {
          growth: "G3B m",
          play: [
            "Swallow the Land-Dwellers"
          ],
          do: "Second play. Drown for energy."
        },
        {
          growth: "G3T M",
          play: [],
          do: "A major with range."
        },
        {
          growth: "G1 m",
          play: [],
          do: "Reclaim."
        }
      ]
    },
    {
      id: "bringer-of-dreams-and-nightmares-early-majors-all-fear",
      spirit: "bringer-of-dreams-and-nightmares",
      name: "Early majors, all fear",
      lean: "top",
      draft: "major",
      origin: "draft",
      idea: "Two plays from the start, so go up for energy. Majors that would destroy a lot make fear instead.",
      turns: [
        {
          growth: "G4T",
          play: [
            "Predatory Nightmares",
            "Dreams of the Dahan"
          ],
          do: "Aim at cities: destroying one in a dream is five fear."
        },
        {
          growth: "G3T m",
          play: [
            "Dread Apparitions",
            "Call on Midnight's Dream"
          ],
          do: "Defend where the next fear lands. If two Dahan stand there, Call on Midnight's Dream takes a major."
        },
        {
          growth: "G1 M",
          play: [
            "Predatory Nightmares",
            "Dreams of the Dahan"
          ],
          do: "A big damage major in moon, air or animal."
        },
        {
          growth: "G4T",
          play: [],
          do: "One major and one free card each turn."
        }
      ],
      then: "You do not remove pieces, so give the worst lands defence or skips."
    },
    {
      id: "bringer-of-dreams-and-nightmares-top-one-at-a-time",
      spirit: "bringer-of-dreams-and-nightmares",
      name: "Top, one at a time",
      lean: "top",
      draft: "minor",
      origin: "guide",
      link: "https://steamah.com/spirit-island-spirit-guides-winning-with-every-spirit/",
      idea: "Always top. Any growth that places presence is fine, so follow the board.",
      turns: [
        {
          growth: "G3T m",
          play: [
            "Dreams of the Dahan",
            "Predatory Nightmares"
          ],
          do: "Growth 4 instead if you must cross the board."
        },
        {
          growth: "G3T m",
          play: [
            "Call on Midnight's Dream",
            "Dread Apparitions"
          ],
          do: "Defend where the fear lands."
        },
        {
          growth: "G2T",
          play: [],
          do: "Take one card back and make a sacred site."
        },
        {
          growth: "G1 M",
          play: [],
          do: "Reclaim with a major."
        }
      ]
    },
    {
      id: "sharp-fangs-behind-the-leaves-bottom-energy-from-growth",
      spirit: "sharp-fangs-behind-the-leaves",
      name: "Bottom, energy from growth",
      lean: "bottom",
      draft: "minor",
      origin: "notes",
      idea: "Energy is the bottleneck and the top track is slow. Take three energy every other turn and draft cheap plant and animal minors.",
      turns: [
        {
          growth: "G23B m",
          play: [
            "Prey on the Builders",
            "Terrifying Chase"
          ],
          do: "Stop one build. If the new minor has plant or animal, play it when no beasts are in place."
        },
        {
          growth: "G24B",
          play: [
            "Too Near the Jungle",
            "Teeth Gleam from Darkness"
          ],
          do: "Third card: your animal minor, for the full Ranging Hunt."
        },
        {
          growth: "G12B m",
          play: [
            "Prey on the Builders",
            "Too Near the Jungle"
          ],
          do: "Place every turn from now on."
        },
        {
          growth: "G24B",
          play: [],
          do: "Alternate three energy with the reclaim."
        }
      ],
      then: "Beasts spread out, not stacked. A major only if someone gives you energy."
    },
    {
      id: "sharp-fangs-behind-the-leaves-early-hunt",
      spirit: "sharp-fangs-behind-the-leaves",
      name: "Early Hunt",
      lean: "mixed",
      draft: "minor",
      origin: "notes",
      idea: "Only if the first minor has both plant and animal. Stronger turn 2, fewer plays for longer.",
      turns: [
        {
          growth: "G23T m",
          play: [
            "Too Near the Jungle",
            "Teeth Gleam from Darkness"
          ],
          do: "Fear and an early beast."
        },
        {
          growth: "G24T",
          play: [
            "Prey on the Builders"
          ],
          do: "Your plant and animal minor turns on the Hunt."
        },
        {
          growth: "G12B m",
          play: [
            "Too Near the Jungle",
            "Teeth Gleam from Darkness"
          ],
          do: "Back to the bottom track."
        }
      ]
    },
    {
      id: "sharp-fangs-behind-the-leaves-full-bottom",
      spirit: "sharp-fangs-behind-the-leaves",
      name: "Full bottom",
      lean: "bottom",
      draft: "minor",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/fangs-opening2/",
      idea: "Three plays on turn 2 and five on turn 6. Free cards only, or energy runs out.",
      turns: [
        {
          growth: "G23B m",
          play: [
            "Prey on the Builders",
            "Terrifying Chase"
          ],
          do: "Two plays."
        },
        {
          growth: "G24B",
          play: [
            "Too Near the Jungle",
            "Teeth Gleam from Darkness"
          ],
          do: "Third play for the minor."
        },
        {
          growth: "G12T m",
          play: [],
          do: "Top once, at any point in the first four turns."
        },
        {
          growth: "G23B m",
          play: [],
          do: "Take Too Near the Jungle back from the track."
        },
        {
          growth: "G24B",
          play: [],
          do: ""
        },
        {
          growth: "G12B m",
          play: [],
          do: "Five plays."
        }
      ],
      then: "After that take growth 4 every turn with whatever else you need. Turn presence into beasts nearly every turn and keep only three or four presence. A beast in each blighted land keeps it in reach."
    },
    {
      id: "sharp-fangs-behind-the-leaves-top-then-bottom",
      spirit: "sharp-fangs-behind-the-leaves",
      name: "Top, then bottom",
      lean: "mixed",
      draft: "minor",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/fangs-opening1/",
      idea: "Three minors in three turns and the Hunt from turn 2. Leaves room for a major later.",
      turns: [
        {
          growth: "G23T m",
          play: [
            "Prey on the Builders",
            "Terrifying Chase"
          ],
          do: "Save an animal and a plant card for turn 2."
        },
        {
          growth: "G23T m",
          play: [
            "Too Near the Jungle",
            "Teeth Gleam from Darkness"
          ],
          do: "Full Hunt."
        },
        {
          growth: "G12B m",
          play: [],
          do: "One plant and one animal card keep the Hunt on."
        },
        {
          growth: "G24B",
          play: [],
          do: "Third play."
        },
        {
          growth: "G24B",
          play: [],
          do: ""
        }
      ]
    },
    {
      id: "sharp-fangs-behind-the-leaves-beasts-every-turn",
      spirit: "sharp-fangs-behind-the-leaves",
      name: "Beasts every turn",
      lean: "bottom",
      draft: "minor",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/fangs-opening4/",
      idea: "Reclaim early and often, so Teeth Gleam adds a beast each turn.",
      turns: [
        {
          growth: "G24T",
          play: [
            "Too Near the Jungle",
            "Teeth Gleam from Darkness"
          ],
          do: "Hunt on turn 1."
        },
        {
          growth: "G12B m",
          play: [
            "Too Near the Jungle",
            "Teeth Gleam from Darkness"
          ],
          do: "The same again."
        },
        {
          growth: "G12B m",
          play: [
            "Too Near the Jungle",
            "Teeth Gleam from Darkness"
          ],
          do: "Third play for a new card."
        },
        {
          growth: "G24B",
          play: [],
          do: "Refill energy."
        },
        {
          growth: "G12B m",
          play: [],
          do: ""
        },
        {
          growth: "G24B",
          play: [],
          do: ""
        }
      ]
    },
    {
      id: "keeper-of-the-forbidden-wilds-two-suns-then-towering-wrath",
      spirit: "keeper-of-the-forbidden-wilds",
      name: "Two suns, then Towering Wrath",
      lean: "mixed",
      draft: "minor",
      origin: "notes",
      idea: "Put a wilds where you want to grow next, then empty a land with Towering Wrath on turn 3. Dahan do the early countering.",
      turns: [
        {
          growth: "G23T m",
          play: [
            "Boon of Growing Power"
          ],
          do: "Aim for two sun and one plant. Save two energy."
        },
        {
          growth: "G34T m",
          play: [
            "Sacrosanct Wilderness"
          ],
          do: "A free sun card as well, if you drafted one. The innate keeps placing wilds."
        },
        {
          growth: "G34BB m",
          play: [
            "Towering Wrath",
            "Regrow from Roots"
          ],
          do: "Wrath, a cheap plant and fire minor and a plant card. If energy is short, place from the top."
        },
        {
          growth: "G13B",
          play: [],
          do: "Reclaim and do it again."
        }
      ],
      then: "Free cards with sun, plant and fire. Four plays is the goal.",
      trust: 3,
      gain: 18,
      style: true
    },
    {
      id: "serpent-slumbering-beneath-the-island-wake-slowly-spend-big",
      spirit: "serpent-slumbering-beneath-the-island",
      name: "Wake slowly, spend big",
      lean: "mixed",
      draft: "major",
      origin: "notes",
      idea: "Only a few presence may be out until Absorb Essence raises the limit. Gifts give elements, Aegis holds the line, then one big major.",
      turns: [
        {
          growth: "G24B m",
          play: [
            "Gift of the Primordial Deeps"
          ],
          do: "Plant with earth or water, or moon and fire with earth."
        },
        {
          growth: "G24B m",
          play: [
            "Absorb Essence",
            "Elemental Aegis"
          ],
          do: "The slow innate hits one town. Stack Dahan in the defended land."
        },
        {
          growth: "G34T",
          play: [
            "Gift of Flowing Power"
          ],
          do: "Bank energy. Spread towards the land for the major."
        },
        {
          growth: "G24T M",
          play: [],
          do: "Forget the weakest minor and play the major."
        }
      ],
      then: "Reclaim next. Against England save four energy on turn 2 for a bigger major on turn 3.",
      trust: 2,
      gain: 15,
      style: true
    },
    {
      id: "vengeance-as-a-burning-plague-lose-a-little-hit-a-lot",
      spirit: "vengeance-as-a-burning-plague",
      name: "Lose a little, hit a lot",
      lean: "mixed",
      draft: "minor",
      origin: "draft",
      idea: "Blighted lands take more damage and you want to be next to them. Stop only the ravages that would cascade.",
      turns: [
        {
          growth: "G2TB",
          play: [
            "Strike Low with Sudden Fevers",
            "Fiery Vengeance"
          ],
          do: "Skip the worst ravage."
        },
        {
          growth: "G3B m",
          play: [
            "Fetid Breath Spreads Infection",
            "Plaguebearers"
          ],
          do: "Disease on the land that builds next."
        },
        {
          growth: "G1 m",
          play: [
            "Strike Low with Sudden Fevers",
            "Fiery Vengeance"
          ],
          do: "Fire and animal cards."
        },
        {
          growth: "G2TB",
          play: [],
          do: "Three plays. Both innates come from fire and animal."
        }
      ],
      then: "Fire from the bottom, animal from the top, and keep blight off lands with Dahan."
    },
    {
      id: "volcano-looming-high-build-the-peak-then-erupt",
      spirit: "volcano-looming-high",
      name: "Build the peak, then erupt",
      lean: "bottom",
      draft: "minor",
      origin: "notes",
      idea: "Presence piles up on the mountain. The eruption is worth more the longer you wait, but do not wait past turn 4.",
      turns: [
        {
          growth: "G2TB",
          play: [
            "Rain of Ash"
          ],
          do: "Fear and a push out of the range you need."
        },
        {
          growth: "G3B m",
          play: [
            "Lava Flows",
            "Exaltation of Molten Stone"
          ],
          do: "Badlands next to the peak. Leave Bombardment in hand."
        },
        {
          growth: "G3B m",
          play: [
            "Pyroclastic Bombardment"
          ],
          do: "With badlands in place this clears a land. Add a fire and earth minor."
        },
        {
          growth: "G1 M",
          play: [],
          do: "Take a major and forget Rain of Ash."
        }
      ],
      then: "Then growth 3 and 2 in turn. Collapse when the eruption empties two lands.",
      trust: 4,
      gain: 18
    },
    {
      id: "shifting-memory-of-ages-elements-in-the-bank",
      spirit: "shifting-memory-of-ages",
      name: "Elements in the bank",
      lean: "mixed",
      draft: "major",
      origin: "draft",
      idea: "Cheap early turns to store elements, then majors at full threshold.",
      turns: [
        {
          growth: "G3B",
          play: [
            "Study the Invaders' Fears",
            "Elemental Teachings"
          ],
          do: "Fear and one stored element."
        },
        {
          growth: "G2B m",
          play: [
            "Share Secrets of Survival",
            "Boon of Ancient Memories"
          ],
          do: "Keep Dahan alive; another card."
        },
        {
          growth: "G1",
          play: [
            "Study the Invaders' Fears",
            "Elemental Teachings"
          ],
          do: "Reclaim."
        },
        {
          growth: "G4",
          play: [],
          do: "Nine energy. Next turn take a major and spend the stored elements on it."
        }
      ],
      then: "Defend with the Tactics innate until the majors arrive.",
      trust: 1,
      gain: 21,
      style: true
    },
    {
      id: "stones-unyielding-defiance-straight-top",
      spirit: "stones-unyielding-defiance",
      name: "Straight top",
      lean: "top",
      draft: "mixed",
      origin: "notes",
      idea: "The top track gives plays and minors as well as energy, so there is no reason to go down early.",
      turns: [
        {
          growth: "G3T m",
          play: [
            "Plows Shatter on Rocky Ground"
          ],
          do: "Break a town. Plows is the card to forget once you take a major."
        },
        {
          growth: "G3T M",
          play: [
            "Jagged Shards Push from the Earth"
          ],
          do: "The track adds a minor too. Badlands where you will defend."
        },
        {
          growth: "G1T",
          play: [
            "Stubborn Solidity",
            "Jagged Shards Push from the Earth"
          ],
          do: "Four earth holds a land by itself."
        },
        {
          growth: "G3T M",
          play: [],
          do: "Second major."
        }
      ],
      then: "Mostly reclaim growth afterwards. Take growth 3 only to reach a far land or for another major.",
      trust: 4,
      gain: 7
    },
    {
      id: "fractured-days-split-the-sky-time-first",
      spirit: "fractured-days-split-the-sky",
      name: "Time first",
      lean: "mixed",
      draft: "major",
      origin: "draft",
      idea: "Each presence you keep out of play is Time. Stop the worst land each turn and wait for the major.",
      turns: [
        {
          growth: "G2T m",
          play: [
            "Absolute Stasis"
          ],
          do: "Freeze the land that would build a city."
        },
        {
          growth: "G2T m",
          play: [
            "Pour Time Sideways"
          ],
          do: "Skip two actions if you have three Time. Otherwise Blur the Arc of Years on a Dahan land."
        },
        {
          growth: "G3B m",
          play: [
            "The Past Returns Again",
            "Blur the Arc of Years"
          ],
          do: "Two extra plays this turn."
        },
        {
          growth: "G1",
          play: [],
          do: "Reclaim and refill Time."
        }
      ],
      then: "Growth 2 twice, then 2 or 3 by need. Take a major once Slip the Flow of Time is on every turn."
    },
    {
      id: "starlight-seeks-its-form-pick-a-colour-early",
      spirit: "starlight-seeks-its-form",
      name: "Pick a colour early",
      lean: "mixed",
      draft: "mixed",
      origin: "draft",
      idea: "The first three cards decide which innate you open. Do not split over more than two elements.",
      turns: [
        {
          growth: "G235T",
          play: [
            "Peace of the Nighttime Sky",
            "Boon of Reimagining"
          ],
          do: "Skip one early ravage and take two cards."
        },
        {
          growth: "G235B",
          play: [
            "Shape the Self Anew",
            "Gather the Scattered Light of Stars"
          ],
          do: "Another card and your moon cards back."
        },
        {
          growth: "G256B",
          play: [
            "Boon of Reimagining"
          ],
          do: "Open the innate that matches your new cards."
        },
        {
          growth: "G257T",
          play: [],
          do: "Reclaim everything."
        }
      ],
      then: "Forget the moon cards one by one. With energy to spare, go for a major."
    },
    {
      id: "lure-of-the-deep-wilderness-plan-a-element-then-energy",
      spirit: "lure-of-the-deep-wilderness",
      name: "Plan A: element, then energy",
      lean: "mixed",
      draft: "mixed",
      origin: "notes",
      idea: "Pull everything inland and break it there. Take the element growth about every second turn.",
      turns: [
        {
          growth: "G2|2B m",
          play: [
            "Gift of the Untamed Wild",
            "Perils of the Deepest Island"
          ],
          do: "Beasts and wilds where you want the crowd."
        },
        {
          growth: "G2|1T",
          play: [
            "Softly Beckon Ever Inward",
            "Swallowed by the Wilderness"
          ],
          do: "Gather a full land, then eat it."
        },
        {
          growth: "G2|2T m",
          play: [],
          do: "Moon from the track. Play two minors."
        },
        {
          growth: "G1|2 m",
          play: [
            "Perils of the Deepest Island",
            "Gift of the Untamed Wild"
          ],
          do: "Reclaim. Softly Beckon instead if you can pay."
        },
        {
          growth: "G2|1B",
          play: [],
          do: "Animal from the track and a full innate."
        },
        {
          growth: "G2|2B M",
          play: [],
          do: "Three plays and a major."
        }
      ],
      then: "Coast is out of reach, so leave it to Dahan or a friend.",
      trust: 3,
      gain: 20
    },
    {
      id: "lure-of-the-deep-wilderness-plan-b-energy-first",
      spirit: "lure-of-the-deep-wilderness",
      name: "Plan B: energy first",
      lean: "mixed",
      draft: "mixed",
      origin: "notes",
      idea: "Stops builds and ravages from turn 1, reaches the second level of Forsake Society on turn 2.",
      turns: [
        {
          growth: "G2|2T m",
          play: [
            "Softly Beckon Ever Inward"
          ],
          do: "Pull the builders into one land."
        },
        {
          growth: "G2|2B m",
          play: [
            "Perils of the Deepest Island",
            "Gift of the Untamed Wild"
          ],
          do: "Two plays."
        },
        {
          growth: "G2|1T",
          play: [
            "Swallowed by the Wilderness"
          ],
          do: "With a minor for moon or plant."
        },
        {
          growth: "G2|2T m",
          play: [],
          do: "Two minors, for plant or for moon and air."
        },
        {
          growth: "G1|1",
          play: [],
          do: "Reclaim with elements, or take a major here."
        }
      ],
      then: "Either open the third play, or stay on energy to the free reclaim. The second is usually better."
    },
    {
      id: "lure-of-the-deep-wilderness-full-bottom",
      spirit: "lure-of-the-deep-wilderness",
      name: "Full bottom",
      lean: "bottom",
      draft: "minor",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/lure-opening1/",
      idea: "Elements from growth turn on both innates early, plays do the rest.",
      turns: [
        {
          growth: "G2|2B m",
          play: [
            "Gift of the Untamed Wild",
            "Perils of the Deepest Island"
          ],
          do: "Both innates at level two if the minor is moon, air or plant."
        },
        {
          growth: "G2|1B",
          play: [
            "Softly Beckon Ever Inward",
            "Swallowed by the Wilderness"
          ],
          do: "Gather, then hit."
        },
        {
          growth: "G1|2 m",
          play: [],
          do: "Elements instead of the card when a city must go."
        },
        {
          growth: "G2|1B",
          play: [],
          do: "Third play."
        },
        {
          growth: "G1|2 m",
          play: [],
          do: ""
        },
        {
          growth: "G2|1B",
          play: [],
          do: "Fourth play."
        }
      ],
      then: "One element growth and one card growth in each two turns.",
      trust: 2,
      gain: 8
    },
    {
      id: "lure-of-the-deep-wilderness-early-major",
      spirit: "lure-of-the-deep-wilderness",
      name: "Early major",
      lean: "mixed",
      draft: "major",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/lure-opening2/",
      idea: "Take turns between the major and Softly Beckon.",
      turns: [
        {
          growth: "G2|1B",
          play: [
            "Gift of the Untamed Wild",
            "Perils of the Deepest Island"
          ],
          do: "Plant and moon from growth."
        },
        {
          growth: "G2|2T M",
          play: [
            "Softly Beckon Ever Inward",
            "Swallowed by the Wilderness"
          ],
          do: "A major that costs four or less. Forget Perils."
        },
        {
          growth: "G1|2 m",
          play: [
            "Gift of the Untamed Wild"
          ],
          do: "Play the major. Replace it if it is bad."
        },
        {
          growth: "G2|1B",
          play: [
            "Softly Beckon Ever Inward",
            "Swallowed by the Wilderness"
          ],
          do: ""
        },
        {
          growth: "G1|1",
          play: [],
          do: ""
        },
        {
          growth: "G2|2B m",
          play: [],
          do: "The major and two more cards."
        }
      ],
      trust: 2,
      gain: 12,
      style: true
    },
    {
      id: "many-minds-move-as-one-beasts-everywhere",
      spirit: "many-minds-move-as-one",
      name: "Beasts everywhere",
      lean: "bottom",
      draft: "minor",
      origin: "notes",
      idea: "Sacred sites count as beasts, so spreading in pairs is defence, fear and pushes at once.",
      turns: [
        {
          growth: "G2TB",
          play: [
            "Ever-Multiplying Swarm",
            "Boon of Swarming Bedevilment"
          ],
          do: "Two real beasts early."
        },
        {
          growth: "G2TT",
          play: [
            "Guide the Way on Feathered Wings",
            "Pursue with Scratches, Pecks, and Stings"
          ],
          do: "Guide moves beasts so that the innate hits."
        },
        {
          growth: "G2BB m",
          play: [
            "A Dreadful Tide of Scurrying Flesh"
          ],
          do: "Spend two energy for a card. Air and animal."
        },
        {
          growth: "G1 m",
          play: [],
          do: "Reclaim. Free cards that use beasts."
        }
      ],
      then: "Forget Swarm if you take a major. Decide between majors and minors around turn 5.",
      trust: 2,
      gain: 4,
      style: true
    },
    {
      id: "many-minds-move-as-one-major-version",
      spirit: "many-minds-move-as-one",
      name: "Major version",
      lean: "top",
      draft: "major",
      origin: "notes",
      idea: "For England, Scotland and Habsburg.",
      turns: [
        {
          growth: "G2TB",
          play: [
            "Ever-Multiplying Swarm",
            "Boon of Swarming Bedevilment"
          ],
          do: "Same start."
        },
        {
          growth: "G2TT",
          play: [
            "Guide the Way on Feathered Wings",
            "Pursue with Scratches, Pecks, and Stings"
          ],
          do: "Energy for the major."
        },
        {
          growth: "G1 M",
          play: [
            "Boon of Swarming Bedevilment"
          ],
          do: "First major. Forget Swarm."
        },
        {
          growth: "G2BB",
          play: [],
          do: "More plays, then a second major."
        }
      ],
      trust: 1,
      gain: 8,
      style: true
    },
    {
      id: "many-minds-move-as-one-full-bottom",
      spirit: "many-minds-move-as-one",
      name: "Full bottom",
      lean: "bottom",
      draft: "minor",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/mm-opening1/",
      idea: "Three plays on turn 2 with free cards. The starting hand carries both innates.",
      turns: [
        {
          growth: "G2TB",
          play: [
            "Ever-Multiplying Swarm",
            "Guide the Way on Feathered Wings"
          ],
          do: "Two more beasts."
        },
        {
          growth: "G2BB",
          play: [
            "Pursue with Scratches, Pecks, and Stings",
            "A Dreadful Tide of Scurrying Flesh",
            "Boon of Swarming Bedevilment"
          ],
          do: "The rest of the hand."
        },
        {
          growth: "G1 m",
          play: [],
          do: "Free air or animal card."
        },
        {
          growth: "G3B",
          play: [],
          do: ""
        },
        {
          growth: "G1 m",
          play: [],
          do: "Pay for a second minor."
        },
        {
          growth: "G2BB",
          play: [],
          do: "Five plays."
        }
      ]
    },
    {
      id: "many-minds-move-as-one-hybrid",
      spirit: "many-minds-move-as-one",
      name: "Hybrid",
      lean: "mixed",
      draft: "mixed",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/mm-opening2/",
      idea: "The same start, then the top track for a major around turn 5.",
      turns: [
        {
          growth: "G2TB",
          play: [
            "Ever-Multiplying Swarm",
            "Guide the Way on Feathered Wings"
          ],
          do: "Two more beasts."
        },
        {
          growth: "G2BB",
          play: [
            "Pursue with Scratches, Pecks, and Stings",
            "A Dreadful Tide of Scurrying Flesh",
            "Boon of Swarming Bedevilment"
          ],
          do: "The rest of the hand."
        },
        {
          growth: "G1 m",
          play: [],
          do: ""
        },
        {
          growth: "G3T",
          play: [],
          do: "Air from the track."
        },
        {
          growth: "G1 M",
          play: [],
          do: "Three plays still, with the major."
        },
        {
          growth: "G3T",
          play: [],
          do: ""
        }
      ]
    },
    {
      id: "downpour-drenches-the-world-water-water-water",
      spirit: "downpour-drenches-the-world",
      name: "Water, water, water",
      lean: "bottom",
      draft: "minor",
      origin: "guide",
      link: "https://docs.google.com/document/d/1rggttmXAr8BgWWf9RfS7csKmz9eAWopH271oU6FLBu4",
      idea: "Each pair of water repeats a land power, so one cheap card does the work of three.",
      turns: [
        {
          growth: "G2BB",
          play: [
            "Dark Skies Loose a Stinging Rain"
          ],
          do: "Repeat it. Scatter the explorers before they build."
        },
        {
          growth: "G3B m",
          play: [
            "Foundations Sink into Mud",
            "Unbearable Deluge"
          ],
          do: "Two plays. Foundations on your sacred site."
        },
        {
          growth: "G1 m",
          play: [
            "Dark Skies Loose a Stinging Rain",
            "Foundations Sink into Mud"
          ],
          do: "Back to full hand."
        },
        {
          growth: "G2TT",
          play: [],
          do: "Bottom only if you own seven cards, so the third play has a card to use."
        }
      ],
      then: "Loop growth 2 and growth 1. Discard Gift of Abundance to growth 2 first."
    },
    {
      id: "downpour-drenches-the-world-card-first",
      spirit: "downpour-drenches-the-world",
      name: "Card first",
      lean: "bottom",
      draft: "minor",
      origin: "guide",
      link: "https://docs.google.com/document/d/1rggttmXAr8BgWWf9RfS7csKmz9eAWopH271oU6FLBu4",
      idea: "Take the minor on turn 1 and the big rain on turn 2. For boards where the danger is the turn 2 ravage, not the turn 1 build.",
      turns: [
        {
          growth: "G3B m",
          play: [
            "Foundations Sink into Mud"
          ],
          do: "Or Gift of Abundance with a friend who can use it."
        },
        {
          growth: "G2BB",
          play: [
            "Dark Skies Loose a Stinging Rain",
            "Unbearable Deluge"
          ],
          do: "Repeats on both."
        },
        {
          growth: "G1 m",
          play: [
            "Foundations Sink into Mud",
            "Dark Skies Loose a Stinging Rain"
          ],
          do: "Loop from here."
        }
      ]
    },
    {
      id: "downpour-drenches-the-world-two-plays-then-top",
      spirit: "downpour-drenches-the-world",
      name: "Two plays, then top",
      lean: "mixed",
      draft: "minor",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/downpour-opening1/",
      idea: "Get the second play, then energy and water. Growth 2 as often as you can, because water is what repeats your cards.",
      turns: [
        {
          growth: "G3B m",
          play: [
            "Gift of Abundance"
          ],
          do: "Scales best. Another card if the board needs it."
        },
        {
          growth: "G2BB",
          play: [
            "Dark Skies Loose a Stinging Rain",
            "Unbearable Deluge"
          ],
          do: "Two plays."
        },
        {
          growth: "G1 m",
          play: [
            "Dark Skies Loose a Stinging Rain",
            "Foundations Sink into Mud"
          ],
          do: "Reclaim."
        },
        {
          growth: "G2TT",
          play: [],
          do: ""
        },
        {
          growth: "G1 m",
          play: [],
          do: ""
        },
        {
          growth: "G3T m",
          play: [],
          do: ""
        },
        {
          growth: "G2TT",
          play: [],
          do: ""
        },
        {
          growth: "G1 M",
          play: [],
          do: "First major. Before this, repeats are worth more."
        }
      ]
    },
    {
      id: "finder-of-paths-unseen-delay-then-one-big-major",
      spirit: "finder-of-paths-unseen",
      name: "Delay, then one big major",
      lean: "top",
      draft: "major",
      origin: "notes",
      idea: "You do not fight, you control. Push trouble out of the lands about to ravage, and let Dahan clear pieces for you. Killing with your own powers costs presence, so save that price for a major that ends the game.",
      turns: [
        {
          growth: "G3T m",
          play: [
            "A Circuitous and Wending Journey"
          ],
          do: "Presence in a land that will grow a city. Air and water minor."
        },
        {
          growth: "G3T M",
          play: [
            "Offer Passage Between Worlds"
          ],
          do: "Gather Dahan where a small ravage is due. They hit back for free. Look for a major that hits many lands."
        },
        {
          growth: "G4T",
          play: [
            "Aid from the Spirit-Speakers"
          ],
          do: "Save energy for the major. Empty the ravaging lands into one land that does not ravage next."
        },
        {
          growth: "G1 M",
          play: [],
          do: "Reclaim. Replace a weak major."
        },
        {
          growth: "G2B",
          play: [],
          do: "Spread, so an open way reaches every part of the island."
        }
      ],
      then: "Hold until the major can remove the last cities or towns at your terror level. Then pay the presence and finish.",
      trust: 1,
      gain: 20,
      style: true
    },
    {
      id: "finder-of-paths-unseen-top-and-one-early-major",
      spirit: "finder-of-paths-unseen",
      name: "Top, and one early major",
      lean: "top",
      draft: "major",
      origin: "notes",
      idea: "You move the board instead of fighting it. Get all Dahan together, never leave a crowd on the coast, take a major soon.",
      turns: [
        {
          growth: "G3T m",
          play: [
            "A Circuitous and Wending Journey"
          ],
          do: "Presence in a land that will grow a city. Air and water minor."
        },
        {
          growth: "G2T",
          play: [
            "Offer Passage Between Worlds",
            "Traveler's Boon"
          ],
          do: "Dahan into one land."
        },
        {
          growth: "G2B",
          play: [
            "Ways of Shore and Heartland",
            "Paths Tied by Nature"
          ],
          do: "Reach every kind of land."
        },
        {
          growth: "G3T M",
          play: [],
          do: "Take a major and forget Journey."
        }
      ],
      then: "Top, top, bottom, then whatever pays for the major.",
      trust: 1,
      gain: 20,
      style: true
    },
    {
      id: "devouring-teeth-lurk-underfoot-bite-one-land-a-turn",
      spirit: "devouring-teeth-lurk-underfoot",
      name: "Bite one land a turn",
      lean: "mixed",
      draft: "minor",
      origin: "draft",
      idea: "Big damage in the land you stand in. Move to where the ravage will be.",
      turns: [
        {
          growth: "G3B",
          play: [
            "Ferocious Rampage",
            "Mark Territory with Scars and Teeth"
          ],
          do: "Clear one land, defend another."
        },
        {
          growth: "G2B m",
          play: [
            "Herd Towards the Lurking Maw",
            "Gift of Furious Might"
          ],
          do: "Gather a town and bite it with the innate."
        },
        {
          growth: "G1T",
          play: [
            "Ferocious Rampage",
            "Herd Towards the Lurking Maw"
          ],
          do: "Reclaim."
        },
        {
          growth: "G3B",
          play: [],
          do: "Fire and animal from the bottom make the innate kill cities."
        }
      ],
      then: "Alternate reclaim with growth 3."
    },
    {
      id: "eyes-watch-from-the-trees-defend-and-let-the-dahan-work",
      spirit: "eyes-watch-from-the-trees",
      name: "Defend and let the Dahan work",
      lean: "bottom",
      draft: "minor",
      origin: "draft",
      idea: "Stand with the Dahan, defend everywhere, collect fear.",
      turns: [
        {
          growth: "G2BB",
          play: [
            "Whispered Guidance Through the Night",
            "Mysterious Abductions"
          ],
          do: "Gather Dahan where the ravage lands."
        },
        {
          growth: "G3B m",
          play: [
            "Boon of Watchful Guarding",
            "Eerie Noises and Moving Trees"
          ],
          do: "Third play. Moon and plant minors."
        },
        {
          growth: "G1 m",
          play: [
            "Whispered Guidance Through the Night",
            "Mysterious Abductions"
          ],
          do: "Reclaim."
        },
        {
          growth: "G2TT",
          play: [],
          do: "Income, then a steady cycle."
        }
      ],
      then: "Growth 3 until the innate reaches its third level."
    },
    {
      id: "fathomless-mud-of-the-swamp-mud-slows-every-build",
      spirit: "fathomless-mud-of-the-swamp",
      name: "Mud slows every build",
      lean: "mixed",
      draft: "minor",
      origin: "draft",
      idea: "Mud lands never build past what they have. Cover the lands next on the build row.",
      turns: [
        {
          growth: "G2TB",
          play: [
            "Foul Vapors and Fetid Muck",
            "Open Shifting Waterways"
          ],
          do: "Gather Dahan and push explorers."
        },
        {
          growth: "G3B m",
          play: [
            "Intractable Thickets and Thorns",
            "Exaltation of Tangled Growth"
          ],
          do: "Defend the crowd."
        },
        {
          growth: "G1T m",
          play: [
            "Foul Vapors and Fetid Muck",
            "Open Shifting Waterways"
          ],
          do: "Reclaim. Water and earth for the big Mire."
        },
        {
          growth: "G2BB",
          play: [],
          do: "Three plays from here."
        }
      ],
      trust: 1,
      gain: 11
    },
    {
      id: "rising-heat-of-stone-and-sand-three-plays-by-turn-2",
      spirit: "rising-heat-of-stone-and-sand",
      name: "Three plays by turn 2",
      lean: "bottom",
      draft: "minor",
      origin: "draft",
      idea: "Heat weakens Invaders around you, so small damage kills. Fire and earth on cheap cards.",
      turns: [
        {
          growth: "G2BB",
          play: [
            "Gift of Searing Heat",
            "Stinging Sandstorm"
          ],
          do: "One land cleared by the innate."
        },
        {
          growth: "G3B m",
          play: [
            "Sweltering Exhaustion",
            "Call on Herders for Aid"
          ],
          do: "Skip the worst ravage or build."
        },
        {
          growth: "G1 m",
          play: [
            "Gift of Searing Heat",
            "Stinging Sandstorm"
          ],
          do: "Reclaim."
        },
        {
          growth: "G2BT",
          play: [],
          do: "Four plays and earth from the top."
        }
      ],
      trust: 2,
      gain: 6
    },
    {
      id: "sun-bright-whirlwind-blow-it-all-away",
      spirit: "sun-bright-whirlwind",
      name: "Blow it all away",
      lean: "bottom",
      draft: "minor",
      origin: "draft",
      idea: "Four energy from growth pays for the first two turns. Push into lands where Dahan or friends finish the job.",
      turns: [
        {
          growth: "G2B",
          play: [
            "Tempest of Leaves and Branches",
            "Scatter to the Winds"
          ],
          do: "Hit the fullest land, scatter the next."
        },
        {
          growth: "G3B m",
          play: [
            "Gift of the Sunlit Air",
            "Gift of Wind-Sped Steps"
          ],
          do: "Three plays with the new card, one of them fast."
        },
        {
          growth: "G1 m",
          play: [
            "Tempest of Leaves and Branches",
            "Gift of the Sunlit Air"
          ],
          do: "Reclaim. Sun and air only."
        },
        {
          growth: "G2B",
          play: [],
          do: "Air from the bottom track, innate every turn."
        }
      ]
    },
    {
      id: "breath-of-darkness-down-your-spine-hunt-with-the-incarna",
      spirit: "breath-of-darkness-down-your-spine",
      name: "Hunt with the incarna",
      lean: "bottom",
      draft: "minor",
      origin: "draft",
      idea: "Isolated Invaders vanish. Walk to a land with one piece, take it, move on.",
      turns: [
        {
          growth: "G3B",
          play: [
            "Emerge from the Dread Night Wind",
            "Swallowed by the Endless Dark"
          ],
          do: "Take two pieces on turn 1."
        },
        {
          growth: "G2B m",
          play: [
            "Terror of the Hunted",
            "Reach from the Infinite Darkness"
          ],
          do: "Third play. Moon and air."
        },
        {
          growth: "G1 m",
          play: [
            "Swallowed by the Endless Dark",
            "Reach from the Infinite Darkness"
          ],
          do: "Reclaim."
        },
        {
          growth: "G3T",
          play: [],
          do: "Moon innate each turn. Then empower."
        }
      ]
    },
    {
      id: "dances-up-earthquakes-spread-then-shake",
      spirit: "dances-up-earthquakes",
      name: "Spread, then shake",
      lean: "mixed",
      draft: "major",
      origin: "notes",
      idea: "Spread wide without sacred sites. Set the expensive cards aside early, so they land together. Draft at least one fire and one earth.",
      turns: [
        {
          growth: "G3T m",
          play: [
            "Rumblings Portend a Greater Quake",
            "Inspire a Winding Dance"
          ],
          do: "At the table, set the three-cost cards to arrive later."
        },
        {
          growth: "G3T m",
          play: [
            "Radiating Tremors"
          ],
          do: "Hit the land with the most quakes."
        },
        {
          growth: "G3B M",
          play: [
            "Exaltation of Echoed Steps"
          ],
          do: "Forget a used card for the major."
        },
        {
          growth: "G2 m",
          play: [],
          do: "Reclaim. The delayed cards land with the innate."
        }
      ],
      then: "The simulator plays cards at once and cannot set them aside, so it plays this spirit worse than you will."
    },
    {
      id: "hearth-vigil-strong-dahan-homes",
      spirit: "hearth-vigil",
      name: "Strong Dahan homes",
      lean: "mixed",
      draft: "minor",
      origin: "draft",
      idea: "Your Dahan are the defence and the attack. Pick two homes and keep them full.",
      turns: [
        {
          growth: "G3B",
          play: [
            "Call to Vigilance",
            "Coordinated Raid"
          ],
          do: "Push the ravage away from the homes."
        },
        {
          growth: "G2T m",
          play: [
            "Favors of Story and Season",
            "Surrounded by the Dahan"
          ],
          do: "Three Dahan together. Reclaim one card."
        },
        {
          growth: "G1T",
          play: [
            "Call to Vigilance",
            "Coordinated Raid"
          ],
          do: "Sun from the top."
        },
        {
          growth: "G2B m",
          play: [],
          do: "Three plays, warn every turn."
        }
      ]
    },
    {
      id: "relentless-gaze-of-the-sun-stack-and-repeat",
      spirit: "relentless-gaze-of-the-sun",
      name: "Stack and repeat",
      lean: "top",
      draft: "mixed",
      origin: "draft",
      idea: "Three presence in one land lets you repeat a card for energy. Pick one land and burn it down.",
      turns: [
        {
          growth: "G3TT",
          play: [
            "Unbearable Gaze"
          ],
          do: "Repeat it with what is left."
        },
        {
          growth: "G3TT",
          play: [
            "Wither Bodies, Scar Stones"
          ],
          do: "Badlands, then more of the same."
        },
        {
          growth: "G2BB M",
          play: [
            "Focus the Sun's Rays"
          ],
          do: "A cheap major repeats best."
        },
        {
          growth: "G1BB",
          play: [],
          do: "Two cards a turn from here."
        }
      ]
    },
    {
      id: "towering-roots-of-the-jungle-mixed-standard",
      spirit: "towering-roots-of-the-jungle",
      name: "Mixed standard",
      lean: "mixed",
      draft: "mixed",
      origin: "notes",
      idea: "Vitality keeps the blight off. Bottom first, one top for the money, then by need.",
      turns: [
        {
          growth: "G3B m",
          play: [
            "Blooming of the Rocks and Trees",
            "Boon of Resilient Power"
          ],
          do: "Any card with moon and plant works as the second."
        },
        {
          growth: "G3T m",
          play: [
            "Entwine the Fates of All"
          ],
          do: "Second innate, with whatever fits."
        },
        {
          growth: "G3B m",
          play: [
            "Radiant and Hallowed Grove"
          ],
          do: "Or growth 1 if your hand is empty."
        },
        {
          growth: "G1B",
          play: [
            "Blooming of the Rocks and Trees",
            "Boon of Resilient Power"
          ],
          do: "Third play."
        },
        {
          growth: "G3T m",
          play: [],
          do: "Then growth 1 or 3 on top."
        }
      ],
      then: "Move the incarna to the next land that ravages, every turn."
    },
    {
      id: "wandering-voice-keens-delirium-strife-by-foot",
      spirit: "wandering-voice-keens-delirium",
      name: "Strife by foot",
      lean: "mixed",
      draft: "minor",
      origin: "draft",
      idea: "Strife makes ravages miss. Walk the incarna through the crowded lands.",
      turns: [
        {
          growth: "G2TB",
          play: [
            "Twist Perceptions",
            "Exhale Confusion and Delirium"
          ],
          do: "Strife first, then the fear for it."
        },
        {
          growth: "G3B m",
          play: [
            "Frightful Keening",
            "Turmoil's Touch"
          ],
          do: "Air and sun minors."
        },
        {
          growth: "G1",
          play: [
            "Twist Perceptions",
            "Exhale Confusion and Delirium"
          ],
          do: "Reclaim."
        },
        {
          growth: "G2BT",
          play: [],
          do: "Three plays and Mind-Shattering Song."
        }
      ]
    },
    {
      id: "wounded-waters-bleeding-heal-first",
      spirit: "wounded-waters-bleeding",
      name: "Heal first",
      lean: "mixed",
      draft: "minor",
      origin: "draft",
      idea: "You start hurt and pay presence early. Choose water or animal by turn 3 and draft for that side.",
      turns: [
        {
          growth: "G3T",
          play: [
            "Blood Water and Bloodlust",
            "Wrack with Pain and Grief"
          ],
          do: "Three energy, beasts and disease on the coast."
        },
        {
          growth: "G2T m",
          play: [
            "Draw to the Water's Edge"
          ],
          do: "Pull towns together."
        },
        {
          growth: "G1 m",
          play: [
            "Wrack with Pain and Grief"
          ],
          do: "Reclaim."
        },
        {
          growth: "G3B",
          play: [],
          do: "Second play and a reclaim from the track."
        }
      ],
      then: "After turn 4 growth stops costing presence. Spread then."
    },
    {
      id: "shadows-flicker-like-flame-three-times-bottom",
      spirit: "shadows-flicker-like-flame",
      name: "Three times bottom",
      lean: "bottom",
      draft: "minor",
      origin: "guide",
      link: "https://steamah.com/spirit-island-spirit-guides-winning-with-every-spirit/",
      idea: "Growth 3 pays for the turn and opens plays, one presence at a time. Fear and small removals, no rush.",
      turns: [
        {
          growth: "G3B",
          play: [
            "Crops Wither and Fade"
          ],
          do: "Shrink the piece that would build a city."
        },
        {
          growth: "G3B",
          play: [
            "Mantle of Dread",
            "Favors Called Due"
          ],
          do: "Two plays. Bank what is left."
        },
        {
          growth: "G1 m",
          play: [
            "Concealing Shadows",
            "Crops Wither and Fade"
          ],
          do: "Moon and fire minors for the innate."
        },
        {
          growth: "G3B",
          play: [],
          do: "Third play."
        },
        {
          growth: "G1 m",
          play: [],
          do: "A major here if energy allows."
        }
      ],
      then: "Favors Called Due with Concealing Shadows handles a full land: the Dahan survive and the fear is large."
    },
    {
      id: "heart-of-the-wildfire-full-bottom-spread-early",
      spirit: "heart-of-the-wildfire",
      name: "Full bottom, spread early",
      lean: "bottom",
      draft: "mixed",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/wildfire-opening1/",
      idea: "Placing presence is one of your attacks, so order growth by where the burn is needed. Expect the blight card to flip.",
      turns: [
        {
          growth: "G3B",
          play: [
            "Asphyxiating Smoke"
          ],
          do: "Break a town."
        },
        {
          growth: "G2T m",
          play: [
            "Threatening Flames"
          ],
          do: "Clear a land by pushing the town that is left."
        },
        {
          growth: "G3B",
          play: [
            "Flame's Fury",
            "Flash-Fires"
          ],
          do: "Two plays. A minor can replace Flash-Fires."
        },
        {
          growth: "G1 m",
          play: [],
          do: "Or take a major and forget Flash-Fires."
        },
        {
          growth: "G3B",
          play: [],
          do: "Keep to growth 3 when you do not need cards back."
        }
      ],
      then: "Swap turns 1 and 2 if a fast push solves the first land better. Delay the reclaim: skip card plays you do not need. After the first presence, leave the top track alone. Blight removal beats good elements."
    },
    {
      id: "heart-of-the-wildfire-gain-first",
      spirit: "heart-of-the-wildfire",
      name: "Gain first",
      lean: "bottom",
      draft: "mixed",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/wildfire-opening1/",
      idea: "A card on turn 1, and the second play a turn later. Better when the first ravage is not urgent.",
      turns: [
        {
          growth: "G2B m",
          play: [
            "Flame's Fury"
          ],
          do: "The burn and Firestorm together clear a land."
        },
        {
          growth: "G3B",
          play: [
            "Asphyxiating Smoke",
            "Flash-Fires"
          ],
          do: "Both slow cards on the same land."
        },
        {
          growth: "G2B m",
          play: [
            "Threatening Flames"
          ],
          do: "Third play for the two minors."
        },
        {
          growth: "G1 m",
          play: [],
          do: "Or a major for Flash-Fires."
        }
      ]
    },
    {
      id: "heart-of-the-wildfire-early-major",
      spirit: "heart-of-the-wildfire",
      name: "Early major",
      lean: "mixed",
      draft: "major",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/wildfire-opening2/",
      idea: "A gamble for tough buildings, such as England. Flash-Fires goes on turn 1.",
      turns: [
        {
          growth: "G2B M",
          play: [
            "Threatening Flames"
          ],
          do: "Take a major and forget Flash-Fires."
        },
        {
          growth: "G3T",
          play: [],
          do: "Play the major, or Asphyxiating Smoke if it is too expensive."
        },
        {
          growth: "G2B m",
          play: [
            "Flame's Fury"
          ],
          do: "Replace a bad major here."
        },
        {
          growth: "G1 m",
          play: [],
          do: "Two plays."
        },
        {
          growth: "G3B",
          play: [],
          do: "Three plays."
        }
      ]
    },
    {
      id: "grinning-trickster-stirs-up-trouble-bottom-track",
      spirit: "grinning-trickster-stirs-up-trouble",
      name: "Bottom track",
      lean: "bottom",
      draft: "minor",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/trickster-opening2/",
      idea: "Turn on Let's See What Happens every turn: it pays for itself. Free cards with moon, fire and air.",
      turns: [
        {
          growth: "G23B m",
          play: [
            "Impersonate Authority",
            "Incite the Mob"
          ],
          do: "Or a free minor with Arson."
        },
        {
          growth: "G24B",
          play: [],
          do: "Three plays."
        },
        {
          growth: "G12B",
          play: [
            "Impersonate Authority",
            "Incite the Mob"
          ],
          do: "Keep both cards for the whole game."
        },
        {
          growth: "G23T m",
          play: [],
          do: ""
        },
        {
          growth: "G12B",
          play: [],
          do: "Four plays, then reclaim every turn."
        }
      ],
      then: "The hand should cost three energy at most."
    },
    {
      id: "grinning-trickster-stirs-up-trouble-hybrid-with-energy",
      spirit: "grinning-trickster-stirs-up-trouble",
      name: "Hybrid with energy",
      lean: "mixed",
      draft: "minor",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/trickster-opening1/",
      idea: "Moon from the top track makes the innate reliable and leaves energy for strife.",
      turns: [
        {
          growth: "G23T m",
          play: [
            "Impersonate Authority",
            "Overenthusiastic Arson"
          ],
          do: "With the new minor if it is free."
        },
        {
          growth: "G23T m",
          play: [
            "Incite the Mob"
          ],
          do: "Innate at level two."
        },
        {
          growth: "G12B",
          play: [
            "Impersonate Authority",
            "Incite the Mob"
          ],
          do: "Reclaim."
        },
        {
          growth: "G24B",
          play: [],
          do: "Three plays."
        },
        {
          growth: "G12B",
          play: [],
          do: ""
        },
        {
          growth: "G23B m",
          play: [],
          do: "Four plays. A major fits here."
        }
      ],
      trust: 3,
      gain: 34,
      style: true
    },
    {
      id: "shroud-of-silent-mist-reclaim-on-turn-2",
      spirit: "shroud-of-silent-mist",
      name: "Reclaim on turn 2",
      lean: "bottom",
      draft: "minor",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/mist-opening1/",
      idea: "Both innates on turn 1, and two cards every turn after it. Aim for three lands with wounded Invaders by turn 3: that pays you.",
      turns: [
        {
          growth: "G2TB",
          play: [
            "The Fog Closes In",
            "Flowing and Silent Forms Dart By"
          ],
          do: "Two lands with wounded Invaders."
        },
        {
          growth: "G1 m",
          play: [
            "Unnerving Pall",
            "Flowing and Silent Forms Dart By"
          ],
          do: "A third wounded land, with help from Dahan."
        },
        {
          growth: "G3B m",
          play: [],
          do: "Two plays."
        },
        {
          growth: "G2BB",
          play: [],
          do: ""
        },
        {
          growth: "G1 m",
          play: [],
          do: "Three plays."
        },
        {
          growth: "G2BB",
          play: [],
          do: ""
        }
      ]
    },
    {
      id: "shroud-of-silent-mist-greedy-bottom",
      spirit: "shroud-of-silent-mist",
      name: "Greedy bottom",
      lean: "bottom",
      draft: "minor",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/mist-opening2/",
      idea: "Weaker turns 2 and 3 for three plays from turn 4.",
      turns: [
        {
          growth: "G2TB",
          play: [
            "The Fog Closes In",
            "Flowing and Silent Forms Dart By"
          ],
          do: "Two lands with wounded Invaders."
        },
        {
          growth: "G3B m",
          play: [
            "Unnerving Pall"
          ],
          do: "A free minor too, if you have one."
        },
        {
          growth: "G2BB",
          play: [],
          do: "Dissolving Vapors if you can pay, else reclaim now."
        },
        {
          growth: "G1 m",
          play: [],
          do: "Three plays."
        },
        {
          growth: "G2BB",
          play: [],
          do: "Four plays."
        }
      ]
    },
    {
      id: "ember-eyed-behemoth-hybrid",
      spirit: "ember-eyed-behemoth",
      name: "Hybrid",
      lean: "mixed",
      draft: "mixed",
      origin: "guide",
      link: "https://latentoctopus.github.io/guide/behemoth-opening1/",
      idea: "Energy growth first, so you can stomp and play a real card on turn 1.",
      turns: [
        {
          growth: "G3B m",
          play: [
            "Surging Lahar",
            "Exaltation of Grasping Roots"
          ],
          do: "Early badlands help every later hit. Blazing Intimidation if Lahar has no target."
        },
        {
          growth: "G2T",
          play: [
            "Terrifying Rampage"
          ],
          do: "Innate at its first level or better."
        },
        {
          growth: "G1 m",
          play: [],
          do: "At the table, take the growth that empowers the incarna here."
        },
        {
          growth: "G2BB",
          play: [],
          do: "Third play."
        },
        {
          growth: "G1 M",
          play: [],
          do: ""
        }
      ],
      trust: 1,
      gain: 7
    }
  ];

  // web/data/weights.json
  var weights_default = { explorer: 18, town: 77, city: 121, dahan: 25, blight: 221, fear: 90, presence: 26, sacred: 56, energy: 23, plays: 115, element: 10, card: 173, reach: 78, next: 39, hold: 9, build: 144, slow: 76, cost: 10, reveal: 148, income: 14, tempo: 91, dry: 13, lost: 48, edge: 9, later: 41, strike: 92, threat: 8, token: 48, horizon: 4, think: 3, foresee: 0, solo: { "lightnings-swift-strike": 0.98, "river-surges-in-sunlight": 0.93, "shadows-flicker-like-flame": 0.91, "vital-strength-of-the-earth": 0.86, thunderspeaker: 0.55, "a-spread-of-rampant-green": 0.92, "oceans-hungry-grasp": 0.87, "bringer-of-dreams-and-nightmares": 0.82, "sharp-fangs-behind-the-leaves": 0.6, "keeper-of-the-forbidden-wilds": 0.9, "heart-of-the-wildfire": 0.37, "serpent-slumbering-beneath-the-island": 0.97, "vengeance-as-a-burning-plague": 0.6, "volcano-looming-high": 0.86, "shifting-memory-of-ages": 0.52, "stones-unyielding-defiance": 0.81, "fractured-days-split-the-sky": 0.12, "starlight-seeks-its-form": 1, "grinning-trickster-stirs-up-trouble": 0.94, "lure-of-the-deep-wilderness": 0.85, "many-minds-move-as-one": 0.31, "shroud-of-silent-mist": 0.24, "downpour-drenches-the-world": 0.65, "finder-of-paths-unseen": 0.21, "devouring-teeth-lurk-underfoot": 0.97, "eyes-watch-from-the-trees": 1, "fathomless-mud-of-the-swamp": 1, "rising-heat-of-stone-and-sand": 1, "sun-bright-whirlwind": 0.98, "breath-of-darkness-down-your-spine": 0.93, "dances-up-earthquakes": 0.46, "ember-eyed-behemoth": 0.94, "hearth-vigil": 0.96, "relentless-gaze-of-the-sun": 0.63, "towering-roots-of-the-jungle": 0.71, "wandering-voice-keens-delirium": 0.96, "wounded-waters-bleeding": 0.89 } };

  // web/engine.wasm
  var engine_default = __toBinary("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AmoiAqwgAVoNMSAAIAJBAnRqKAIAIgJBAEogByACayICIAdIRw0yIAKsQvgAfiIGQiCIpyAGpyICQR91Rw0zIAJBAEggAyACaiIHIANIRw00IAVBC2oiAiAFSA01AkAgBEELaiIFIARODQAgACABIAIQgwEaQbCqjNsHQZ0BEAgACyACrCABWg07IAWsIAFaDTYgACAFQQJ0aigCACIEQQBKIAAgAkECdGooAgAiAyAEayIEIANIRw03IASsQhR+IgZCIIinIAanIgRBH3VHDTggBEEASCAHIARqIgggB0hzDTkgAkEBaiIEIAJIDTwgBKwgAVoNOyAFQQFqIgMgBUgNOiADrCABWg02IAAgA0ECdGooAgAiA0EASiAAIARBAnRqKAIAIgQgA2siAyAESHMNNyADrEIUfiIGQiCIpyAGpyIEQR91Rw04IARBAEggCCAEaiIHIAhIcw05IAJBAmoiBCACSA08IASsIAFaDTsgBUECaiIDIAVIDTogA6wgAVoNNiAAIANBAnRqKAIAIgNBAEogACAEQQJ0aigCACIEIANrIgMgBEhzDTcgA6xCFH4iBkIgiKcgBqciBEEfdUcNOCAEQQBIIAcgBGoiCCAHSHMNOSACQQNqIgQgAkgNPCAErCABWg07IAVBA2oiAyAFSA06IAOsIAFaDTYgACADQQJ0aigCACIDQQBKIAAgBEECdGooAgAiBCADayIDIARIcw03IAOsQhR+IgZCIIinIAanIgRBH3VHDTggBEEASCAIIARqIgcgCEhzDTkgAkEEaiIEIAJIDTwgBKwgAVoNOyAFQQRqIgMgBUgNOiADrCABWg02IAAgA0ECdGooAgAiA0EASiAAIARBAnRqKAIAIgQgA2siAyAESHMNNyADrEIUfiIGQiCIpyAGpyIEQR91Rw04IARBAEggByAEaiIIIAdIcw05IAJBBWoiBCACSA08IASsIAFaDTsgBUEFaiIDIAVIDTogA6wgAVoNNiAAIANBAnRqKAIAIgNBAEogACAEQQJ0aigCACIEIANrIgMgBEhzDTcgA6xCFH4iBkIgiKcgBqciBEEfdUcNOCAEQQBIIAggBGoiByAISHMNOSACQQZqIgQgAkgNPCAErCABWg07IAVBBmoiAyAFSA06IAOsIAFaDTYgACADQQJ0aigCACIDQQBKIAAgBEECdGooAgAiBCADayIDIARIcw03IAOsQhR+IgZCIIinIAanIgRBH3VHDTggBEEASCAHIARqIgMgB0hzDTkgAkEHaiIEIAJIDTwgBKwgAVoNOyAFQQdqIgIgBUgNOiACrCABWg02IAAgAkECdGooAgAiAkEASiAAIARBAnRqKAIAIgAgAmsiAiAASHMNNyACrEIUfiIBQiCIpyABpyIAQR91Rw04IABBAEggAyAAaiIAIANIRw05IAAPC0G9y7P0A0EBEAgAC0G9y7P0A0EEEAgAC0G9y7P0A0EAEAgAC0G9y7P0A0EBEAgAC0G9y7P0A0EAEAgAC0GwqozbB0ENEAgAC0Hx1crDAEEAEAsAC0GwqozbB0ESEAgAC0Hx1crDAEEAEAsAC0GwqozbB0EKEAgAC0GwqozbB0EJEAgAC0GwqozbB0EfEAgAC0Hx1crDAEEAEAsAC0GwqozbB0EkEAgAC0Hx1crDAEEAEAsAC0GwqozbB0EcEAgAC0GwqozbB0EbEAgAC0GwqozbB0EZEAgAC0GwqozbB0EwEAgAC0Hx1crDAEEAEAsAC0GwqozbB0E1EAgAC0Hx1crDAEEAEAsAC0GwqozbB0EtEAgAC0GwqozbB0EsEAgAC0GwqozbB0EqEAgAC0GwqozbB0HBABAIAAtB8dXKwwBBABALAAtBsKqM2wdBxgAQCAALQfHVysMAQQAQCwALQbCqjNsHQT4QCAALQbCqjNsHQT0QCAALQbCqjNsHQTsQCAALQbCqjNsHQdIAEAgAC0Hx1crDAEEAEAsAC0GwqozbB0HXABAIAAtB8dXKwwBBABALAAtBsKqM2wdBzwAQCAALQbCqjNsHQc4AEAgAC0GwqozbB0HMABAIAAtB8dXKwwBBABALAAtB8dXKwwBBABALAAtBsKqM2wdB4AAQCAALQbCqjNsHQd8AEAgAC0GwqozbB0HdABAIAAtB8dXKwwBBABALAAtB8dXKwwBBABALAAtBsKqM2wdB8wAQCAALQfHVysMAQQAQCwALQbCqjNsHQfIAEAgAC0Hx1crDAEEAEAsAC0GwqozbB0HxABAIAAtBsKqM2wdB8AAQCAALQbCqjNsHQe4AEAgAC0GwqozbB0GWARAIAAtB8dXKwwBBABALAAtBsKqM2wdBkgEQCAALQbCqjNsHQZEBEAgAC0GwqozbB0GPARAIAAtBsKqM2wdBnAEQCAALQfHVysMAQQAQCwALQbCqjNsHQZUBEAgAC4ILBQJ/AX4CfwF+An9BACEDAkACQAJAAkACQAJAAkAgACgCACIEIAApAwgiBSABIAIQqAEiBkEASA0AIAUgBq1YDQYgBCAGQQJ0aigCACIHRQ0AIAFBMGoiAyABSA0FIAKsQih+IghCIIinIAinIglBH3VHDQQgCUEASCADIAlqIgkgA0hHDQMgCUEXaiIKIAlIDQIgBSAKrFgNAUEAIQMgBCAKQQJ0aigCAA0AIAQgBSACIAcQjgEhAwsCQCAFQipYDQACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCAEQagBaigCAEEBSA0AIARBnAFqKAIADQACQCADQQFxRQ0AIAApAwgiBUImWA0WIAJBgICAeGpB////b00NFSACQQd0IgRBAEggACgCACIJQZgBaigCACIDIARqIgQgA0hHDRQgBEEEaiIDIARIDRMgBSADrFgNEiAJIANBAnRqKAIAQQJGDQILIAAgASACEEMaQQAPCyADQQFxRQ0BCyAGQQFqIgQgBkgNDiAAKQMIIgUgBKxYDQ0gBSAGrCIIWA0MIAAoAgAiAyAEQQJ0aigCACEJIAAgASACIAMgBkECdGooAgAQIEGB64pVSA0AIAApAwggCFgNCyAAIAFBAiACIAAoAgAgBkECdGooAgBBABB0GiAAKQMIQiZYDQogAkGAgIB4akH///9vTQ0JIAJBB3QiBEEASCAAKAIAQZgBaigCACIKIARqIgMgCkhHDQggA0EDaiIKIANIDQcgACkDCCAKrFgNBiAAKAIAIApBAnRqIAk2AgAgACkDCCAIWA0FIAAgASACIAAoAgAgBkECdGooAgBBARAqGiAAKQMIQiZYDQQgBEEASCAAKAIAQZgBaigCACIDIARqIgYgA0hHDQMgBkEDaiIEIAZIDQIgACkDCCAErFgNASAAKAIAIARBAnRqQQA2AgAgACABIAJBfxCeARpBAA8LAkAgAUEwaiIGIAFIDQACQCACrEIofiIFQiCIpyAFpyIEQR91Rw0AAkAgBEEASCAGIARqIgQgBkhHDQACQCAEQRdqIgYgBEgNAAJAIAApAwgiBSAGrFgNAEEAIQQCQAJAIAAoAgAiAyAGQQJ0aigCAA0AIAMgBSACEIUBIgZBIE8NAUEAIQRBASAGdCIJQQJIDQBBACEEQYG+qFAhA0EBIQYDQAJAIAAoAgAgACkDCCACIAYQjgFBAXFFDQAgACABIAIgBhAgIgogAyAKIANKIgobIQMgBiAEIAobIQQLIAkgBkEBaiIGRw0ACwsgACABQQIgAiAEQQAQdBogACABIAIgBEEBECoaIAAgASACQX8QngEPC0Huvb6WAUGUARAKAAtB8dXKwwBBABALAAtB7r2+lgFBjAEQCAALQb3Ls/QDQQAQCAALQb3Ls/QDQQQQCAALQb3Ls/QDQQEQCAALQYHm8YoEQQAQCwALQe69vpYBQfQAEAgAC0GV6qvJAEEAEAgAC0Hx1crDAEEAEAsAC0Hx1crDAEEAEAsAC0GB5vGKBEEAEAsAC0Huvb6WAUHkABAIAAtBleqryQBBABAIAAtBleqryQBBBBAIAAtB8dXKwwBBABALAAtB8dXKwwBBABALAAtB8dXKwwBBABALAAtB8dXKwwBBABALAAtB7r2+lgFBywAQCAALQfHVysMAQQAQCwALQe69vpYBQTYQCAALQZXqq8kAQQAQCAALQZXqq8kAQQQQCAALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQe69vpYBQRYQCAALQb3Ls/QDQQAQCAALQb3Ls/QDQQQQCAALQb3Ls/QDQQEQCAALQfHVysMAQQAQCwALxlUOAX8BfgV/An4BfwF+Cn8Bfgd/AX42fw5+Bn8BfiMAQRBrIgQkAAJAAkACQAJAIAApAwgiBUICWA0AAkAgBUIDUQ0AAkAgACgCACIGQQxqKAIAIgdBAEggBkEIaigCACIIIAdqIgkgCEhHDQACQCAFQiRYDQAgBkGQAWooAgAhCiAAIAmsIgsgAawiDCAHrEHUgMAAQQAQwgEaAkAgCUELaiINIAlIDQACQCAAKQMIIA2sIg5YDQAgACgCACANQQJ0akEANgIAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAgA0EASA0AQYG+qFAhDyAAIAkgAiADQQIQKkEBcUUNAQsgACgCACAAKQMIIAEgAhC1ASIGQQBKIAAoAgAgACkDCCAJIAIQtQEiByAGayIQIAdIRw2kASAAKQMIQiRYDaMBIAlBMGoiBiAJSA2iASACrEIofiIFQiCIpyAFpyIHQR91Rw2hASAHQQBIIAYgB2oiESAGSEcNoAEgACgCACIGQQxqKAIAIgdBgICAgARqQX9MDZ8BIAdBAXQiCEEASCAGQQhqKAIAIhIgCGoiEyASSEcNngEgBkGQAWooAgAhDyAAIBOsIAsgB6xB1IDAAEEAEMIBGiATQQtqIgYgE0gNnQEgACkDCCAGrFgNnAEgACgCACAGQQJ0akEANgIAIAAgExBOGiAAIBMQFBogE0EcaiIGIBNIDZsBIAApAwggBqxYDZoBIAAoAgAgBkECdGpBATYCACAAKQMIIBNBB2oiBqxYDZkBIAAoAgAgBkECdGpBADYCACAAKQMIIBNBEGoiBqwiBVgNmAEgACkDCCATQQ1qIgesWA2XASAAKAIAIAdBAnRqIAAoAgAgBkECdGooAgA2AgAgACkDCCAFWA2WASAAKAIAIAZBAnRqQQA2AgAgACkDCCATQRFqIgasIgVYDZgBIAApAwggE0EOaiIHrFgNlwEgACgCACAHQQJ0aiAAKAIAIAZBAnRqKAIANgIAIAApAwggBVgNlgEgACgCACAGQQJ0akEANgIAIAApAwggE0ESaiIGrCIFWA2YASAAKQMIIBNBD2oiB6xYDZcBIAAoAgAgB0ECdGogACgCACAGQQJ0aigCADYCACAAKQMIIAVYDZYBIAAoAgAgBkECdGpBADYCACAAQQAgCRCIARogAEEBIBMQiAEaIBFBFmoiBiARSA2VASAAKQMIIgUgBqxYDZQBIAUgEUEKaiIHrFgNkwEgAkGAgIBwakGAgIBgSQ2sASAAKAIAIgggBkECdGooAgAiFEEBRiAIIAdBAnRqKAIAIhVBAEpyIRYgAkEGdCEXQQAhGEEAIQcDQCAAKQMIIgVCFlgNrgEgFyAHaqxCA34iGUIgiKcgGaciBkEfdUcNkwEgBkEASCAAKAIAIghB2ABqKAIAIhIgBmoiBiASSEcNkgEgBkEBaiISIAZIDZEBIAUgEqxYDZABAkACQAJAAkAgCCASQQJ0aigCACIaQX9qDgMBAwADCyAWIBhBDEhxDQEMAgsgGEELSg0BCyAFIAasWA2QASAIIAZBAnRqKAIAIgasQhh+IhlCIIinIBmnIhJBH3VHDY8BIBJBAEgiGyAIQRhqKAIAIhwgEmoiHSAcSEcNjgEgHUECaiIcIB1IDY0BIAUgHKxYDYwBIAAgEyAJIAggHEECdGooAgAiHEEBRhsiHSACIAZBARBkGiAEIAAgHSACIAZBAxAkIAQoAgAhCCAAIB0gAiAGQX8QZBoCQCAcQQFHDQAgACkDCCIFQgtYDYwBIAAoAgAiHEEsaigCACIdQRBqIgYgHUgNiwEgBSAGrFgNigEgCKwgHCAGQQJ0ajQCAH4iBUIgiKcgBaciBkEfdUcNiQEgBkHkAG0hCAsgGEECdCIGQQBIIA8gBmoiBiAPSEcNhwEgACkDCCAGrFgNhgEgACgCACAGQQJ0aiAHNgIAIAZBAWoiHSAGSA2FASAAKQMIIB2sWA2EASAAKAIAIB1BAnRqIAhBxBMgCEHEE0gbNgIAIAZBAmoiHSAGSA2DASAAKQMIIgVCBlgNggEgGyAAKAIAIh5BGGooAgAiHCASaiIIIBxIRw2BASAIQQFqIhIgCEgNgAEgBSASrFgNfyAAKQMIIB2sWA1+IAAoAgAgHUECdGogHiASQQJ0aigCADYCACAGQQNqIgggBkgNfSAAKQMIIAisWA18IAAoAgAgCEECdGogFEEBRyAaQQNGcTYCACAYQQFqIRgLIAdBAWoiB0HAAEcNAAsgD0HAAGoiHyAPSA15IAAoAgAhCCAAKQMIIQVBACEGA0AgBkEASCAfIAZqIgcgH0hHDXkgBSAHrFgNeCAIIAdBAnRqQX82AgAgBkEBaiIGQQBIIB8gBmoiByAfSHMNeSAFIAesWA14IAggB0ECdGpBfzYCACAGQQFqIgZBgAJHDQALIAAoAgAgACkDCCAJIAIQTCEIIBFBBGoiByARSA12IAApAwgiBSAHrFgNdSAAKAIAIgYgB0ECdGooAgAiB0EASCAIIAdqIiAgCEhHDXQgBSARrCIhWA1zIAVCC1gNciAGQSxqKAIAIghBHWoiByAISA1xIAUgB6xYDXACQCAPQcoCaiIiIA9ODQBB89mkqQZBqAIQCAALIAApAwggIqxYDW8gBiARQQJ0aigCACEjIAYgB0ECdGooAgAhJCAAKAIAICJBAnRqQX82AgAgIkEBaiIGICJIDW4gACkDCCAGrFgNbSAAKAIAIAZBAnRqQYG+qFA2AgAgIkECaiIGICJIDasBIAApAwggBqxYDW8gACgCACAGQQJ0akF/NgIAIAZBAWoiByAGSA1uIAApAwggB6xYDW0gACgCACAHQQJ0akGBvqhQNgIAICJBBGoiBiAiSA2rASAAKQMIIAasWA1vIAAoAgAgBkECdGpBfzYCACAGQQFqIgcgBkgNbiAAKQMIIAesWA1tIAAoAgAgB0ECdGpBgb6oUDYCACAiQQZqIgYgIkgNqwEgACkDCCAGrFgNbyAAKAIAIAZBAnRqQX82AgAgBkEBaiIHIAZIDW4gACkDCCAHrFgNbSAAKAIAIAdBAnRqQYG+qFA2AgAgIkEIaiIGICJIDasBIAApAwggBqxYDW8gACgCACAGQQJ0akF/NgIAIAZBAWoiByAGSA1uIAApAwggB6xYDW0gACgCACAHQQJ0akGBvqhQNgIAICJBCmoiBiAiSA2rASAAKQMIIAasWA1vIAAoAgAgBkECdGpBfzYCACAGQQFqIgcgBkgNbiAAKQMIIAesWA1tIAAoAgAgB0ECdGpBgb6oUDYCACAiQQxqIgYgIkgNqwEgACkDCCAGrFgNbyAAKAIAIAZBAnRqQX82AgAgBkEBaiIHIAZIDW4gACkDCCAHrFgNbSAAKAIAIAdBAnRqQYG+qFA2AgAgIkEOaiIGICJIDasBIAApAwggBqxYDW8gACgCACAGQQJ0akF/NgIAIAZBAWoiByAGSA1uIAApAwggB6xYDW0gACgCACAHQQJ0akGBvqhQNgIAIAAoAgAgACkDCCAJIAIQqAEhGiAYQSBPDWwgACkDCCEFIAAoAgAhHQJAAkACQCAYRQ0AIBghEkEAIQZBACElA0AgBkEASCAPIAZqIgcgD0hHDW8gB0EDaiIIIAdIDW4gBSAIrFgNbSAGQQRqIQYgJSAdIAhBAnRqKAIARWohJSASQX9qIhINAAsgHSAFIAkgAhBMISYgGEEfRw0BQYG+qFAhJ0EAISgMAgtBACElIB0gBSAJIAIQTCEmCyAiICRBCCAkQQhIGyIpQQF0IgZqIgdBf2oiKiAHTiErIAZBAEggByAiSHMhLCAiIClBeWoiLUEBdCIIaiIHQX9qIi4gB04hLyAIQQBIIAcgIkhzITAgIiApQXpqIjFBAXQiCGoiB0F/aiIyIAdOITMgCEEASCAHICJIcyE0ICIgKUF7aiI1QQF0IghqIgdBf2oiNiAHTiE3IAhBAEggByAiSHMhOCAiIClBfGoiOUEBdCIIaiIHQX9qIjogB04hOyAIQQBIIAcgIkhzITwgIiApQX1qIj1BAXQiCGoiB0F/aiI+IAdOIT8gCEEASCAHICJIcyFAICIgKUF+aiJBQQF0IghqIgdBf2oiQiAHTiFDIAhBAEggByAiSHMhRCAiIClBf2oiRUEBdCIIaiIHQX9qIkYgB04hRyAIQQBIIAcgIkhzIUhBASAYdCIHQQEgB0EBShshSSAYQQEgGEEBShshSiACQQd0IR4gBkF+aiFLIBpBB2oiTCAaSCFNIBpBBmoiTiAaSCFPIBpBBWoiUCAaSCFRIBpBBGoiUiAaSCFTIBFBGGoiVCARSCFVIBpBA2oiViAaSCFXIEytIVggTq0hWSBQrSFaIFKtIVsgVKwhXCBWrCFdICqsIV4gLqwhXyAyrCFgIDasIWEgOqwhYiA+rCFjIEKsIWQgRqwhZUGBvqhQIScgICAVciAjckF/SiFmIAJBgICAeGoiBkH///9vSyFnIAZBgICAcEkhFkEAIShBACFoA0ACQAJAAkAgGEUNACAAKQMIIQUgACgCACESQQAhB0EAIWlBACEUQQAhHEEAIWpBACEIAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkADQAJAIGggCHZBAXFFDQAgB0EASCAPIAdqIgYgD0hHDQIgBkEBaiIdIAZIDQMgBSAdrFgNBCASIB1BAnRqKAIAIh1BAEggHCAdaiIbIBxIRw0FIAZBAmoiHSAGSA0GIAUgHaxYDQcgEiAdQQJ0aigCACIdQQBIIBQgHWoiayAUSEcNCCAGQQNqIh0gBkgNCSAFIB2sWA0KIBIgHUECdGooAgAiBkEASCBqIAZqIgYgakhHDQsgaUEBaiFpIAYhaiAbIRwgayEUCyAHQQRqIQcgSiAIQQFqIghHDQALIGkgIEoNJCAUICNKDSQgaiAVSg0kQQAhawJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQANAAkAgaCBrdkEBcUUNACBrQQJ0IgZBAEggDyAGaiIGIA9Ic0EBcQ0bIAApAwgiBSAGrCJsWA0cIAVCFlgNHSAAKAIAIgcgBkECdCISaigCACIGQQBIIBcgBmoiBiAXSEcNHiAGrEIDfiIZQiCIpyAZpyIGQR91Rw0fIAZBAEggB0HYAGooAgAiCCAGaiIGIAhIRw0gIAUgBqxYDSEgACAJIAIgByAGQQJ0aigCAEEBEGQaIBpBAEgNACBXDSIgACkDCCIFIF1YDSMCQCAAKAIAIgYgVkECdGooAgAiHUF/Rw0AIAVCJlgNJSBnRQ0mIB5BAEggBkGYAWooAgAiCCAeaiIHIAhIRw0nIAdBBWoiCCAHSA0oIAUgCKxYDSkgBiAIQQJ0ajQCAEIDfiIZQiCIpyAZpyIHQR91Rw0qIAdBAEogHCAHayIHIBxIRw0rIAchHAsgBSBsWA0FIAVCF1QNAiAGIBJqIRsCQCAFQidUDQBBAyEHA0AgB0EASCAaIAdqIgggGkhzDQUgBSAIrFgNBiAbKAIAIhJBAEggFyASaiISIBdIcw0IIBKsQgN+IhlCIIinIBmnIhJBH3VHDQkgEkEASCAGQdgAaigCACIdIBJqIhIgHUhzDQogBSASrFgNCyAGIBJBAnRqKAIAIhJBAWoiHSASSA0MAkAgBiAIQQJ0aigCACAdRw0AIBYNDiAeQQBIIAZBmAFqKAIAIhIgHmoiCCASSHMNDyAIQQVqIhIgCEgNECAFIBKsWA0RIAYgEkECdGooAgAiCEEASCAcIAhqIgggHEhzDRIgCCEcCyAHQQFqIgdBCEcNAAwCCwsgGygCACIHQQBIIBcgB2oiByAXSHMNBiAHrEIDfiIZQiCIpyAZpyIHQR91Rw0HIAdBAEggBkHYAGooAgAiCCAHaiIHIAhIcw0IIAUgB6xYDQkgBiAHQQJ0aigCACIIQQFqIgcgCEgNCiAdIAdGDSsgUw0DIAUgW1gNBCAGIFJBAnRqKAIAIAdGDSsgUQ0DIAUgWlgNBCAGIFBBAnRqKAIAIAdGDSsgTw0DIAUgWVgNBCAGIE5BAnRqKAIAIAdGDSsgTQ0DIAUgWFgNBCAGIExBAnRqKAIAIAdGDSsLIGtBAWoiayBKRw0ACyAAIAkgEyACIB9BAxAsIgZBAEggHCAGaiIbIBxIc0UNDkHz2aSpBkGhBBAIAAtB8dXKwwBBABALAAtB89mkqQZBgAQQCAALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQZLZsaEEQQUQCAALQZLZsaEEQQQQCAALQZLZsaEEQQAQCAALQfHVysMAQQAQCwALQfPZpKkGQYMEEAgAC0GV6qvJAEEEEAgAC0GV6qvJAEEAEAgAC0Hz2aSpBkGXBBAIAAtB8dXKwwBBABALAAtB89mkqQZBkwQQCAALQQAhBkEAIQcDQAJAIGggB3ZBAXFFDQAgBkEASCAPIAZqIgggD0hHDR0gACkDCCIFIAisWA0eIAVCFlgNHyAAKAIAIhIgCEECdGooAgAiCEEASCAXIAhqIgggF0hHDSAgCKxCA34iGUIgiKcgGaciCEEfdUcNISAIQQBIIBJB2ABqKAIAIh0gCGoiCCAdSEcNIiAFIAisWA0jIAAgCSACIBIgCEECdGooAgBBfxBkGgsgBkEEaiEGIEogB0EBaiIHRw0ADCQLC0Hz2aSpBkGOAxAIAAtB89mkqQZBjQMQCAALQfHVysMAQQAQCwALQfPZpKkGQYkDEAgAC0Hz2aSpBkGaAxAIAAtB8dXKwwBBABALAAtB89mkqQZBlgMQCAALQfPZpKkGQacDEAgAC0Hx1crDAEEAEAsAC0Hz2aSpBkGjAxAIAAtB89mkqQZB1AMQCAALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQZLZsaEEQQUQCAALQZLZsaEEQQQQCAALQZLZsaEEQQAQCAALQfHVysMAQQAQCwALQfPZpKkGQeIDEAgAC0Hx1crDAEEAEAsAC0Hx1crDAEEAEAsAC0GV6qvJAEEEEAgAC0GV6qvJAEEAEAgAC0Hz2aSpBkHuAxAIAAtB8dXKwwBBABALAAtB89mkqQZB6gMQCAALQfPZpKkGQegDEAgAC0Hx1crDAEEAEAsAC0Hz2aSpBkHCBBAIAAtB8dXKwwBBABALAAtB8dXKwwBBABALAAtBktmxoQRBBRAIAAtBktmxoQRBBBAIAAtBktmxoQRBABAIAAtB8dXKwwBBABALAAsgZkUNAUEAIWogACAJIBMgAiAfQQMQLCEbQQAhFEEAIWkLIBRBAEogIyAUayISICNIRw0EIAApAwgiBUILWA0FIAAoAgAiBkEsaigCACIHQQhqIgggB0gNBiAFIAisWA0HIBKsIAYgCEECdGooAgCsImx+IhlCIIinIBmnIghBH3VHDQggCEEASCAbIAhqIhIgG0hHDQkgVQ0KIAUgXFgNCwJAIAYgVEECdGpBAmotAABBEHFFDQAgaawgbH4iGUIgiKcgGaciCEEfdUcNDSAIQQBIIBIgCGoiCCASSEcNDiAIIRILIGpBAEggJSBqaiIdICVIRw0OIGlBAEogHSBpayIIIB1IRw0PIAdBDmoiHSAHSA0QIAUgHaxYDREgCEEGIAhBBkgbrCAGIB1BAnRqNAIAfiIZQiCIpyAZpyIcQR91Rw0SIAhBAEogJiAIayIIICZIRw0TIAdBFWoiHSAHSA0UIAUgHaxYDRUgCEEAIAhBAEobrCAGIB1BAnRqNAIAfiIZQiCIpyAZpyIHQR91Rw0WIAdBAEogHCAHayIHIBxIRw0XIAdBAEggEiAHaiIcIBJIRw0YIBwgJyAcICdKIgcbIScgaCAoIAcbISggJEEBSA0AICwNGSArDRogBSBeWA0bQQAgKSAGICpBAnRqKAIAIgcgHEgbIR0CQCAHIBxODQAgJEEBRg0AIEgNGiBHDRsgBSBlWA0cQQAgRSAGIEZBAnRqKAIAIgcgHEgbIR0gByAcTg0AICRBA0gNACBEDRogQw0bIAUgZFgNHEEAIEEgBiBCQQJ0aigCACIHIBxIGyEdIAcgHE4NACAkQQNGDQAgQA0aID8NGyAFIGNYDRxBACA9IAYgPkECdGooAgAiByAcSBshHSAHIBxODQAgJEEFSA0AIDwNGiA7DRsgBSBiWA0cQQAgOSAGIDpBAnRqKAIAIgcgHEgbIR0gByAcTg0AICRBBUYNACA4DRogNw0bIAUgYVgNHEEAIDUgBiA2QQJ0aigCACIHIBxIGyEdIAcgHE4NACAkQQdIDQAgNA0aIDMNGyAFIGBYDRxBACAxIAYgMkECdGooAgAiByAcSBshHSAHIBxODQAgJEEHRg0AIDANGiAvDRsgBSBfWA0cQQAgLSAGIC5BAnRqKAIAIBxIGyEdCyAdIClODQACQCBFIB1NDQAgSyEHICkhCANAIAhBgICAgHxMDR4gB0EASCAiIAdqIgYgIkhHDR8gBkF+aiISIAZODSAgACkDCCASrFgNISAAKQMIIAasWA0iIAAoAgAgBkECdGogACgCACASQQJ0aigCADYCACAGQQFqIhIgBkgNIyAAKQMIIAZBf2oiBqxYDSQgACkDCCASrFgNJSAAKAIAIBJBAnRqIAAoAgAgBkECdGooAgA2AgAgB0F+aiEHIAhBfmohBiAIQX9qIQggBiAdSg0ACyAdQYCAgIAEakF/TA0lCyAdQQF0IgZBAEggIiAGaiIGICJIRw0lIAApAwggBqxYDSYgACgCACAGQQJ0aiBoNgIAIAZBAWoiByAGSA0nIAApAwggB6xYDSggACgCACAHQQJ0aiAcNgIACyBoQQFqImggSUcNAAsLIAApAwhCL1gNJiAAKAIAQbwBakF/NgIAIAApAwhCMFgNJyAAKAIAQcABakF/NgIAIA9BPGoiBiAPSA0oIAApAwggBqxYDSkgACgCACAGQQJ0aiAoNgIAIA9BPWoiBiAPSA0qIAApAwggBqxYDSsgACgCACAGQQJ0aiAYNgIAIA9BPmoiBiAPSA0sIAApAwggBqxYDS0gACgCACAGQQJ0aiAlNgIAIAApAwgiBUILWA0uIAAoAgAiBkEsaigCACIIQR1qIgcgCEgNLyAFIAesWA0wAkAgBiAHQQJ0aigCACIHDQAgJ0EASCAQICdqIgcgEEhHDTIgBiAFIAkQbCIGQQBIIAcgBmoiBiAHSEcNMyAAKQMIIgUgIVgNNCAFQgtYDTUgACgCACIIQSxqKAIAIhJBCGoiByASSA02IAUgB6xYDTcgCCARQQJ0aigCAKwgCCAHQQJ0ajQCAH4iBUIgiKcgBaciB0EfdUcNOCAHQQBKIAYgB2siDyAGSEYNAUHB0f+QB0E+EAgACyAKQTxqIhEgCkgNOCAFIBGsImVYDTkgBigCACIIQYCAgHBqQf///19NDTogCEEGdKxCA34iBUIgiKcgBaciF0EfdUcNOyAGIBFBAnRqKAIAIWoCQAJAIAdBAU4NAEGBvqhQIQ8MAQsgCkHKAmoiaCAKSA09IAdBCCAHQQhIGyFXIAlBHGoiHyAJSCEYIApBkANqIgcgCkghayACQQd0IUogCkE9aiIlrCFeIApBPmoiE6whXCAJQQdqIiKsIV0gH6whbEGBvqhQIQ8gAkGAgIB4akH///9vSyFWQQAhFgNAIBZBAXQiBkEASCBoIAZqIgYgaEhHDT8gACkDCCIFIAasWA1AIAAoAgAiCCAGQQJ0aigCACIbQQBIDQECQCAXQQFIImkNACBrDUIgACgCACEeIAApAwghGUEAIQYDQCAGQQBIIhogByAGaiIIIAdIcw1EIAApAwgiBUIWWA1FIBogACgCACIcQdgAaigCACIdIAZqIhIgHUhHDUYgBSASrFgNRyAZIAisWA1IIB4gCEECdGogHCASQQJ0aigCADYCACAXIAZBAWoiBkcNAAsgACkDCCEFIAAoAgAhCAsgBUIDWA1HIAAgCyAMIAhBDGo0AgBB1IDAAEEAEMIBGiAAKQMIIA5YDUggACgCACANQQJ0akEANgIAAkAgA0EASA0AIAAgCSACIANBAhAqGgsgACgCACAAKQMIIAkgAhBMIRQgACAJIAIgGxBEGiAYDUkgACkDCCBsWA1KIAAoAgAgH0ECdGpBADYCACAAIAlBAEECEE0aIAApAwgiBSBdWA1LAkAgACgCACIeICJBAnRqKAIADQAgACAJEIABGiAAIAlBAUECEE0aIAApAwghBSAAKAIAIR4LIAUgXFgNTCAFIF5YDU0gHiATQQJ0aigCACEcAkAgHiAlQQJ0aigCACIdQQFIDQBBACEIQQAhBgNAIAZBIEYNUAJAIBsgBnZBAXFFDQAgCEEASCAKIAhqIhIgCkhHDVIgEkEDaiIaIBJIDVMgBSAarFgNVCAeIBpBAnRqKAIADQAgHEF/aiISIBxODVUgEiEcCyAIQQRqIQggHSAGQQFqIgZHDQALCyAQQQBIIB4gBSAJEGwiBiAQaiISIAZIRw1TIAAoAgAgACkDCCABIAIgGxC9ASEdIAApAwgiBUImWA1UIFZFDVUgSkEASCAAKAIAIgZBmAFqKAIAIhogSmoiCCAaSEcNViAIQQVqIhogCEgNVyAFIBqsWA1YIB2sIAYgGkECdGo0AgB+IhlCIIinIBmnIghBH3VHDVkgCEEASCASIAhqIhogEkhHDVogBkEsaigCACIIQQ5qIhIgCEgNWyAFIBKsWA1cIBxBBiAcQQZIG6wgBiASQQJ0ajQCAH4iGUIgiKcgGaciEkEfdUcNXSASQQBIIBogEmoiHSAaSEcNXiAcQQBKIBQgHGsiEiAUSEcNXyAIQRVqIhogCEgNYCAFIBqsWA1hIBJBACASQQBKG6wgBiAaQQJ0ajQCAH4iGUIgiKcgGaciCEEfdUcNYiAIQQBKIB0gCGsiHiAdSEcNYwJAIGkNACBrDWUgACgCACEcIAApAwghGUEAIQYDQCAAKQMIIgVCFlgNZyAGQQBIIhogACgCACIdQdgAaigCACISIAZqIgggEkhHDWggGiAHIAZqIhIgB0hHDWkgBSASrFgNaiAZIAisWA1rIBwgCEECdGogHSASQQJ0aigCADYCACAXIAZBAWoiBkcNAAsLIB4gDyAeIA9KIgYbIQ8gGyBqIAYbIWogFkEBaiIWIFdHDQALCyAAKQMIIGVYDWggACgCACARQQJ0aiBqNgIACyAEQRBqJAAgDw8LQfPZpKkGQc4EEAgAC0Hx1crDAEEAEAsAC0G6zI7EAUECEAgAC0Hx1crDAEEAEAsAC0Hz2aSpBkHNBBAIAAtB89mkqQZBywQQCAALQfPZpKkGQdkEEAgAC0Hx1crDAEEAEAsAC0Hz2aSpBkHiBBAIAAtB89mkqQZB4AQQCAALQfPZpKkGQeoEEAgAC0Hz2aSpBkHpBBAIAAtBusyOxAFBAhAIAAtB8dXKwwBBABALAAtB89mkqQZB9AQQCAALQfPZpKkGQf4EEAgAC0G6zI7EAUECEAgAC0Hx1crDAEEAEAsAC0Hz2aSpBkH7BBAIAAtB89mkqQZB8wQQCAALQfPZpKkGQfEEEAgAC0Hz2aSpBkGdBRAIAAtB89mkqQZBnAUQCAALQfHVysMAQQAQCwALQfPZpKkGQcAFEAgAC0Hz2aSpBkG+BRAIAAtB89mkqQZBxQUQCAALQfHVysMAQQAQCwALQYHm8YoEQQAQCwALQfPZpKkGQc4FEAgAC0Hx1crDAEEAEAsAC0GB5vGKBEEAEAsAC0Hz2aSpBkHqBRAIAAtB89mkqQZB6AUQCAALQYHm8YoEQQAQCwALQfPZpKkGQfAFEAgAC0GB5vGKBEEAEAsAC0GB5vGKBEEAEAsAC0GB5vGKBEEAEAsAC0Hz2aSpBkGDBhAIAAtBgebxigRBABALAAtB89mkqQZBiQYQCAALQYHm8YoEQQAQCwALQfPZpKkGQY8GEAgAC0GB5vGKBEEAEAsAC0Hx1crDAEEAEAsAC0G6zI7EAUECEAgAC0Hx1crDAEEAEAsAC0HB0f+QB0HAABAIAAtBwdH/kAdBPxAIAAtB8dXKwwBBABALAAtB8dXKwwBBABALAAtBusyOxAFBAhAIAAtB8dXKwwBBABALAAtBwdH/kAdBxgAQCAALQcHR/5AHQdcAEAgAC0Hx1crDAEEAEAsAC0HB0f+QB0HcABAIAAtBwdH/kAdB2wAQCAALQcHR/5AHQeoAEAgAC0HB0f+QB0HpABAIAAtB8dXKwwBBABALAAtBwdH/kAdB/gAQCAALQcHR/5AHQf0AEAgAC0Hx1crDAEEAEAsAC0HB0f+QB0GEARAIAAtB8dXKwwBBABALAAtBgebxigRBABALAAtB8dXKwwBBABALAAtBgebxigRBABALAAtBwdH/kAdBpwEQCAALQYHm8YoEQQAQCwALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQcHR/5AHQdQBEAoAC0HB0f+QB0HdARAIAAtBwdH/kAdB3AEQCAALQfHVysMAQQAQCwALQcHR/5AHQeYBEAgAC0HB0f+QB0HuARAIAAtB8dXKwwBBABALAAtBleqryQBBBBAIAAtBleqryQBBABAIAAtBwdH/kAdB+wEQCAALQfHVysMAQQAQCwALQcHR/5AHQfMBEAgAC0HB0f+QB0HtARAIAAtBusyOxAFBAhAIAAtB8dXKwwBBABALAAtBwdH/kAdBgAIQCAALQcHR/5AHQewBEAgAC0HB0f+QB0GKAhAIAAtBusyOxAFBAhAIAAtB8dXKwwBBABALAAtBwdH/kAdBhwIQCAALQcHR/5AHQesBEAgACyAGIAVBFhCDARpBwdH/kAdBngIQCAALQfHVysMAQQAQCwALQcHR/5AHQZYCEAgAC0HB0f+QB0GdAhAIAAtB8dXKwwBBABALAAtBgebxigRBABALAAtBgebxigRBABALAAtB8dXKwwBBABALAAtB89mkqQZB1gIQCAALQfPZpKkGQdcCEAgAC0Hz2aSpBkHJAhAKAAtBgebxigRBABALAAtB89mkqQZBuwIQCAALQYHm8YoEQQAQCwALQfHVysMAQQAQCwALQbrMjsQBQQIQCAALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQfPZpKkGQY0CEAgAC0Hx1crDAEEAEAsAC0Hz2aSpBkGUAhAIAAtBgebxigRBABALAAtB89mkqQZBiAIQCAALQfPZpKkGQf4BEAgAC0GB5vGKBEEAEAsAC0Hz2aSpBkHdARAIAAtBgebxigRBABALAAtB8dXKwwBBABALAAtBh53fPkECEAgAC0GHnd8+QQMQCAALQfHVysMAQQAQCwALQfPZpKkGQdABEAgAC0GB5vGKBEEAEAsAC0Hz2aSpBkHEARAIAAtBgebxigRBABALAAtB89mkqQZBvAEQCAALQfPZpKkGQbMBEAgAC0Hx1crDAEEAEAsAC0G6zI7EAUECEAgAC0Hx1crDAEEAEAsAC0Hx1crDAEEAEAsAC0GHnd8+QQIQCAALQYed3z5BAxAIAAtBh53fPkEHEAgAC0Hx1crDAEEAEAsAC0Hx1crDAEEAEAsAC0Hz2aSpBkHoABAIAAtBktmxoQRBABAIAAtBktmxoQRBBBAIAAtB8dXKwwBBABALAAtB8dXKwwBBABALAAtB89mkqQZB0wAQCAALQYHm8YoEQQAQCwALQYHm8YoEQQAQCwALQfHVysMAQQAQCwALQYHm8YoEQQAQCwALQYHm8YoEQQAQCwALQfPZpKkGQSEQCAALQYHm8YoEQQAQCwALQbCYkpEDQQoQCAALQfPZpKkGQQ0QCAALQfPZpKkGQREQCAALQb3Ls/QDQQAQCAALQb3Ls/QDQQQQCAALQb3Ls/QDQQEQCAALQfHVysMAQQAQCwALQcHR/5AHQSYQCAALQYHm8YoEQQAQCwALQbCYkpEDQQoQCAALQfHVysMAQQAQCwALQcHR/5AHQQEQCAALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQfPZpKkGQbMCEAgACyAAKQMIQhdUDQBBktmxoQRBBhAIAAtB8dXKwwBBABALAAvnFggBfwF+An8DfgZ/AX4CfwF+AkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAIAFBCmoiByABSA0AIAApAwggB6wiCFgNASAAKAIAIAdBAnRqIAI2AgAgAUEkaiIJIAFIDQIgACkDCCAJrFgNAyAAKAIAIAlBAnRqIAU2AgAgACkDCCABQSBqIgqsIgtYDQQgACgCACAKQQJ0akEANgIAIAFBLGoiCSABSA0FIAApAwggCaxYDQYgACgCACAJQQJ0akEANgIAIAApAwggAUEoaiIJrFgNByAAKAIAIAlBAnRqQQA2AgAgAUEvaiIJIAFIDQggACkDCCAJrFgNCSAAKAIAIAlBAnRqQQA2AgAgACkDCCIMQglYDQogAqxCyAB+Ig1CIIinIA2nIg5BH3VHDQsgDkEASCAAKAIAIg9BJGooAgAiBSAOaiIJIAVIRw0MIAlBGWoiBSAJSA0NIAwgBaxYDQ4gACkDCCABQR9qIhCsIgxYDQ8gACgCACAQQQJ0aiAPIAVBAnRqKAIANgIAIAFBMGoiCSABSA0QIAJBKGwiBUEASCAJIAVqIhEgCUhHDREgEUEGaiIJIBFIDRIgACkDCCINIAmsWA0TIA1CCVgNFCAOQQBIIAAoAgAiD0EkaigCACISIA5qIgUgEkhHDRUgBUEbaiISIAVIDRYgDSASrFgNFyAPIBJBAnRqKAIAIgVBAEggDyAJQQJ0aigCACIJIAVqIgUgCUhHDRggACkDCCABQSNqIhOsIhRYDRkgACgCACATQQJ0aiAFNgIAIBFBG2oiCSARSA0aIAApAwggCaxYDRsgACgCACAJQQJ0akEANgIAIAApAwgiDUIBWA0cAkAgACgCACIJQQRqKAIAIhVBAUgNACABQdABaiIWIAFIDR5BACEFQQAhDwNAIA9Bq9WqFUYNICAFQQBIIBYgBWoiCSAWSEcNISAJQSpqIhIgCUgNIiAAKQMIIBKsWA0jIAAoAgAgEkECdGpBADYCACAJQStqIhIgCUgNJCAAKQMIIBKsWA0lIAAoAgAgEkECdGpBADYCACAFQTBqIQUgFSAPQQFqIg9HDQALIAApAwghDSAAKAIAIQkLIA1CBlgNJCADrEIYfiIXQiCIpyAXpyIFQR91Rw0lIAVBAEggCUEYaigCACISIAVqIg8gEkhHDSYgD0EGaiISIA9IDScgDSASrFgNKCAEQQAgBEEAShshFgJAIAkgEkECdGooAgANAAJAAkAgCSANIAEgAiADIBYQOyIPQX9KDQAgACkDCCARrFgNLCAAKAIAIBFBAnRqIhIoAgAiCUF/aiIVIAlODS0gEiAVNgIADAELIA1CCVgNLSAOQQBIIAlBJGooAgAiFSAOaiISIBVIRw0uIBJBE2oiFSASSA0vIA0gFaxYDTAgCSAVQQJ0aigCAEECRw0AIA+sIAlBBGo0AgB+IhdCIIinIBenIhJBH3VHDTEgEkEASCAJQRRqKAIAIhUgEmoiEiAVSEcNMiAWQQBIIBIgFmoiFSASSEcNMyANIBWsWA00IAVBAEggCUEYaigCACIEIAVqIhIgBEhHDTUgEkEJaiIEIBJIDTYgDSAErFgNNyARQQVqIhIgEUgNOCANIBKsWA05IAkgEkECdGooAgAiEkEASCAJIARBAnRqKAIAIgQgEmoiEiAESEcNOiAJIBVBAnRqKAIAIBJMDQAgEUEcaiIJIBFIDTsgACkDCCAJrFgNPCAAKAIAIAlBAnRqQQE2AgALIAApAwggAUEpaiIJrFgNPCAAKAIAIAlBAnRqIBYgDyAPQQBIGzYCACAAKQMIIQ0gACgCACEJCyANIAFBGmoiFawiF1gNPCANQgZYDT0gBUEASCAJQRhqKAIAIg8gBWoiBSAPSEcNPiAFQQ5qIg8gBUgNPyANIA+sWA1AIAVBD2oiEiAFSA1BIA0gEqxYDUIgCSAVQQJ0aigCACEFIAAgASAWIAkgD0ECdGooAgAgCSASQQJ0aigCACAGEBwaIAApAwggAUEuaiIJrFgNQyAAKAIAIAlBAnRqQQA2AgAgACkDCCAIWA1EIAAoAgAgB0ECdGpBfzYCACAAKQMIIAxYDUUgACgCACAQQQJ0akEANgIAIAApAwggFFgNRiAAKAIAIBNBAnRqQQA2AgAgACkDCCINIAtYDUcCQAJAAkAgACgCACIJIApBAnRqKAIAQQBKDQAgDSAXWA1LIAkgFUECdGooAgAhDwJAIAkgDSABEGciCUUNACAAIAFBASAJEGgaCyAPIAVKDQEMAgsgCSANIAEQZyIJRQ0AIAAgAUEBIAkQaBoLIAApAwgiDUIJWA1KIA5BAEggACgCACIPQSRqKAIAIgUgDmoiCSAFSEcNSyAJQT9qIgUgCUgNTCANIAWsWA1NIA8gBUECdGooAgBBAUgNACANIAFBB2oiCaxYDU4gDyAJQQJ0aigCAA0AIAAgASACEJIBGgtBAA8LQbDam4sHQQMQCAALQYHm8YoEQQAQCwALQbDam4sHQQkQCAALQYHm8YoEQQAQCwALQYHm8YoEQQAQCwALQbDam4sHQRUQCAALQYHm8YoEQQAQCwALQYHm8YoEQQAQCwALQbDam4sHQSEQCAALQYHm8YoEQQAQCwALQfHVysMAQQAQCwALQZPOz4YEQQcQCAALQZPOz4YEQQMQCAALQZPOz4YEQQIQCAALQfHVysMAQQAQCwALQYHm8YoEQQAQCwALQb3Ls/QDQQEQCAALQb3Ls/QDQQAQCAALQbDam4sHQTYQCAALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQZPOz4YEQQMQCAALQZPOz4YEQQIQCAALQfHVysMAQQAQCwALQbDam4sHQTMQCAALQYHm8YoEQQAQCwALQbDam4sHQcEAEAgAC0GB5vGKBEEAEAsAC0Hx1crDAEEAEAsAC0Htv8mEA0EBEAgAC0Htv8mEA0EEEAgAC0Htv8mEA0EAEAgAC0Gw2puLB0HPABAIAAtBgebxigRBABALAAtBsNqbiwdB1wAQCAALQYHm8YoEQQAQCwALQfHVysMAQQAQCwALQYed3z5BBxAIAAtBh53fPkEDEAgAC0GHnd8+QQIQCAALQfHVysMAQQAQCwALQZOMkYUGQQgQCwALQZOMkYUGQQcQCAALQfHVysMAQQAQCwALQZPOz4YEQQMQCAALQZPOz4YEQQIQCAALQfHVysMAQQAQCwALQZDDgYIHQQcQCAALQZDDgYIHQQMQCAALQZDDgYIHQQIQCAALQfHVysMAQQAQCwALQYed3z5BAxAIAAtBh53fPkECEAgAC0Hx1crDAEEAEAsAC0Gw2puLB0GRARAIAAtB8dXKwwBBABALAAtBsNqbiwdBigEQCAALQbDam4sHQZgBEAgAC0GB5vGKBEEAEAsAC0GB5vGKBEEAEAsAC0Hx1crDAEEAEAsAC0Hx1crDAEEAEAsAC0GHnd8+QQMQCAALQYed3z5BAhAIAAtB8dXKwwBBABALAAtBh53fPkECEAgAC0Hx1crDAEEAEAsAC0GB5vGKBEEAEAsAC0GB5vGKBEEAEAsAC0GB5vGKBEEAEAsAC0GB5vGKBEEAEAsAC0Hx1crDAEEAEAsAC0Hx1crDAEEAEAsAC0Hx1crDAEEAEAsAC0GTzs+GBEEDEAgAC0GTzs+GBEECEAgAC0Hx1crDAEEAEAsAC0Hx1crDAEEAEAsAC6wGAwF/AX4CfwJAAkACQAJAAkACQAJAAkACQCABQdABaiIFIAFIDQAgAqxCMH4iBkIgiKcgBqciB0EfdUcNASAHQQBIIAUgB2oiByAFSEcNAiAAKQMIIAFBJGoiBaxYDQMgA0EATA0FAkACQAJAAkACQAJAAkACQAJAAkAgBEH/AEoNAEERIQUgBEF/ag5ADgIIAwgICAQICAgICAgIAQgICAgICAgICAgICAgICAkICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIBQgLAkAgBEH/A0oNACAEQYABRg0GIARBgAJHDQhBFCEFDAkLIARBgARGDQYCQCAEQYAIRw0AIAAoAgAgBUECdGooAgAiBEEAIARBAEobIQQDQAJAIAAoAgAgACkDCCAEIAIQoAFBAXFFDQAgACABIAQgAhBAGgsgA0F/aiIDDQAMEAsLIARBgBBHDQcDQCAAIAEgAhAzGiADQX9qIgMNAAwPCwsgAUEKaiIErCEGIARBAnQhBANAIAApAwggBlgNDyAAIAEgAiAAKAIAIARqKAIAQX9KQQAQEhogA0F/aiIDDQAMDgsLIAAgASACQQEgAxB6GkEADwsgACABIAJBAiADEHoaQQAPCyAHQQpqIgEgB04NDUG3t+OxBEEqEAgAC0ESIQUMAwtBEyEFDAILQRUhBQwBC0ErIQULIAVBAEggByAFaiIFIAdIc0UNB0G3t+OxBEHVABAIAAtB7b/JhANBARAIAAtB7b/JhANBBBAIAAtB7b/JhANBABAIAAtB8dXKwwBBABALAAsgACABIAJBACADEHoaC0EADwtB8dXKwwBBABALAAsCQAJAIAApAwggBaxYDQAgA0EASCAAKAIAIAVBAnRqIgcoAgAiBSADaiIIIAVIRw0BIAcgCDYCACAAIAFBFSACIAQgAxB0GkEADwtBk4yRhQZBCBALAAtBk4yRhQZBBxAIAAsCQAJAIAApAwggAaxYDQAgA0EASCAAKAIAIAFBAnRqIgEoAgAiACADaiIDIABIRw0BIAEgAzYCAEEADwtBk4yRhQZBCBALAAtBk4yRhQZBBxAIAAvqEAUBfwF+An8Cfgh/AkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAgAUEKaiIFIAFIDQAgACkDCCAFrCIGWA0BIAApAwggBlgNAiAAKAIAIAVBAnQiB2ooAgAhCCAAKAIAIAdqIAI2AgAgACkDCCIJQglYDQMgAqxCyAB+IgpCIIinIAqnIgdBH3VHDQQgB0EASCAAKAIAIgtBJGooAgAiDCAHaiINIAxIRw0FIA1BIGoiDCANSA0GIAkgDKxYDQcCQCAEQQFKDQAgCyAMQQJ0aigCAEEBSA0AIAsgCSABIAMgAhBXQQFxRQ0AIAFB0AFqIg0gAUgNCSADrEIwfiIJQiCIpyAJpyIMQR91Rw0KIAxBAEggDSAMaiIMIA1IRw0LIAAgASADQQggACgCACAAKQMIIAwQcEEBEFAaCyAAKQMIIglCCVgNCyAHQQBIIAAoAgAiDUEkaigCACILIAdqIgwgC0hHDQwgDEExaiILIAxIDQ0gCSALrFgNDgJAIA0gC0ECdGooAgBBAUgNACABQdABaiILIAFIDRAgA6xCMH4iCkIgiKcgCqciDEEfdUcNESAMQQBIIAsgDGoiDCALSEcNEiAJIAysWA0TIA0gDEECdGooAgAhCyANIAkgDBBeIgRBAEggCyAEaiIEIAtIRw0UIA0gCSAMEF0iDUEASCAEIA1qIg0gBEhHDRUgDUEBSA0AIAAgASADEDMaCyAAKQMIIglCCVgNFSAHQQBIIAAoAgAiBEEkaigCACIMIAdqIg0gDEhHDRYgDUEfaiIMIA1IDRcgCSAMrFgNGAJAIAQgDEECdGooAgBBAUgNACAAIAEgA0EJQQFBABBQGiAAKQMIIglCCVgNGiAAKAIAIQQLIAdBAEggBEEkaigCACINIAdqIg4gDUhHDRogDkEhaiIHIA5IDRsgCSAHrFgNHCAEIAdBAnRqKAIAQQFIDR4gDkEDaiINrCEKIARBIGooAgAhDwJAIAFBMGoiByABTg0AIAkgClgNICAEIA1BAnRqKAIAIgdBAEggDyAHaiAPSHMNIUG9y7P0A0EBEAgACwJAIAJBKGwiAkEASCAHIAJqIhAgB0hzRQ0AIAkgClgNICAEIA1BAnRqKAIAIgdBAEggDyAHaiAPSHMNIUG9y7P0A0EAEAgACyAJIApYDR8gBCANQQJ0aigCACIHQQBIIA8gB2oiESAPSEcNICAQQQFqIgcgEEgNISAJIAesWA0iAkAgBCAHQQJ0aigCACISQQFODQBBACEHDB4LQQAhAkEAIQxBACENA0AgDUHWqtWqAUYNJCACQQBIIBEgAmoiByARSEcNJSAHQQJqIgsgB0gNJiAJIAusWA0nIAQgC0ECdGooAgBBCHZBD3EiB0EASCAMIAdqIgcgDEhHDSggAkEGaiECIAchDCASIA1BAWoiDUYNHgwACwtB+Z7zzwVBAxAIAAtB8dXKwwBBABALAAtBgebxigRBABALAAtB8dXKwwBBABALAAtBk87PhgRBBxAIAAtBk87PhgRBAxAIAAtBk87PhgRBAhAIAAtB8dXKwwBBABALAAtB7b/JhANBARAIAAtB7b/JhANBBBAIAAtB7b/JhANBABAIAAtB8dXKwwBBABALAAtBk87PhgRBAxAIAAtBk87PhgRBAhAIAAtB8dXKwwBBABALAAtB7b/JhANBARAIAAtB7b/JhANBBBAIAAtB7b/JhANBABAIAAtB8dXKwwBBABALAAtB3cXlxgFBARAIAAtB3cXlxgFBABAIAAtB8dXKwwBBABALAAtBk87PhgRBAxAIAAtBk87PhgRBAhAIAAtB8dXKwwBBABALAAtB8dXKwwBBABALAAtBk87PhgRBAxAIAAtBk87PhgRBAhAIAAtB8dXKwwBBABALAAsCQAJAIA5BBWoiAiAOSA0AIAkgAqxYDQMgBCACQQJ0aigCACICQQBIIA8gAmoiESAPSHMNBCAQQQJqIgIgEEgNBSAJIAKsWA0GAkACQCAEIAJBAnRqKAIAIhJBAU4NACAHIQwMAQtBACECQQAhDQNAIA1B1qrVqgFGDQkgAkEASCARIAJqIgwgEUhzDQogDEECaiILIAxIDQsgCSALrFgNDCAEIAtBAnRqKAIAQQh2QQ9xIgxBAEggByAMaiIMIAdIcw0NIAJBBmohAiAMIQcgEiANQQFqIg1HDQALCyABQdABaiICIAFODQFB7b/JhANBARAIAAtBk87PhgRBAhAIAAsgA6xCMH4iCUIgiKcgCaciB0EfdUcNCiAHQQBIIAIgB2oiByACSEcNCyAHQSpqIgIgB0gNDCAAKQMIIAKsWA0NIAAoAgAgAkECdGpBADYCACAAIAEgAyAMQQcQORoCQCAMQQJIDQAgACABIANBAUEAEBIaCyAAKQMIIAdBEWoiAqxYDQ4gACABIANBICAAKAIAIAJBAnRqKAIAQQEQUBogACABIANBCCAAKAIAIAApAwggBxBwQQAQUBoLIAApAwggBlgNDiAAKAIAIAVBAnRqIAg2AgBBAA8LQfHVysMAQQAQCwALQfme888FQd4AEAgAC0H5nvPPBUHvABAIAAtB8dXKwwBBABALAAtB+Z7zzwVBhAEQCAALQfme888FQYIBEAgAC0H5nvPPBUGBARAIAAtB8dXKwwBBABALAAtB+Z7zzwVB+wAQCAALQe2/yYQDQQQQCAALQe2/yYQDQQAQCAALQfme888FQYwBEAgAC0GB5vGKBEEAEAsAC0Hx1crDAEEAEAsAC0GB5vGKBEEAEAsAC8YVCwJ+AX8BfgJ/AX4BfwF+DX8Bfgd/AX4CQAJAAkAgASkDCCIGQgJYDQACQCAGQgNRDQACQCAFrCIHIAEoAgAiCEEMaigCAKwiCX4iBkIgiKcgBqciCkEfdUcNAAJAIApBAEggCEEIaigCACILIApqIgggC0hHDQAgASAIrCIGIAKsIgwgCUHUgMAAQQAQwgEaAkAgCEELaiINIAhIDQACQCABKQMIIA2sIglYDQAgASgCACANQQJ0akEANgIAAkAgASkDCCIOQgtYDQACQCABKAIAIg9BLGooAgAiC0EeaiIKIAtIDQACQCAOIAqsWA0AQQAhEAJAAkACQCAPIApBAnRqKAIADQAgAkEHaiIKIAJIDQIgDiAKrFgNASAPIApBAnRqKAIARSEQCwJAIA5CMVgNAAJAAkACQAJAAkAgEEEOQQ1BDCAFIA9BvAFqKAIAIAJGGyAPQcABaigCACACRhsgD0HEAWooAgAgAkYbIhEgBUZxQQFHDQAgByAPQQRqKAIAIhKsfiIHQiCIpyAHpyIKQR91Rw0EIApBAEggD0G4AWooAgAiCyAKaiITIAtIRw0DIBJBAUgNACABKAIAIRQgASkDCCEHQQAhCgNAIApBAEggEyAKaiILIBNIRw0DIA8gDiACIAoQSiEVIAcgC6xYDQIgFCALQQJ0aiAVNgIAIBIgCkEBaiIKRw0ACwsCQAJAIBBFDQAgASgCACABKQMIIAggAiARELwBIRMMAQsgASAIEH8hEwsCQCABKQMIIgdCBlgNAAJAIASsQhh+Ig5CIIinIA6nIhZBH3VHDQACQCAWQQBIIAEoAgAiC0EYaigCACIVIBZqIgogFUhHDQACQCAKQQZqIhUgCkgNAAJAIAcgFaxYDQAgCyAVQQJ0aigCACIKDRUCQAJAIAtBBGooAgAiF0EBTg0AQoCAgIBwIQ5CACEGDAELIANBKGwiCkEASCACQTBqIgsgCmoiGCALSHMhGSADrELIAH4iDkIgiKcgDqciGkEfdUchGyAYrCEcIAJB0AFqIh0gAkghHiAFQQFqIh8gBUghICAIQS5qIiEgCEghIiAhrCEOQQAhD0F/IRJBACEKQQAhCwNAAkAgASgCACABKQMIIAIgAyAEIAsQSUEBcUUNACABKAIAIAEpAwggAiADIAQgCxA7IRQgASkDCCEHIAEoAgAhFQJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAIBRBf0oNACAHQglYDQEgGw0CIBpBAEggFUEkaigCACIjIBpqIhQgI0hHDQMgFEETaiIjIBRIDQQgByAjrFgNBSAVICNBAnRqKAIAQQFHDRkgHg0GIAusQjB+IiRCIIinICSnIhRBH3VHDQcgFEEASCAdIBRqIhQgHUhHDQggFSAHIBQQcEEBSA0ZIBkNCSABKQMIIgcgHFgNCiABKAIAIhUgGEECdGooAgBBAUgNGQsgB0IGWA0KIBZBAEggFUEYaigCACIjIBZqIhQgI0hHDQsgFEEUaiIjIBRIDQwgByAjrFgNDSAVICNBAnRqKAIAIhVBAWoiBSAVSA0OIAVBAUgNGCAiDQ8gIA0QAkAgEA0AQQAhFQNAIAEpAwhCA1gNFiABIAYgDCABKAIAQQxqNAIAQdSAwABBABDCARogASkDCCAJWA0XIAEoAgAgDUECdGpBADYCACABKQMIIA5YDRggASgCACAhQQJ0aiAVNgIAIAEgCCADIAQgCyADIB8QIRogE0EASiABIAgQfyIjIBNrIhQgI0hHDRkgFSAPIBQgCkoiIxshDyALIBIgIxshEiAUIAogIxshCiAFIBVBAWoiFUYNGgwACwtBACEVA0AgASkDCEIDWA0SIAEgBiAMIAEoAgBBDGo0AgBB1IDAAEEAEMIBGiABKQMIIAlYDRMgASgCACANQQJ0akEANgIAIAEpAwggDlgNFCABKAIAICFBAnRqIBU2AgAgASAIIAMgBCALIAMgHxAhGiATQQBKIAEoAgAgASkDCCAIIAIgERC8ASIjIBNrIhQgI0hzDRggFSAPIBQgCkoiIxshDyALIBIgIxshEiAUIAogIxshCiAFIBVBAWoiFUYNGQwACwtB8dXKwwBBABALAAtBk87PhgRBBxAIAAtBk87PhgRBAxAIAAtBk87PhgRBAhAIAAtB8dXKwwBBABALAAtB7b/JhANBARAIAAtB7b/JhANBBBAIAAtB7b/JhANBABAIAAtBvcuz9ANBABAIAAtB8dXKwwBBABALAAtB8dXKwwBBABALAAtBh53fPkEDEAgAC0GHnd8+QQIQCAALQfHVysMAQQAQCwALQby32owHQZEBEAgACyABIAIgCBCCARpBvLfajAdBngEQCAALIAEgAiAIEIIBGiABICFBABChARpBvLfajAdBqQEQCAALQfHVysMAQQAQCwALQYHm8YoEQQAQCwALQYHm8YoEQQAQCwALQfHVysMAQQAQCwALQYHm8YoEQQAQCwALQYHm8YoEQQAQCwALQby32owHQa0BEAgACyALQQFqIgsgF0cNAAsgD61CIIYhBiASrUIghiAKrYQhDgsgBiADrYQhBgwWC0Hx1crDAEEAEAsAC0GHnd8+QQIQCAALQYed3z5BAxAIAAtBh53fPkEHEAgAC0Hx1crDAEEAEAsAC0GB5vGKBEEAEAsAC0G+1piVBEEREAgAC0G+1piVBEEBEAgAC0G+1piVBEEFEAgAC0Hx1crDAEEAEAsAC0Hx1crDAEEAEAsAC0G8t9qMB0EZEAgAC0Hx1crDAEEAEAsAC0G6zI7EAUECEAgAC0Hx1crDAEEAEAsAC0GB5vGKBEEAEAsAC0GwmJKRA0EKEAgAC0G8t9qMB0EBEAgAC0G8t9qMB0EFEAgAC0Hx1crDAEEAEAsAC0Hx1crDAEEAEAsAC0KAgICAcCEOAkAgCygCACIjQQFIDQACQCAFQQFqIiEgBUgNACAKQQJGIQUgCkEDRyEfIAMhFEEAIQpBACELAkACQAJAAkACQANAAkACQAJAIAVFDQAgASkDCCEOIAEoAgAhFSADIApHDQEgDkIAUQ0EIBUoAgBBAUwNAQwCCwJAIB8NACADIApHDQILIAEpAwghDiABKAIAIRULIA5CA1gNAyABIAYgDCAVQQxqNAIAQdSAwABBABDCARogASkDCCAJWA0EIAEoAgAgDUECdGpBADYCACABIAggAyAEQQAgCiAhECEaIAEoAgAgASkDCCACIAggChAeIQ8CQAJAIBBFDQAgASgCACABKQMIIAggAiARELwBIRUMAQsgASAIEH8hFQsgE0EASiAVIBNrIhIgFUhHDQUgD0EASCASIA9qIhUgEkhHDQYgCiAUIBUgC0oiDxshFCAVIAsgDxshCwsgIyAKQQFqIgpHDQALIAutQoCAgIBwhCEOIBQhAwwGC0Hx1crDAEEAEAsAC0Hx1crDAEEAEAsAC0GB5vGKBEEAEAsAC0G8t9qMB0H9ARAIAAtBvLfajAdB/AEQCAALAkACQCAKQQJHDQAgI0EBRg0BIAMNASADQQFqICNHDQEMAgsgCkEDRw0AICNBf2ogA0kNAQsgASACIAgQggEaQby32owHQfIBEAgACyADrSEGCyAAIAY3AwggACAONwMAC6QKBAF/AX4DfwF+AkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAgAUHQAWoiBCABSA0AIAKsQjB+IgVCIIinIAWnIgZBH3VHDQEgBkEASCAEIAZqIgYgBEhHDQIgACkDCCIFIAFBB2oiB6xYDQNBACEIIAAoAgAiBCAHQQJ0aigCAA0ZAkAgA0EBcQ0AIAUgBqxYDQUgBCAGQQJ0aigCACEHIAQgBSAGEF4iCEEASCAHIAhqIgggB0hHDQYgBCAFIAYQXSIHQQBIIAggB2oiByAISEcNByAHDQBBACEIIAQgBSABIAIQYkEBcUUNGgsgBUIKWA0HIARBKGooAgAiCEEoaiIHIAhIDQggBSAHrFgNCQJAIAQgB0ECdGooAgBBAUgNACAEIAUgASACEGBBAXFFDQAgACABIAIQPhpBAA8LIAZBH2oiBCAGSA0KIAApAwgiCSAErCIFWA0LAkAgACgCACIDIARBAnRqKAIAIgdBf2pB2ABLDQAgACkDCCAFWA0NIAAoAgAgBEECdGoiACgCACIBQX9qIgQgAU4NDiAAIAQ2AgBBAA8LQQAhCCAHQQBKDRkgBkEpaiIEIAZIDQ4gCSAErCIFWA0PAkAgAyAEQQJ0aigCACIHQX9qQdgASw0AIAApAwggBVgNESAAKAIAIARBAnRqIgAoAgAiAUF/aiIEIAFODRIgACAENgIAQQAPC0EAIQggB0EASg0ZIAkgBkESaiIErCIFWA0SAkAgAyAEQQJ0aigCAEEBSA0AIAApAwggBVgNFCAAKAIAIARBAnRqIgYoAgAiBEF/aiIHIARODRUgBiAHNgIAIAAgAUEHIAJBAEEAEHQaQQAPCyADIAkgBhBeIQRBACEIIAAoAgAgACkDCCAGEF0iB0EASCAEIAdqIgMgBEhHDRUgACABIAIgA0EBShBpQQFxDRkCQCAAKAIAIAApAwggASACELgBQQFxRQ0AIAAgASACQQBBARB6GgwZCyAEIAdMDRYgACgCACAAKQMIQR8QpgFBAEwNFyAAKAIAIAApAwggAkEBEJEBDRcgACABIAJBAUECEHoaDBgLQe2/yYQDQQEQCAALQe2/yYQDQQQQCAALQe2/yYQDQQAQCAALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQd3F5cYBQQEQCAALQd3F5cYBQQAQCAALQfHVysMAQQAQCwALQciZ1qsGQQIQCAALQfHVysMAQQAQCwALQcz6u9wFQTkQCAALQfHVysMAQQAQCwALQZOMkYUGQQgQCwALQZOMkYUGQQcQCAALQcz6u9wFQT4QCAALQfHVysMAQQAQCwALQZOMkYUGQQgQCwALQZOMkYUGQQcQCAALQfHVysMAQQAQCwALQZOMkYUGQQgQCwALQZOMkYUGQQcQCAALQcz6u9wFQewAEAgACyAAIAEgAkEBQQEQehoMAQsgACABIAJBAkEBEHoaIAAoAgAgACkDCEEbEKYBQQBMDQAgACgCACAAKQMIIAJBARCRAUEBSA0AIAAgASACEH0aCwJAIAAoAgAgACkDCEEaEKYBQQFIDQAgACkDCCAGrCIFWA0CIAAoAgAgBkECdGooAgAiBEECSA0AIAApAwggBVgNAyAAKAIAIAZBAnRqQQE2AgAgACABIAJBASAEQX9qEHoaCyAAIAEQFiEICyAIDwtB8dXKwwBBABALAAtBgebxigRBABALAAvGBwECf0EAIQQCQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAgA0EBcUUNACACrCABWg0BIAAgAkECdGooAgAhBAsCQAJAIANBAnENACAEIQUMAQsgACABIAIQXiIFQQBIIAQgBWoiBSAESEcNAgsCQAJAIANBBHENACAFIQQMAQsgACABIAIQXSIEQQBIIAUgBGoiBCAFSEcNAwsCQAJAIANBCHENACAEIQUMAQsgACABIAIQcCIFQQBIIAQgBWoiBSAESEcNBAsCQAJAIANBEHENACAFIQQMAQsgAkEQaiIEIAJIDQUgBKwgAVoNBiAAIARBAnRqKAIAIgRBAEggBSAEaiIEIAVIRw0HCwJAAkAgA0EgcQ0AIAQhBQwBCyACQRFqIgUgAkgNCCAFrCABWg0JIAAgBUECdGooAgAiBUEASCAEIAVqIgUgBEhHDQoLAkACQCADQcAAcQ0AIAUhBAwBCyACQRJqIgQgAkgNCyAErCABWg0MIAAgBEECdGooAgAiBEEASCAFIARqIgQgBUhHDQ0LAkACQCADQYABcQ0AIAQhBQwBCyACQRNqIgUgAkgNDiAFrCABWg0PIAAgBUECdGooAgAiBUEASCAEIAVqIgUgBEhHDRALAkACQCADQYACcQ0AIAUhBAwBCyACQRRqIgQgAkgNESAErCABWg0SIAAgBEECdGooAgAiBEEASCAFIARqIgQgBUhHDRMLAkACQCADQYAEcQ0AIAQhBQwBCyACQRVqIgUgAkgNFCAFrCABWg0VIAAgBUECdGooAgAiBUEASCAEIAVqIgUgBEhHDRYLAkAgA0GAEHENACAFDwsgACABIAIQsAEiA0EASCAFIANqIgMgBUhHDRYgAw8LQfHVysMAQQAQCwALQdvH6b0FQRkQCAALQdvH6b0FQScQCAALQdvH6b0FQTUQCAALQdvH6b0FQccAEAgAC0Hx1crDAEEAEAsAC0Hbx+m9BUHDABAIAAtB28fpvQVB1wAQCAALQfHVysMAQQAQCwALQdvH6b0FQdMAEAgAC0Hbx+m9BUHnABAIAAtB8dXKwwBBABALAAtB28fpvQVB4wAQCAALQdvH6b0FQfcAEAgAC0Hx1crDAEEAEAsAC0Hbx+m9BUHzABAIAAtB28fpvQVBhwEQCAALQfHVysMAQQAQCwALQdvH6b0FQYMBEAgAC0Hbx+m9BUGXARAIAAtB8dXKwwBBABALAAtB28fpvQVBkwEQCAALQdvH6b0FQaMBEAgAC7ELBQF/AX4CfwF+AX8CQAJAAkACQAJAAkACQAJAAkACQAJAAkAgAUHQAWoiBSABSA0AIAKsQjB+IgZCIIinIAanIgdBH3VHDQEgB0EASCAFIAdqIgcgBUhHDQICQAJAIANBAUgNACAEQQRxRQ0AIAAoAgAgACkDCCAHEF1BAUgNACABQR9qIgisIQkDQCADIQUCQCAAIAEgAkECEDVBAXENACAFIQMMAgsgACkDCCIGIAlYDQYCQAJAAkAgACgCACIKIAhBAnRqKAIAQQFIDQAgCiAGIAcQXSEDIAVBAkkNAiAFIANKDQIgACkDCCEGIAAoAgAhCgwBCyAFQQJJDQQLIAVBf2ohAyAKIAYgBxBdQQBKDQELCyAFQX9qIQMLAkAgBEECcUUNACADQQFIDQADQCAAKAIAIAApAwggBxBeQQFIDQEgACABIAJBARA1QQFxRQ0BIANBAUohBSADQX9qIQMgBQ0ADAILCwJAIARBAXFFDQAgA0EBSA0AIAesIQYgB0ECdCEKA0AgACkDCCAGWA0HIAAoAgAgCmooAgBBAUgNASAAIAEgAkEAEDVBAXFFDQEgA0EBSiEFIANBf2ohAyAFDQAMAgsLAkACQCAEQQhxDQAgAyEBDAELAkAgA0EBTg0AIAMhAQwBCyAAIAEgAiADEHMiAUEASiADIAFrIgEgA0hHDQcLIAFBAUgNACAAKAIAIQIgACkDCCEGAkACQCAEQSBxDQAgASEDDAELIAdBEWoiAyAHSA0IIAApAwggA6wiCVgNCSABIAAoAgAgA0ECdGooAgAiBSABIAVIGyIFQQBKQQAgBWsiCkEASEcNCiAGIAlYDQsgCkEASCACIANBAnRqIggoAgAiAyAKaiIKIANIRw0MIAggCjYCACAFQQBKIAEgBWsiAyABSEcNDQsgA0EBSA0AAkACQCAEQcAAcQ0AIAMhAQwBCyAHQRJqIgEgB0gNCCAAKQMIIAGsIglYDQkgAyAAKAIAIAFBAnRqKAIAIgUgAyAFSBsiBUEASkEAIAVrIgpBAEhzDQogBiAJWA0LIApBAEggAiABQQJ0aiIIKAIAIgEgCmoiCiABSHMNDCAIIAo2AgAgBUEASiADIAVrIgEgA0hzDQ0LIAFBAUgNAAJAAkAgBEGAAXENACABIQMMAQsgB0ETaiIDIAdIDQggACkDCCADrCIJWA0JIAEgACgCACADQQJ0aigCACIFIAEgBUgbIgVBAEpBACAFayIKQQBIcw0KIAYgCVgNCyAKQQBIIAIgA0ECdGoiCCgCACIDIApqIgogA0hzDQwgCCAKNgIAIAVBAEogASAFayIDIAFIcw0NCyADQQFIDQACQAJAIARBgAJxDQAgAyEBDAELIAdBFGoiASAHSA0IIAApAwggAawiCVgNCSADIAAoAgAgAUECdGooAgAiBSADIAVIGyIFQQBKQQAgBWsiCkEASHMNCiAGIAlYDQsgCkEASCACIAFBAnRqIggoAgAiASAKaiIKIAFIcw0MIAggCjYCACAFQQBKIAMgBWsiASADSHMNDQsgAUEBSA0AIARBgARxRQ0AIAdBFWoiAyAHSA0HIAApAwggA6wiCVgNCCABIAAoAgAgA0ECdGooAgAiACABIABIGyIAQQBKQQAgAGsiB0EASHMNCSAGIAlYDQogB0EASCACIANBAnRqIgIoAgAiAyAHaiIHIANIcw0LIAIgBzYCACAAQQBKIAEgAGsgAUhzDQwLQQAPC0Htv8mEA0EBEAgAC0Htv8mEA0EEEAgAC0Htv8mEA0EAEAgAC0Hx1crDAEEAEAsAC0Hx1crDAEEAEAsAC0Hz8MuuBkGHARAIAAtB8/DLrgZBpAEQCAALQfHVysMAQQAQCwALQfPwy64GQbIBEAgAC0GTjJGFBkEIEAsAC0GTjJGFBkEHEAgAC0Hz8MuuBkG3ARAIAAu3CQIBfgh/AkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCABQghYDQAgAUIJUQ0BIAOsQsgAfiIEQiCIpyAEpyIFQR91Rw0CIAVBAEggAEEkaigCACIGIAVqIgcgBkhHDQMgB0EDaiIFIAdIDQQgBawgAVoNBSAAIAVBAnRqKAIAIgZBAEggAEEgaigCACIFIAZqIgggBUhHDQYgB0EFaiIGIAdIDQcgBqwgAVoNCCAAIAZBAnRqKAIAIgZBAEggBSAGaiIJIAVIRw0JIAJBMGoiBSACSA0KIANBKGwiA0EASCAFIANqIgogBUhHDQsgCkEBaiIFIApIDQwgBawgAVoNDQJAAkAgACAFQQJ0aigCACILQQFODQBBACECQQAhAwwBC0EAIQVBACEDQQAhAkEAIQYDQCAGQdaq1aoBRg0QIAVBAEggCCAFaiIMIAhIRw0RIAysIAFaDRICQAJAIAAgDEECdGooAgAiDEHkAEgNACAMQZx/aiIMQQBIIAIgDGoiDCACSEcNFSAMIQIMAQsgAyAMIAMgDEobIQMLIAVBBmohBSALIAZBAWoiBkcNAAsLIApBAmoiBSAKSA0SIAWsIAFaDRMCQCAAIAVBAnRqKAIAIghBAUgNAEEAIQVBACEGA0AgBkHWqtWqAUYNFiAFQQBIIAkgBWoiDCAJSEcNFyAMrCABWg0YAkACQCAAIAxBAnRqKAIAIgxB5ABIDQAgDEGcf2oiDEEASCACIAxqIgwgAkhHDRsgDCECDAELIAMgDCADIAxKGyEDCyAFQQZqIQUgCCAGQQFqIgZHDQALCyAHQTtqIgUgB0gNGCAFrCABWg0ZAkACQAJAIAAgBUECdGooAgBBf2oOAgABAgsgA0EBaiIFIANIDRwgBUECbSEDDAELIANBgICAgARqQX9MDRwgA0EBdCEDCyACQQBIIAMgAmoiBSADSEcNHCAKQRlqIgMgCkgNHSADrCABWg0eIAAgA0ECdGooAgAiA0EASiAFIANrIgMgBUhHDR8gA0EAIANBAEobDwtB8dXKwwBBABALAAtB8dXKwwBBABALAAtBk87PhgRBBxAIAAtBk87PhgRBAxAIAAtBk87PhgRBAhAIAAtB8dXKwwBBABALAAtBl5aYtgZBARAIAAtBk87PhgRBAhAIAAtB8dXKwwBBABALAAtBl5aYtgZBChAIAAtBvcuz9ANBARAIAAtBvcuz9ANBABAIAAtBl5aYtgZBGxAIAAtB8dXKwwBBABALAAtBl5aYtgZBJhAIAAtBl5aYtgZBJBAIAAtB8dXKwwBBABALAAtBl5aYtgZBLBAIAAtBl5aYtgZBxgAQCAALQfHVysMAQQAQCwALQZeWmLYGQdEAEAgAC0GXlpi2BkHPABAIAAtB8dXKwwBBABALAAtBl5aYtgZB1wAQCAALQZPOz4YEQQIQCAALQfHVysMAQQAQCwALQZeWmLYGQfcAEAgAC0GXlpi2BkGFARAIAAtBl5aYtgZBjAEQCAALQZeWmLYGQZEBEAgAC0Hx1crDAEEAEAsAC0GXlpi2BkGLARAIAAufFggIfwF+An8Dfgl/AX4LfwF+AkACQAJAIANBAUgNACACQYCAgHBqQYCAgGBJDQEgAUEwaiIFIAJBKGwiBmoiB0EYaiIIIAdIIQkgB0EeaiIKIAdIIQsgBkEASCAHIAVIcyEMIAKsQsgAfiINQiCIpyANpyIOQR91RyEPIAesIRAgCKwhESAKrCESIAJBB3QhEyACQQZ0IRQgBSABSCEVIAJBgICAeGpB////b0shFkEAIRcCQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkADQCAAKQMIIg1CF1QNEiAXQQFqIRcgACgCACIYQdgAaigCACEZQQAhGkEAIRtBACEGAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAA0AgFCAGaqxCA34iHEIgiKcgHKciBUEfdUcNASAFQQBIIBkgBWoiBSAZSEcNAiAFQQFqIh0gBUgNAyANIB2sWA0EAkAgGCAdQQJ0aigCAEUNACANIAWsWA0GIBggBUECdGo0AgBCGH4iHEIgiKcgHKciBUEfdUcNByAFQQBIIBhBGGooAgAiHSAFaiIFIB1IRw0IIAVBBWoiHSAFSA0JIA0gHaxYDQogG0EBaiEbIBogGCAdQQJ0aigCAEEBRmohGgsgBkEBaiIGQcAARw0ACyAYIA0gASACECgiBkGAgICABGpBf0wNCSAVDQogDA0LIAApAwgiDSAQWA0MIAAoAgAiBSAHQQJ0Ih5qKAIAIh1BAEggBkEBdCIGIB1qIh8gBkhHDQ0gDUImWA0OIBZFDQ8gE0EASCAFQZgBaigCACIdIBNqIgYgHUhHDRAgBkEBaiIdIAZIDREgDSAdrFgNEiAFIB1BAnRqKAIAIQYCQAJAIAUgDSABIAIQqAEiBUEASA0AIAVBAmoiHSAFSA0VIAApAwgiDSAdrVgNFiALDRcgDSASWA0YIAAoAgAiGCAKQQJ0aigCACIFQf////97TA0ZIAVBDCAFQQxIG0EBdCIFQSBPDRogGCAdQQJ0aigCACAFdUEDcSEZDAELQQAhGSALDRoLIAApAwggElgNGiAAKAIAIApBAnRqIh0oAgAiBUEBaiIYIAVIDRsgHSAYNgIAAkAgBkEBRw0AQQAhBSAbQQRIDR4gGkEFTg0eIB8gGkEBdEEFak4hBQweCyAGQQFKDRxBACEFIBtBBUgNHSAaQQJKDR0gHyAaQQNsQQdqTiEFDB0LQZLZsaEEQQQQCAALQZLZsaEEQQAQCAALQeH6r4gHQQ8QCAALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQYed3z5BBxAIAAtBh53fPkEDEAgAC0GHnd8+QQIQCAALQfHVysMAQQAQCwALQeH6r4gHQTEQCAALQb3Ls/QDQQEQCAALQb3Ls/QDQQAQCAALQfHVysMAQQAQCwALQeH6r4gHQTAQCAALQfHVysMAQQAQCwALQZXqq8kAQQQQCAALQZXqq8kAQQAQCAALQeH6r4gHQcEAEAgAC0Hx1crDAEEAEAsAC0Hh+q+IB0HUABAIAAtB8dXKwwBBABALAAtB4fqviAdB3AAQCAALQfHVysMAQQAQCwALQeH6r4gHQdcAEAgAC0Hh+q+IB0HRABAKAAtB4fqviAdB5wAQCAALQZOMkYUGQQgQCwALQZOMkYUGQQcQCAALIBtBB0ogH0EJSnEgGkECSHEhBQtBASEgQQQhIQJAAkACQCAEDgMAAQIBC0EBISAgGUECRiAFIBkbDQELIAApAwgiDUIKWA0QIAAoAgAiGEEoaigCACIdQQ9qIgUgHUgNDyANIAWsWA0OQQAhICAYIAVBAnRqKAIAIiFBAUgNEQsgBkEDRyAgciEiQYG+qFAhI0EAISRBfyElA0ACQCAAICAQeCIbQX9MDQACQAJAIAApAwgiHEIAUQ0AAkAgACgCACIZKAIAIiZBAUgNACAcQhdUDQIgGUHYAGooAgAhGEEBISdBACEaQQAhHwJAA0ACQAJAIB9BgICAEEYNACAfQQFqIR9BACEGAkACQAJAA0ACQCAaIAZqrEIDfiINQiCIpyANpyIFQR91Rg0AQZLZsaEEQQQQCAALAkAgBUEASCAYIAVqIgUgGEhHDQAgBUEBaiIdIAVIDQIgHCAdrFgNAwJAIBkgHUECdGooAgBFDQAgHCAFrFgNBSAZIAVBAnRqKAIAIBtGDQkLIAZBAWoiBkHAAEYNBgwBCwtBktmxoQRBABAIAAtB8e3J/ABBDhAIAAtB8dXKwwBBABALAAtB8dXKwwBBABALAAtBktmxoQRBBhAIAAsgGkHAAGohGiAfICZIIScgHyAmRw0ACwsgJ0EBcQ0DCwJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAIBxCGVgNACAbrCIcQgZ+Ig1CIIinIA2nIgVBH3VHDQEgBUEASCAZQeQAaigCACIGIAVqIgUgBkhHDQIgBUEEaiIGIAVIDQMgACkDCCAGrFgNBCAAKAIAIAZBAnRqIgYoAgAiBUEBaiIdIAVIDQUgBiAdNgIAQQAhBSAAIAEgAiAbEGUhBgJAICINACAAKQMIIihCBlgNByAcQhh+Ig1CIIinIA2nIgVBH3VHDQggBUEASCAAKAIAIhhBGGooAgAiHSAFaiIFIB1IRw0JIAVBAWoiHSAFSA0KICggHaxYDQsgGCAdQQJ0ajQCAELQAH4iDUIgiKcgDaciBUEfdUcNDAsgBUEASiAGIAVrIgUgBkhHDQwgGyAlIAUgI0oiBhshJSAFICMgBhshIwwPC0Hx1crDAEEAEAsAC0Hh+q+IB0HYARAIAAtB4fqviAdB1AEQCAALQeH6r4gHQdMBEAgAC0GTjJGFBkEIEAsAC0GTjJGFBkEHEAgAC0Hx1crDAEEAEAsAC0GHnd8+QQcQCAALQYed3z5BAxAIAAtBh53fPkECEAgAC0Hx1crDAEEAEAsAC0Hh+q+IB0HrARAIAAtB4fqviAdB3gEQCAALQfHVysMAQQAQCwALQfHVysMAQQAQCwALICRBAWoiJCAhRw0ACyAlQX9MDRACQCAgRQ0AIAAgASACEIEBGgsgACACICUQhAEaIAAgAUESIAIgJUEAEHQaAkAgACkDCCINQglYDQAgDw0CIA5BAEggACgCACIFQSRqKAIAIh0gDmoiBiAdSEcNAyAGQTRqIh0gBkgNBCANIB2sWA0FAkAgBSAdQQJ0aigCAEEBSA0AICWsQhh+IhxCIIinIBynIgZBH3VHDQcgBkEASCAFQRhqKAIAIh0gBmoiBiAdSEcNCCAGQQNqIh0gBkgNCSANIB2sWA0KIAUgHUECdGpBAWotAABBD3ENACAJDQsgDSARWA0MIAUgCEECdGpBAmotAABBEHENACAAKQMIIBBYDQ0gACgCACAeaiIGKAIAIgVBAWoiHSAFSA0OIAYgHTYCAAsgFyADRw0BDBELC0Hx1crDAEEAEAsAC0GTzs+GBEEHEAgAC0GTzs+GBEEDEAgAC0GTzs+GBEECEAgAC0Hx1crDAEEAEAsAC0GHnd8+QQcQCAALQYed3z5BAxAIAAtBh53fPkECEAgAC0Hx1crDAEEAEAsAC0Hh+q+IB0GuAhAIAAtB8dXKwwBBABALAAtBk4yRhQZBCBALAAtBk4yRhQZBBxAIAAtB8dXKwwBBABALAAtByJnWqwZBAhAIAAtB8dXKwwBBABALAAtBAA8LIAApAwhCFlgNAEGS2bGhBEEGEAgAC0Hx1crDAEEAEAsAC6MNBQF/AX4BfwJ+Dn8CQAJAIAFBCmoiBSABSA0AAkAgACkDCCAFrCIGWA0AIAAoAgAgBUECdGogAjYCAAJAIAFBJGoiByABSA0AAkAgACkDCCAHrFgNACAAKAIAIAdBAnRqIAI2AgACQCABQTBqIgcgAUgNAAJAIAKsIghCKH4iCUIgiKcgCaciCkEfdUcNAAJAIApBAEggByAKaiILIAdIRw0AAkAgACkDCCIJQghYDQACQCAJQglRDQACQCAIQsgAfiIIQiCIpyAIpyIHQR91Rw0AAkAgB0EASCAAKAIAIgpBJGooAgAiDCAHaiIHIAxIRw0AAkAgB0EBaiIMIAdIDQACQCAJIAysWA0AAkAgCiAMQQJ0aigCACIMQQBIIApBIGooAgAiDSAMaiIOIA1IRw0AAkAgB0ECaiIMIAdIDQACQCAJIAysWA0AIAogDEECdGooAgAiD0EAIA9BAEobIRAgC6whCEEAIRFBACESAkACQAJAA0ACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAgESAQRg0AIA5BAWoiByAOSA0BIAApAwggB6xYDQIgACgCACAHQQJ0aigCACITQQFIDRcgDkECaiIUIA5IDRYgEkEgIBJBIEkbQQNsQaB/aiEVQQAhByATIRYgEiEMA0AgFSAHakUNLQJAIAMgDHZBAXFFDQAgB0EASCAUIAdqIgogFEhHDQUgCkECaiIXIApIDQYgACkDCCIJIBesWA0HIAkgCFgNCAJAIAAoAgAiDSALQQJ0aigCACANIBdBAnRqKAIATg0AIBEgD04PCyAJIAqsWA0JIAkgCkEBaiIXrFgNCiAAIAFBACANIApBAnRqKAIAIA0gF0ECdGooAgAgBBAcGgsgB0EDaiEHIAxBAWohDCAWQX9qIhYNAAwYCwsgACgCACAAKQMIIAEgAhAoIQcgACkDCCIJQgpYDQggACgCACINQShqKAIAIgxBDGoiCiAMSA0JIAkgCqxYDQogDSAKQQJ0aigCACIKQQBIIAcgCmoiCiAHSEcNCyAAKQMIIAhYDQwgCkEASCAAKAIAIAtBAnRqIgwoAgAiByAKaiIKIAdIRw0NIAwgCjYCACALQQRqIgcgC0gNDiAAKQMIIglCClgNDyAAKAIAIg1BKGooAgAiDEENaiIKIAxIDRAgCSAKrFgNESAAKQMIIAesWA0SIA0gCkECdGooAgAiCkEASCAAKAIAIAdBAnRqIgwoAgAiByAKaiIKIAdIRw0TIAwgCjYCACAAIAEgAiAEEFIaIAApAwggBlgNFCAAKAIAIAVBAnRqQX82AgAgECAPTg8LQbu71fAGQSYQCAALQfHVysMAQQAQCwALQbu71fAGQTsQCAALQbu71fAGQToQCAALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQfHVysMAQQAQCwALQciZ1qsGQQIQCAALQfHVysMAQQAQCwALQbu71fAGQfgAEAgAC0GTjJGFBkEIEAsAC0GTjJGFBkEHEAgAC0G7u9XwBkGJARAIAAtB8dXKwwBBABALAAtByJnWqwZBAhAIAAtB8dXKwwBBABALAAtBk4yRhQZBCBALAAtBk4yRhQZBBxAIAAtBgebxigRBABALAAsgEkEgIBJBIEkbQWBqIQcgEyEMIBIhCgNAIAdFDRYCQCADIAp2QQFxDQAgB0EBaiEHIApBAWohCiAMQX9qIgwNAQwCCwtBu7vV8AZBPBAIAAsgE0EASCASIBNqIgwgEkhHDQEgE6xCA34iCUIgiKcgCaciB0EfdUcNAiAHQQJqIgogB0gNAyARQQFqIREgDiAKaiIHIA5IIQ0gDCESIAchDiANIApBAEhGDQALQbu71fAGQfAAEAgAC0G7u9XwBkHrABAIAAtBu7vV8AZB9AAQCAALQbu71fAGQfIAEAgAC0Hx1crDAEEAEAsAC0GTzs+GBEECEAgAC0G7u9XwBkESEAgAC0Hx1crDAEEAEAsAC0GTzs+GBEECEAgAC0GTzs+GBEEDEAgAC0GTzs+GBEEHEAgAC0Hx1crDAEEAEAsAC0Hx1crDAEEAEAsAC0G9y7P0A0EAEAgAC0G9y7P0A0EEEAgAC0G9y7P0A0EBEAgAC0GB5vGKBEEAEAsAC0G7u9XwBkEJEAgAC0GB5vGKBEEAEAsAC0G7u9XwBkEDEAgAC0G7u9XwBkEwEAoAC7sPAwF+B38CfgJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAIAApAwhCHVgNACACrELvPX4iA0IgiKcgA6ciAkEfdUcNASACQQBIIAAoAgBB9ABqKAIAQf//P3EiBCACaiICIARIRw0CIAJBDWoiBCACSA0DIAApAwhCHVgNBCAAKAIAQfQAaiAENgIAAkACQCAAKQMIQh5UDQACQCAAKQMIQh5UDQAgACgCAEH0AGoiAiACKAIAIgRBDXQgBHMiBEERdiAEcyIEQQV0IARzNgIAIAIgAigCACIEQQ10IARzIgRBEXYgBHMiBEEFdCAEczYCACACIAIoAgAiBEENdCAEcyIEQRF2IARzIgRBBXQgBHM2AgAgAiACKAIAIgRBDXQgBHMiBEERdiAEcyIEQQV0IARzNgIAIAApAwgiA0IXVg0CQfHVysMAQQAQCwALQYHm8YoEQQAQCwALQfHVysMAQQAQCwALAkACQAJAAkAgACgCACICQdwAaigCACIEQRBqIgUgBE4NACADIAStWA0JIARBAWoiACAESA0MIAMgAK1YDQogAiAEQQJ0aigCACACIABBAnRqKAIASA0BAkAgBEECaiIAIARIDQAgAyAArVgNCiAAQQFqIgUgAEgNDSADIAWtWA0LIAIgAEECdGooAgAgAiAFQQJ0aigCAEgNAiAEQQRqIgAgBEgNACADIACtWA0KIABBAWoiBSAASA0NIAMgBa1YDQsgAiAAQQJ0aigCACACIAVBAnRqKAIASA0CIARBBmoiACAESA0AIAMgAK1YDQogAEEBaiIEIABIDQ0gAyAErVgNCyACIABBAnRqKAIAIAIgBEECdGooAgBIDQJB+eahzANBxgAQCAALQfnmocwDQSIQCAALIAMgBKxYDQogAyAEQQFqIgasWA0MIAIgBEECdGooAgAiByACIAZBAnRqKAIAIgJODQIgB0EASCAFIAdqIgYgBUhGDQEMHgtB+eahzANBORAIAAsgB0EASiACIAdrIgcgAkhHDQsgACAGIAcQeRoLIAApAwgiAyAEQQJqIgKsWA0HIAMgBEEDaiIHrFgNCQJAIAAoAgAiBiACQQJ0aigCACICIAYgB0ECdGooAgAiB04NACAFQaABaiIGIAVIDRsgAkEASCAGIAJqIgggBkhzDRwgAkEASiAHIAJrIgIgB0hzDQsgACAIIAIQeRoLIAApAwgiAyAEQQRqIgKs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QQBIIAIgBGoiCCACSEYNB0HB45qlBkGvARAIAAsgACABIAAgAkECdGooAgAiAkEAIAJBAEobEGYPCwJAIAKsIAFaDQAgACACQQJ0aigCAA8LQfHVysMAQQAQCwALAkAgBKwgAVoNACAAIARBAnRqKAIAIQQgACABIAIgA0EQEJUBIgJBAEggBCACaiIIIARIRg0FQcHjmqUGQYsBEAgAC0Hx1crDAEEAEAsACwJAAkACQAJAAkACQAJAAkACQCACrCABWg0AIAdBEmoiBCAHSA0BIASsIAFaDQIgACAEQQJ0aigCACIEQQBIIAAgAkECdGooAgAiBSAEaiICIAVIRw0DIAdBE2oiBCAHSA0EIASsIAFaDQUgACAEQQJ0aigCACIEQQBIIAIgBGoiBCACSEcNBiAHQRRqIgIgB0gNByACrCABWg0IIAAgAkECdGooAgAiAkEASCAEIAJqIgggBEhGDQxBweOapQZB7wAQCAALQfHVysMAQQAQCwALQcHjmqUGQfkAEAgAC0Hx1crDAEEAEAsAC0HB45qlBkHxABAIAAtBweOapQZB/gAQCAALQfHVysMAQQAQCwALQcHjmqUGQfAAEAgAC0HB45qlBkGDARAIAAtB8dXKwwBBABALAAsgACACQQJ0aigCAA8LAkACQAJAIAJBJGoiAqwgAVoNACAAIAJBAnRqKAIAIgJBACACQQBKGyICQQBIIAQgAmoiAiAESEcNASACrCABWg0CIAAgAkECdGooAgAPC0Hx1crDAEEAEAsAC0HB45qlBkHFABAIAAtB8dXKwwBBABALAAsgBKwgAVoNASAAIARBAnRqKAIAIQQgACABIAIgAxC2ASICQQBIIAQgAmoiCCAESEYNAEHB45qlBkE2EAgACyAIDwtB8dXKwwBBABALAAsCQCACrCABWg0AIAAgAkECdGooAgAPC0Hx1crDAEEAEAsACwJAIAKsIAFaDQAgACACQQJ0aigCAA8LQfHVysMAQQAQCwALAkAgAqwgAVoNACAAIAJBAnRqKAIADwtB8dXKwwBBABALAAvuDwQBfg5/AX4CfwJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAgACkDCCIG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JEEMbCIAQQBIIAQoAggiKEHgAGooAgAiASAAaiIAIAFIRw0AAkAgByAArFgNACAoIABBAnRqICY2AgACQCAAQQFqIgEgAEgNAAJAIA8NAAJAIAQpAxAiByAiWA0AAkAgByABrFgNACAEKAIIIiggAUECdGogKCAOQQJ0aigCADYCAAJAIABBAmoiASAASA0AAkAgBCkDECIHICNYDQACQCAHIAGsWA0AIAQoAggiKCABQQJ0aiAoIAlBAnRqKAIANgIAAkAgAEEDaiIBIABIDQACQCAEKQMQIgcgIVgNAAJAIAcgAaxYDQAgBCgCCCIoIAFBAnRqICggIEECdGooAgA2AgACQCAAQQRqIgEgAEgNAAJAIA0NAAJAIAQpAxAiByAfWA0AAkAgByABrFgNACAEKAIIIiggAUECdGogKCAMQQJ0aigCADYCAAJAIABBBWoiASAASA0AAkAgCw0AAkAgBCkDECIHIB5YDQACQCAHIAGsWA0AIAQoAggiKCABQQJ0aiAoIApBAnRqKAIANgIAAkAgAEEGaiIpIABIDQACQCAEKQMQIgcgHVgNAAJAIAcgG1gNAAJAIAQoAggiASAaQQJ0ajQCAELoB34iKkIgiKcgKqciKEEfdUcNAAJAIChBAEggASAcQQJ0aigCACIrIChqIiggK0hHDQACQCAHIBlYDQACQCABIBhBAnRqNAIAQsCEPX4iKkIgiKcgKqciK0EfdUcNAAJAICtBAEggKCAraiIrIChIRw0AAkAgByAprFgNACABIClBAnRqICs2AgACQCAAQQdqIgEgAEgNAAJAIAQpAxAiByAXWA0AAkAgByABrFgNACAEKAIIIiggAUECdGogKCAWQQJ0aigCADYCAAJAIABBCGoiASAASA0AAkAgBCkDECIHIBVYDQACQCAHIAGsWA0AIAQoAggiKCABQQJ0aiAoIBRBAnRqKAIANgIAAkAgAEEJaiIBIABIDQACQCAEKQMQIgcgE1gNAAJAIAcgAaxYDQAgBCgCCCIoIAFBAnRqICggEkECdGooAgA2AgACQCAAQQpqIgEgAEgNAAJAIAQpAxAiByARWA0AAkAgByABrFgNACAEKAIIIiggAUECdGogKCAQQQJ0aigCADYCAAJAIABBC2oiASAASA0AAkAgBCkDECABrFgNACAEKAIIIAFBAnRqICU2AgAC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");

  // web/js/base.js
  var base_default = { cards: cards_default, spirits: spirits_default, aspects: aspects_default, fear: fear_default, blight: blight_default, boards: boards_default, adversaries: adversaries_default, scenarios: scenarios_default, scripts: scripts_default, weights: weights_default, wasm: engine_default };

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
        const body2 = many(node.body, true);
        return [row(63, SCOPES[node.scope], node.times, 1, 0, 0, node.scope === "players" ? 1 : 0, body2.length), ...body2];
      }
      if (node.op === "pay") {
        const body2 = many(node.body, inLand);
        return [row(39, node.n, 0, 1, 0, 0, 0, body2.length), ...body2];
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
    mourn: [47, "Killing with a power costs one presence and one energy, or two presence"],
    ways: [48, "Two of its lands count as adjacent in every action"],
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
  function scriptFor(scripts, spirit, aspect, id2) {
    if (id2 === "none") return null;
    const mine2 = (scripts || []).filter((x) => x.spirit === spirit);
    const named = mine2.find((x) => x.id === id2);
    if (named) return named;
    const own = mine2.filter((x) => (x.aspect || "") === (aspect || "") && x.trust);
    const best = own.sort((a, b) => b.gain - a.gain)[0];
    return best ? { ...best, ...!best.style && { lean: "mixed", draft: "mixed" }, turns: best.turns.slice(0, best.trust) } : null;
  }
  var LEANS = { top: 1, bottom: 2 };
  var DRAFTS = { major: 1, minor: 2, free: 3 };
  function readLine(spirit, text) {
    const hit = /^\s*G?\s*([\d|]+)\s*([TtBb]*)\s*([mM]*)\s*$/.exec(text || "");
    if (!hit) throw new FxError(`cannot read "${text}": write it like G2BB or G3T m`);
    const parts = hit[1].split("|");
    const picks2 = [];
    let at2 = 0;
    for (const g of spirit.growth) {
      const list2 = g.options.length === g.pick ? g.options.map((_, k) => k + 1) : [...parts.shift() || ""].map(Number);
      if (list2.length !== g.pick || new Set(list2).size !== list2.length || list2.some((k) => !(k >= 1 && k <= g.options.length))) throw new FxError(`"${text}": this spirit picks ${g.pick} of ${g.options.length} here`);
      picks2.push(...list2.map((k) => at2 + k - 1));
      at2 += g.options.length;
    }
    if (parts.length) throw new FxError(`"${text}" names too many growth groups`);
    return { picks: picks2, tracks: hit[2].toUpperCase(), gain: hit[3] };
  }
  function planWords(spirit, script, follow, wish, cardIndex) {
    const out = Array(128).fill(0);
    if (!script || !follow) return out;
    out[0] = LEANS[script.lean] || 0;
    out[1] = DRAFTS[script.draft] || 0;
    out[2] = Math.min(8, script.turns.length);
    out[4] = follow;
    out[5] = wish;
    script.turns.slice(0, 8).forEach((t2, k) => {
      const row = 16 + k * 8;
      const line = t2.growth ? readLine(spirit, t2.growth) : { picks: [], tracks: "", gain: "" };
      out[row] = line.picks.reduce((a, x) => a | 1 << x, 0);
      [...line.tracks].forEach((c, i) => {
        out[row + 1] |= ({ T: 1, B: 2 }[c] || 0) << i * 2;
      });
      [...line.gain].forEach((c, i) => {
        out[row + 2] |= ({ m: 1, M: 2 }[c] || 0) << i * 2;
      });
      (t2.play || []).slice(0, 5).forEach((name, i) => {
        if (/^none$/i.test(name)) {
          out[row + 3] = -1;
          return;
        }
        const c = cardIndex(name);
        if (c === void 0) throw new FxError(`no card called "${name}"`);
        out[row + 3 + i] = c + 1;
      });
    });
    return out;
  }
  function movesFirst(rows) {
    if (rows.some((r) => (r[0] === 6 || r[0] === 7) && r[6] !== 1 && r[1] >= 2 && r[5] & 8)) return 1;
    const k = rows.findIndex((r) => (r[0] === 6 || r[0] === 7) && r[6] !== 1);
    return k >= 0 && rows.slice(k + 1).some((r) => r[0] === 60 || r[0] === 63 || r[0] <= 5) ? 1 : 0;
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
    const byName = new Map(data2.cards.map((c) => [c.name.toLowerCase(), c.id]));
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
        movesFirst(fxRows.slice(at3, at3 + len)),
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
    const brain = { rolls: 0, ahead: 2, width: 5, simThink: 0, ...cfg.brain };
    head[38] = block(spirits.flatMap((s, p) => guard(`${s.name} script`, () => planWords(s, cfg.scripts?.[p], brain.follow ?? 1, brain.wish ?? 100, (name) => index.get(byId.has(name) ? name : byName.get(name.toLowerCase()))))));
    head[40] = room(size2 + n * 64 * 3 + 16 + 5 * 160 + cards.length * 6 + 8);
    head[41] = room(256);
    head[46] = room(N * 16);
    head[47] = head[48] = head[49] = -1;
    head[42] = brain.rolls;
    head[43] = brain.ahead;
    head[44] = brain.width;
    head[45] = brain.simThink;
    head[2] = room(size2 * 16);
    head[24] = room(games * 12);
    head[26] = room(log);
    head[27] = log;
    head[37] = opts.log ? 1 : 0;
    return { names: spirits.map((s) => s.name), head, blocks: mem, words: at2, map, cards, size: size2, games, adversary: adv, fearList, blightList, players: n, order };
  }

  // web/js/store.js
  var KEY = "island-lab-1";
  var KINDS = ["adversaries", "scenarios", "spirits", "aspects", "cards", "scripts"];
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
  var BRAINS = { quick: {}, careful: { rolls: 8, ahead: 8 } };
  var scriptOf = (seat) => scriptFor(data().scripts, seat.spirit, seat.aspect, seat.script);
  function config(table = state.table, change = {}) {
    const sc = table.scenario ? find("scenarios", table.scenario) : null;
    return {
      spirits: table.seats.map(spiritOf),
      scripts: table.seats.map(scriptOf),
      brain: BRAINS[table.ai],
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
    const how = (s) => s.script && s.script !== "none" ? ` (${scriptOf(s)?.name ?? "no script"})` : s.script ? " (no script)" : "";
    return `${t2.seats.map((s) => spiritOf(s).name + how(s)).join(" + ")} vs ${foe}${sc}${t2.ai === "careful" ? ", careful AI" : ""}`;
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
      const scr = data().scripts.filter((x) => x.spirit === s.spirit && (!x.aspect || x.aspect === s.aspect));
      return `<div class="seat"><i class="dot" style="background:${SEAT[i]}"></i><select id="sp${i}" aria-label="Spirit ${i + 1}">${spiritOptions(s.spirit)}</select><select id="bd${i}" aria-label="Board for spirit ${i + 1}">${options(BOARDS.map((b) => [b, b]), s.board)}</select>${t2.seats.length > 1 ? `<button class="x" data-drop="${i}" aria-label="Remove spirit ${i + 1}">×</button>` : "<span></span>"}
      ${asp.length ? `<select id="as${i}" class="wide" aria-label="Aspect for spirit ${i + 1}">${options([["", "No aspect"], ...asp.map((a) => [a.id, `${a.name}${a.unsure ? " (rough)" : ""}`])], s.aspect)}</select>` : ""}
      ${scr.length ? `<select id="sc${i}" class="wide" aria-label="Script for spirit ${i + 1}">${options([["", "Script: AI decides"], ...scr.map((x) => [x.id, `Script: ${x.name}`]), ["none", "No script"]], s.script || "")}</select>` : ""}</div>`;
    }).join("")}
  <div class="foe"><select id="adv" aria-label="Adversary">${options(data().adversaries.map((a) => [a.id, a.id === "none" ? a.name : `vs ${a.name}`]), t2.adversary)}</select>
    <select id="lvl" aria-label="Adversary level">${options(Array.from({ length: adv.levels.length + 1 }, (_, k) => [k, `Level ${k}`]), t2.level)}</select>
    <select id="scn" class="wide" aria-label="Scenario or house rules">${options([["", "No scenario"], ...data().scenarios.map((s) => [s.id, s.name])], t2.scenario)}</select>
    <select id="ai" class="wide" aria-label="How hard the AI thinks">${options([["quick", "Quick AI, for many games"], ["careful", "Careful AI, plays better, takes seconds a game"]], t2.ai || "quick")}</select></div>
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
        delete seat.script;
      } else if (id2.startsWith("as")) {
        seat.aspect = v;
        delete seat.script;
      } else if (id2 === "ai") t2.ai = v;
      else if (id2.startsWith("sc") && seat) {
        if (v) seat.script = v;
        else delete seat.script;
      } else if (id2.startsWith("bd")) {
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
    const cards = c.cards.map((card2, k) => {
      const r = mem.subarray(c.head[25] + k * 6, c.head[25] + k * 6 + 6);
      return { id: card2.id, name: card2.name, innate: !!card2.innate, held: r[0], played: r[1], used: r[2], wins: r[3], seen: r[4], value: r[5] };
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
  async function playOne(cfg, seed) {
    await ready;
    if (cfg.brain?.rolls) {
      await open();
      if (workers.length) {
        const out = await batch(cfg, { games: 1, seed, log: true });
        return { ...out, game: compileGame(cfg, data(), { games: 1, log: true }) };
      }
    }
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
    const chunk = cfg.brain?.rolls ? 1 : Math.max(5, Math.min(25, Math.ceil(games / 20)));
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
    const card2 = (c) => game2.cards[c]?.name ?? "?";
    switch (e.code) {
      case 1:
        return { kind: "turn", text: `Turn ${e.a}` };
      case 2:
        return { kind: "growth", text: `${who(e.a)} grows: option ${growthNames(e.b).join(" and ") || "none"}` };
      case 3:
        return { kind: "play", text: `${who(e.a)} plays ${card2(e.b)}` };
      case 4:
        return { kind: "power", land: e.c < 100 ? e.c : void 0, text: `${who(e.a)} uses ${card2(e.b)}${e.c >= 100 ? e.c - 100 === e.a ? "" : ` on ${who(e.c - 100)}` : ` in ${at2(e.c)}`}` };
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
        return { kind: "growth", text: `${who(e.a)} gains ${card2(e.b)}` };
      case 19:
        return { kind: "fear", text: `Fear card: ${game2.fearList[e.a]?.name} (Terror Level ${e.b})` };
      case 20:
        return { kind: "invader", text: e.a === 3 ? `Explore ${invaderCard(e.b)}` : `${{ 1: "Ravage", 2: "Build", 4: "Extra build" }[e.a]} ${invaderCard(e.b) || "—"}${e.c ? `, ${invaderCard(e.c)}` : ""}` };
      case 21:
        return { kind: "good", land: e.a, text: `${PIECE[e.b] || "Token"} added in ${at2(e.a)}` };
      case 22:
        return { kind: "move", land: e.a, text: `${who(e.b)}'s Incarna moves to ${at2(e.a)}` };
      case 23:
        return { kind: "growth", text: `${who(e.a)} forgets ${card2(e.b)}` };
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
  var drawing = 0;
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
    const now = ++drawing;
    const slow = state.table.ai === "careful";
    el.innerHTML = `<p class="wait">${slow ? "The careful AI is playing a game. One spirit takes a few seconds, two take up to half a minute…" : "Playing a game…"}</p>`;
    const r = await playOne(config(), state.seed);
    if (now !== drawing || location.hash.slice(1) && location.hash !== "#watch") return;
    load(state.seed, r);
    frame(el);
  }
  function load(seed, r) {
    state.seed = seed;
    save();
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
    const hunt = async (want) => {
      const now = ++drawing, slow = state.table.ai === "careful";
      const most = slow ? 12 : 60, by = slow && want !== null ? 4 : 1;
      stopWatch();
      if (slow) toast("The careful AI is playing…");
      for (let k = 1; k <= most; k += by) {
        const tries = await Promise.all(Array.from({ length: by }, (_, i2) => playOne(config(), state.seed + k + i2)));
        if (now !== drawing || !$("#board")) return;
        const i = tries.findIndex((r) => want === null || r.rows[0].win === 1 === want);
        if (i >= 0) {
          load(state.seed + k + i, tries[i]);
          at = 0;
          frame(el);
          return;
        }
      }
      toast(`No ${want ? "win" : "loss"} in the next ${most} games.`);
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

  // web/js/scripts.js
  var LEAN = { top: "Top track", bottom: "Bottom track", mixed: "Both tracks" };
  var DRAFT = { major: "majors", minor: "minors", free: "free minors", mixed: "both" };
  var ORIGIN = {
    notes: "Adapted from a regular player's notes.",
    guide: "Based on a published guide.",
    draft: "A first draft from the spirit's growth, tracks and cards. Not checked against a guide.",
    mine: "Your own script."
  };
  var open2 = "";
  var edit = null;
  var busy2 = false;
  var result = null;
  var seatFor = (x) => state.table.seats.find((s) => s.spirit === x.spirit && (!x.aspect || s.aspect === x.aspect));
  var bodyOf = (x) => applyAspect(find("spirits", x.spirit), x.aspect && find("aspects", x.aspect));
  var inUse = (x) => seatFor(x)?.script === x.id;
  function decode(spirit, text) {
    const { picks: picks2, tracks, gain } = readLine(spirit, text);
    const all = spirit.growth.flatMap((g) => g.options);
    const says2 = picks2.map((k) => explain(all[k], { land: false }).text).filter(Boolean).join(" ");
    const from = [...tracks].map((c) => c === "T" ? "top" : "bottom");
    const where = from.length ? ` Presence from ${from.length > 1 && new Set(from).size === 1 ? `${from[0]}, ${from[0]}` : from.join(", then ")}.` : "";
    const cards = [...gain].map((c) => c === "M" ? "a major" : "a minor");
    return `${says2}${where}${cards.length ? ` Take ${cards.join(" and ")}.` : ""}`;
  }
  function drawScripts(el) {
    const all = data().scripts;
    if (!open2 || !find("spirits", open2)) open2 = state.table.seats[0].spirit;
    const names = [...data().spirits].filter((s) => all.some((x) => x.spirit === s.id) || state.custom.spirits.includes(s)).sort((a, b) => a.name.localeCompare(b.name));
    const lean = (id2) => {
      const x = all.find((s) => s.spirit === id2);
      return x ? LEAN[x.lean] : "No script";
    };
    el.innerHTML = `<h2>Scripts</h2><div class="shop" style="margin-top:16px"><div><label for="who" class="narrow">Spirit</label><select id="who" class="narrow">${options(names.map((s) => [s.id, s.name]), open2)}</select>
    <div class="list wide">${names.map((s) => `<button data-who="${esc(s.id)}"${s.id === open2 ? ' aria-current="true"' : ""}>${esc(s.name)}<br><small>${lean(s.id)}</small></button>`).join("")}</div></div>
    <div id="script"></div></div>`;
    $("#who").onchange = (e) => pick(e.target.value);
    $$("[data-who]", el).forEach((b) => {
      b.onclick = () => pick(b.dataset.who);
    });
    $(".list [aria-current]", el)?.scrollIntoView({ block: "nearest" });
    body();
  }
  function pick(id2) {
    if (busy2) cancelAll();
    open2 = id2;
    edit = null;
    result = null;
    drawScripts($("#view"));
  }
  function body() {
    const el = $("#script");
    if (!el) return;
    if (edit) {
      form(el);
      return;
    }
    const list2 = data().scripts.filter((x) => x.spirit === open2);
    el.innerHTML = `${list2.map((x, i) => card(x, i)).join("") || "<p>No script for this spirit yet.</p>"}
    <button id="blank" style="margin-top:18px">Write a new script</button>
    <section style="margin-top:28px"><h3>How to read a line</h3><p><b>G2BB</b> is growth option 2 with both presence from the bottom track (card plays). <b>T</b> is the top track (energy), so <b>G1TB</b> is option 1 with one from each. <b>G23T</b> takes options 2 and 3. <b>G2|1B</b> is option 2 in the first growth group and option 1 in the next. <b>m</b> takes a minor and <b>M</b> a major. In your own scripts, <b>none</b> as the card means no card play.</p></section>`;
    $("#blank").onclick = () => {
      edit = { id: "", spirit: open2, name: "My script", lean: "mixed", draft: "minor", origin: "mine", idea: "", turns: [{ growth: "G1", play: [], do: "" }], then: "" };
      body();
    };
    $$("[data-use]", el).forEach((b) => {
      b.onclick = () => use(list2[+b.dataset.use]);
    });
    $$("[data-try]", el).forEach((b) => {
      b.onclick = () => busy2 ? cancelAll() : test(list2[+b.dataset.try]);
    });
    $$("[data-copy]", el).forEach((b) => {
      b.onclick = () => {
        const x = list2[+b.dataset.copy];
        const mine2 = state.custom.scripts.includes(x);
        edit = structuredClone(x);
        if (!mine2) Object.assign(edit, { id: "", name: `${x.name}, my version`, origin: "mine" });
        delete edit.link;
        body();
      };
    });
    $$("[data-del]", el).forEach((b) => {
      b.onclick = () => {
        const x = list2[+b.dataset.del];
        state.custom.scripts = state.custom.scripts.filter((s) => s !== x);
        save();
        dispatchEvent(new Event("retable"));
        body();
      };
    });
  }
  function card(x, i) {
    const s = bodyOf(x);
    const mine2 = state.custom.scripts.includes(x);
    const says2 = (t2) => {
      try {
        return decode(s, t2.growth);
      } catch (e) {
        return e.message;
      }
    };
    const fit = x.aspect ? `${find("aspects", x.aspect)?.name ?? ""} aspect. ` : "";
    return `<article class="script"><h3>${esc(x.name)}</h3><p class="small">${esc(fit)}${LEAN[x.lean]}, drafts ${DRAFT[x.draft]}${inUse(x) ? ". In use at the table" : ""}</p>${x.idea ? `<p>${esc(x.idea)}</p>` : ""}
  <ol class="turns">${x.turns.map((t2, k) => `<li><div><small>Turn ${k + 1}</small><b>${esc(t2.growth)}</b></div><div><p class="small">${esc(says2(t2))}</p>${t2.play?.length ? `<p><b>${/^none$/i.test(t2.play[0]) ? "No card play" : t2.play.map(esc).join(", ")}</b></p>` : ""}${t2.do ? `<p>${esc(t2.do)}</p>` : ""}</div></li>`).join("")}${x.then ? `<li><div><small>After</small></div><div><p>${esc(x.then)}</p></div></li>` : ""}</ol>
  <div class="row"><button class="go" data-use="${i}">${inUse(x) ? "Stop using it" : "Use at the table"}</button><button data-try="${i}">${busy2 && result?.id === x.id ? "Stop" : "Test it"}</button><button data-copy="${i}">${mine2 ? "Edit" : "Edit a copy"}</button>${mine2 ? `<button class="quiet" data-del="${i}">Delete</button>` : ""}</div>
  <div id="r-${esc(x.id)}">${result?.id === x.id ? outcome() : ""}</div>
  <p class="small" style="margin-top:10px">${ORIGIN[x.origin] || ""}${x.link ? ` <a href="${esc(x.link)}" target="_blank" rel="noopener">Read the guide</a>` : ""}</p></article>`;
  }
  function use(x) {
    const on = inUse(x);
    let seat = seatFor(x);
    if (!seat) {
      seat = state.table.seats.find((s) => s.spirit === x.spirit) || state.table.seats[0];
      if (seat.spirit !== x.spirit) seat.aspect = "";
      seat.spirit = x.spirit;
      if (x.aspect) seat.aspect = x.aspect;
    }
    if (on) delete seat.script;
    else seat.script = x.id;
    save();
    dispatchEvent(new Event("retable"));
    body();
    toast(on ? "The AI decides for itself again." : `${spiritOf(seat).name} now follows ${x.name}.`);
  }
  async function test(x) {
    const games = state.table.ai === "careful" ? 24 : 200;
    const t2 = { ...state.table, seats: [{ spirit: x.spirit, aspect: x.aspect || "", board: state.table.seats[0].board, script: x.id }] };
    const free = { ...t2, seats: [{ ...t2.seats[0], script: "none" }] };
    busy2 = true;
    result = { id: x.id, games, title: `Solo ${describeTable(t2).replace(/^.* vs/, "vs")}`, rows: [["With this script", 0, 0], ["AI on its own", 0, 0]] };
    body();
    const mine2 = result;
    const tick = (k) => (r) => {
      mine2.rows[k][1] = r.rows.filter((q) => q.win).length;
      mine2.rows[k][2] = r.rows.length;
      const el = document.getElementById(`r-${x.id}`);
      if (el && result === mine2) el.innerHTML = outcome();
    };
    try {
      await Promise.all([simulate(config(t2), games, 1, tick(0)), simulate(config(free), games, 1, tick(1))]);
    } catch (e) {
      if (e.message !== "stopped") toast(e.message);
    }
    busy2 = false;
    if (result === mine2) body();
  }
  function outcome() {
    return `<div style="margin-top:14px"><h3>${esc(result.title)}</h3>${result.rows.map(([n, w, k]) => {
      const [p, lo, hi] = wilson(w, k);
      return bar(n, p, { lo, hi, text: k ? void 0 : "" });
    }).join("")}<p class="small">${Math.min(result.rows[0][2], result.rows[1][2])} of ${result.games} games each. Overlapping white lines mean no clear difference.</p></div>`;
  }
  function form(el) {
    const s = bodyOf(edit);
    const cards = data().cards;
    el.innerHTML = `<h3>${esc(s.name)}</h3><div class="form"><label>Name<input id="e-name" value="${esc(edit.name)}"></label><label>Goes for<select id="e-lean">${options(Object.entries(LEAN), edit.lean)}</select></label><label>Drafts<select id="e-draft">${options(Object.entries(DRAFT).map(([k, v]) => [k, v[0].toUpperCase() + v.slice(1)]), edit.draft)}</select></label><label class="wide">Idea<textarea id="e-idea">${esc(edit.idea)}</textarea></label></div>
  <datalist id="mycards">${s.cards.map((id2) => cards.find((c) => c.id === id2)).filter(Boolean).map((c) => `<option value="${esc(c.name)}">`).join("")}</datalist>
  ${edit.turns.map((t2, k) => `<div class="level"><div class="form"><label>Turn ${k + 1} growth<input data-g="${k}" value="${esc(t2.growth)}" placeholder="G2BB m"></label><label>Cards, with ; between<input data-c="${k}" list="mycards" value="${esc((t2.play || []).join("; "))}"></label><label class="wide">What to do<input data-d="${k}" value="${esc(t2.do)}"></label></div><p class="say" data-say="${k}"></p></div>`).join("")}
  <div class="row" style="margin-top:14px">${edit.turns.length < 8 ? '<button id="more">Add a turn</button>' : ""}${edit.turns.length > 1 ? '<button id="less">Remove last turn</button>' : ""}</div>
  <label style="margin-top:14px">After that<textarea id="e-then">${esc(edit.then || "")}</textarea></label>
  <div class="row" style="margin-top:14px"><button class="go" id="keep">Save script</button><button class="quiet" id="drop">Cancel</button></div>`;
    const read2 = () => {
      Object.assign(edit, { name: $("#e-name").value, lean: $("#e-lean").value, draft: $("#e-draft").value, idea: $("#e-idea").value, then: $("#e-then").value });
      let ok = true;
      edit.turns.forEach((t2, k) => {
        t2.growth = $(`[data-g="${k}"]`).value.trim();
        t2.do = $(`[data-d="${k}"]`).value;
        t2.play = $(`[data-c="${k}"]`).value.split(";").map((x) => x.trim()).filter(Boolean);
        const say = $(`[data-say="${k}"]`);
        try {
          const bad = t2.play.find((n) => !/^none$/i.test(n) && !cards.some((c) => c.name.toLowerCase() === n.toLowerCase()));
          say.textContent = decode(s, t2.growth);
          if (bad) throw new Error(`No card called "${bad}".`);
          say.classList.remove("err");
        } catch (e) {
          ok = false;
          say.textContent = e.message;
          say.classList.add("err");
        }
      });
      return ok;
    };
    read2();
    el.oninput = read2;
    if ($("#more")) $("#more").onclick = () => {
      read2();
      edit.turns.push({ growth: "G1", play: [], do: "" });
      form(el);
    };
    if ($("#less")) $("#less").onclick = () => {
      read2();
      edit.turns.pop();
      form(el);
    };
    $("#drop").onclick = () => {
      edit = null;
      el.oninput = null;
      body();
    };
    $("#keep").onclick = () => {
      if (!read2()) {
        toast("Fix the line in red first.");
        return;
      }
      if (!edit.name.trim()) edit.name = "My script";
      const old = state.custom.scripts.findIndex((x) => x.id === edit.id);
      if (old >= 0) state.custom.scripts[old] = edit;
      else {
        edit.id = `my-${slug(edit.spirit)}-${Date.now().toString(36)}`;
        state.custom.scripts.push(edit);
      }
      save();
      edit = null;
      el.oninput = null;
      dispatchEvent(new Event("retable"));
      body();
      toast("Saved.");
    };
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
  var test2 = null;
  var filter = "";
  var mine = () => state.custom[kind].find((x) => x.id === id);
  var item = () => data()[kind].find((x) => x.id === id);
  function drawWorkshop(el) {
    if (!item()) id = (state.custom[kind][0] || data()[kind].find((x) => x.id !== "none")).id;
    el.innerHTML = `<div class="row"><h2 style="flex:1 1 220px">Workshop</h2><div class="chips" id="kinds">${Object.keys(LABEL).map((k) => `<button data-kind="${k}"${k === kind ? ' class="go"' : ""}>${LABEL[k]}</button>`).join("")}</div></div>
  <div class="shop" style="margin-top:18px"><div><button class="go" id="new" style="width:100%">New ${LABEL[kind].slice(0, -1).replace(/ie$/, "y").toLowerCase().replace("adversarie", "adversary")}</button>
  <input id="filter" placeholder="Search" aria-label="Search the list" value="${esc(filter)}" style="margin:8px 0"><div class="list" id="list"></div>
  <details><summary>Import or share</summary><p class="small">Paste designs here, or copy yours to send to a friend.</p><textarea id="json" aria-label="Designs as text"></textarea><div class="row" style="margin-top:8px"><button id="imp">Import</button><button id="exp">Copy all mine</button></div></details></div>
  <div id="edit"></div></div>`;
    $("#kinds").onclick = (e) => {
      if (e.target.dataset.kind) {
        kind = e.target.dataset.kind;
        id = "";
        undo = [];
        test2 = null;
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
    form2(el);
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
        test2 = null;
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
  function form2(el) {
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
      form2(el);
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
      if (e.target.id === "use") use2(m);
      if (e.target.id === "try") tryIt(m);
    };
    if (test2 && test2.id === id) showTest();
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
  function use2(m) {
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
    test2 = { id: m.id, name: kind === "adversaries" ? `${m.name}, level ${lv}` : m.name, base: name, vs, rows: [[], []] };
    const mineTest = test2;
    $("#try").disabled = true;
    showTest();
    try {
      await Promise.all([a, b].map((cfg, i) => simulate(cfg, 300, 1, (r) => {
        mineTest.rows[i] = r.rows.slice();
        if (test2 === mineTest) showTest();
      })));
    } catch (e) {
      toast(e.message);
    }
    if ($("#try")) $("#try").disabled = false;
  }
  function showTest() {
    const el = $("#testout");
    if (!el || test2.id !== id) return;
    const line = (n, rows, me) => {
      const [p, lo, hi] = wilson(rows.filter((r) => r.win).length, rows.length);
      return bar(n, p, { lo, hi, me, text: rows.length ? pct(p) : "" });
    };
    const avg2 = (rows, k) => (rows.reduce((s, r) => s + r[k], 0) / (rows.length || 1)).toFixed(1);
    const [a, b] = test2.rows;
    el.innerHTML = `<div class="level" style="margin:0 0 16px"><h3>Win rate, 300 games each</h3>${line(test2.base, a)}${line(test2.name, b, true)}<p class="say">${esc(test2.vs)}. Game length ${avg2(a, "turns")} to ${avg2(b, "turns")} turns, fear ${avg2(a, "fear")} to ${avg2(b, "fear")}, blight ${avg2(a, "blight")} to ${avg2(b, "blight")}.</p></div>`;
  }

  // web/js/guide.js
  function drawGuide(el) {
    const notes = [...base_default.cards.filter((c) => c.note).map((c) => [c.name, c.note]), ...base_default.spirits.flatMap((s) => (s.notes || []).map((n) => [s.name, n])), ...base_default.aspects.flatMap((a) => (a.notes || []).map((n) => [`${a.name} aspect`, n]))];
    const solo = base_default.weights.solo || {};
    el.innerHTML = `<h2>Guide</h2><div class="cols" style="margin-top:16px"><section><h3>How far to trust it</h3>
  <p>Use it to compare, not to predict your own win rate. A strong human still beats the AI, most of all with spirits that need long set-ups. It handles France worst: too many towns end most of its games from level 2.</p>
  <p>Read differences between two runs of the same table size. With 200 games, gaps under about 10 points are noise.</p>
  <h3>How the AI decides</h3><p>It gives the island a score: blight, cities, towns, what ravages and builds next, fear, Dahan, and its own presence, cards and energy. <b>Quick</b> takes the growth, cards and targets that raise the score most by the end of the turn. <b>Careful</b> takes the best few growth and card choices, plays each one several turns ahead with shuffled decks, and keeps the one that does best. Careful wins clearly more, but takes seconds a game, or half a minute with two spirits.</p>
  <p>Left alone, the AI follows a script only for the opening turns that won it more games in tests. Choose a script by name to make it follow every turn, or No script to let it play freely.</p>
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
  var VIEWS = { watch: drawWatch, simulate: drawSimulate, draft: drawDraft, scripts: drawScripts, workshop: drawWorkshop, guide: drawGuide };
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
