(() => {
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
      const list = statements("}");
      i++;
      return list;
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
        const options = [];
        for (; ; ) {
          options.push(statements("|", "}"));
          if (tk[i++] === "}") break;
        }
        if (options.length > 5) throw new FxError(`${head} takes at most five options`);
        return { op: "choose", random: head === "random", options };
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
  function pieces(word) {
    let mask = 0;
    for (const raw of word.split("/")) {
      const w = ALIAS[raw] || raw;
      if (!(w in PIECES)) return 0;
      mask |= PIECES[w];
    }
    return mask;
  }
  function parseCond(words) {
    if (!words.length) throw new FxError("empty condition");
    if (/^\d+$/.test(words[0])) return { kind: "elements", need: parseNeed(words.join(" ")) };
    let neg = false;
    let text = words.join(" ").toLowerCase();
    if (text.startsWith("!")) {
      neg = true;
      text = text.slice(1);
    }
    const around = text.startsWith("near-or-in ");
    if (around) text = text.slice(11);
    const near = text.startsWith("near ");
    if (near) text = text.slice(5);
    const m = text.match(/^([a-z/>-]+?)(?:(>=|<=|==)(\d+))?$/);
    if (!m) throw new FxError(`cannot read condition "${words.join(" ")}"`);
    const [, name, cmp = ">=", num = "1"] = m;
    const n = +num;
    const c = (k, value = n, mask2 = 0, flip = false) => ({ kind: k, value, mask: mask2, neg: neg !== flip, text: words.join(" ") });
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
    const [code, shape, dflt, flag = 0] = spec;
    const node = { op: name, code, mask: 0, arg: flag };
    if (shape === "none") {
      node.amt = { n: 1, per: 0, div: 1, max: 0 };
      return node;
    }
    if (shape === "skip") {
      const kinds = { ravage: 0, build: 1, explore: 2, all: 3, any: 4 };
      if (!(args[0] in kinds)) throw new FxError("skip needs ravage, build, explore, any or all");
      node.what = args[0];
      node.arg = kinds[args[0]];
      [node.amt] = amount(args.slice(1), args[0] === "any" ? 1 : 99);
      return node;
    }
    if (shape === "element") {
      const e = args[0] === "any" ? 8 : ELEMENTS.indexOf(args[0]);
      if (e < 0) throw new FxError(`unknown element "${args[0]}"`);
      node.what = args[0];
      node.arg = e;
      [node.amt] = amount(args.slice(1), 1);
      return node;
    }
    if (shape === "gain") {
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
    if (shape === "reclaim") {
      if (args[0] === "all") {
        node.code = 70;
        node.all = true;
        node.amt = { n: 1, per: 0, div: 1, max: 0 };
        return node;
      }
      [node.amt] = amount(args, 1);
      return node;
    }
    if (shape === "place") {
      node.range = +args[0];
      if (!(node.range >= 0)) throw new FxError("place needs a range");
      node.amt = { n: 1, per: 0, div: 1, max: 0 };
      let any = 0;
      const words = args.slice(1).filter((w) => w !== "or");
      for (let k = 0; k < words.length; k++) {
        if (words[k] === "in") node.mask |= words[++k].split("/").reduce((a, w) => a | (TERRAIN[w] || 0), 0);
        else if (words[k] === "with") k--, words.splice(k + 1, 1);
        else if (words[k] === "!blight") any |= 8192;
        else {
          const p = pieces(words[k]);
          if (!p) throw new FxError(`place: unknown "${words[k]}"`);
          any |= p;
        }
      }
      node.where = args.slice(1).join(" ");
      node.arg = node.range | any << 8;
      return node;
    }
    if (shape === "who") {
      if (args[0] === "me") {
        node.arg = 1;
        args = args.slice(1);
      }
      [node.amt] = amount(args, dflt);
      return node;
    }
    if (shape === "incarna") {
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
    if (shape === "n") {
      if (rest.length) throw new FxError(`${name}: did not understand "${rest.join(" ")}"`);
      return node;
    }
    if (shape === "cap") {
      node.arg = rest[0] === "cap" ? +rest[1] : 9;
      return node;
    }
    if (shape === "to") {
      node.what = rest[0] === "to" ? rest[1] : "inv";
      node.mask = pieces(node.what);
      if (!node.mask || node.mask & ~7) throw new FxError(`${name}: can only hit Invaders, not "${node.what}"`);
      return node;
    }
    if (shape === "pieces") {
      node.what = rest[0];
      if (rest[0] === "quake") {
        node.code = 57;
        return node;
      }
      node.mask = pieces(rest[0] || "");
      if (!node.mask) throw new FxError(`${name}: unknown piece "${rest[0] ?? ""}"`);
      return node;
    }
    if (shape === "replace") {
      if (rest[1] !== "with") throw new FxError('replace needs "replace 1 town with 2 explorer"');
      node.what = rest[0];
      node.mask = pieces(rest[0]);
      const count = /^\d+$/.test(rest[2]) ? +rest[2] : 1;
      const into = /^\d+$/.test(rest[2]) ? rest[3] : rest[2];
      node.into = into;
      node.count = count;
      node.arg = pieces(into) | count << 16;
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
    const many = (list, inLand) => list.flatMap((n) => one(n, inLand));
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

  // web/js/compile.js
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
  var LOSSES = { "": 0, none: 0, "buildings-in-land": 1, "towns-on-island": 2, "coastal-cities": 3, "heavy-blight": 4, "beasts-lost": 5, "stripped-land": 6 };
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
    const t = { bits: 0, any: 0, all: 0, none: 0, min: 1 };
    for (const w of (text || "any").toLowerCase().split(/\s+/)) {
      if (w === "any" || !w) continue;
      const terr = w.split("/").reduce((a, x) => a >= 0 && x in TERRAIN ? a | TERRAIN[x] : -1, 0);
      if (terr > 0) {
        t.bits |= terr;
        continue;
      }
      const neg = w[0] === "!";
      const [name, min] = w.replace("!", "").split(">=");
      const mask = name === "quake" ? 0 : pieces(name);
      if (!mask) {
        if (name === "quake") continue;
        throw new FxError(`unknown target "${w}"`);
      }
      if (neg) t.none |= mask;
      else if (t.any) t.all |= mask;
      else {
        t.any = mask;
        t.min = +(min || 1);
      }
    }
    return t;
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
      const at = [0, src.boundaries[0].length, src.boundaries[0].length + src.boundaries[1].length, src.envelope.length - 1];
      return { lands: src.envelope.slice(at[k], at[k + 1] + 1).reverse(), cuts: [0, ...[...src.boundaries[k]].sort((x, y) => x - y), 7] };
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
    const state = own.map((l) => ({ l, p: { ...icons[l.num] || {} } }));
    if (cfg.tokens !== false) {
      const plain = state.find((x) => !icons[x.l.num]);
      if (plain) plain.p.beasts = 1;
      const two = state.find((x) => x.l.num === 2);
      two.p.disease = (two.p.disease || 0) + 1;
    }
    const at = {
      dahan: (x) => x.p.dahan || 0
    };
    const find = (where, forPresence) => {
      const w = where.toLowerCase();
      const last = (f) => state.filter(f).at(-1);
      const first = (f) => state.filter(f)[0];
      if (w[0] === "#") return state.find((x) => x.l.num === +w.slice(1));
      const m = w.match(/^((?:jungle|mountain|sands|wetland)(?:\/(?:jungle|mountain|sands|wetland))*)(-low)?$/);
      if (m) {
        const f = (x) => m[1].split("/").some((k) => TERR[x.l.terrain] === TERRAIN[k]);
        return m[2] ? first(f) : last(f);
      }
      const byDahan = [...state].sort((x, y) => at.dahan(y) - at.dahan(x) || y.l.num - x.l.num);
      switch (w) {
        case "dahan1":
          return byDahan[0];
        case "dahan2":
          return byDahan[1];
        case "dahan-low":
          return first((x) => at.dahan(x) === 1);
        case "inland-dahan":
          return last((x) => x.l.num > 3 && at.dahan(x)) || state.at(-1);
        case "inland":
          return state.at(-1);
        case "coast":
          return state[1];
        case "highest":
          return state.at(-1);
        case "blight":
          return last((x) => x.p.blight) || state.at(-1);
        case "beasts":
          return last((x) => x.p.beasts) || last((x) => !icons[x.l.num]) || state.at(-1);
        case "t":
        case "t-icon":
          return last((x) => icons[x.l.num]?.t) || state.at(-1);
        case "no-town":
          return last((x) => !x.p.t);
        case "no-building":
          return last((x) => !x.p.t && !x.p.c);
        case "no-icon":
          return last((x) => !icons[x.l.num]) || state.at(-1);
        case "empty":
          return last((x) => !Object.keys(x.p).length) || state.at(-1);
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
        state.filter((x2) => !x2.p.dahan).forEach((x2) => {
          x2.p[what] = (x2.p[what] || 0) + n;
        });
        return;
      }
      if (where === "ocean") {
        put.presence(b * 9, player, n);
        return;
      }
      const x = find(where, !what);
      if (!what || what === "presence") put.presence(x.l.id, player, n);
      else if (what === "incarna") put.incarna(player, x.l.id);
      else if (what in FIELD) x.p[what] = (x.p[what] || 0) + n;
      else throw new FxError(`unknown setup piece "${what}"`);
    };
    return { state, drop };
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
  var LEANS = { top: 1, bottom: 2 };
  var DRAFTS = { major: 1, minor: 2, free: 3 };
  function readLine(spirit, text) {
    const hit = /^\s*G?\s*([\d|]+)\s*([TtBb]*)\s*([mM]*)\s*$/.exec(text || "");
    if (!hit) throw new FxError(`cannot read "${text}": write it like G2BB or G3T m`);
    const parts = hit[1].split("|");
    const picks = [];
    let at = 0;
    for (const g of spirit.growth) {
      const list = g.options.length === g.pick ? g.options.map((_, k) => k + 1) : [...parts.shift() || ""].map(Number);
      if (list.length !== g.pick || new Set(list).size !== list.length || list.some((k) => !(k >= 1 && k <= g.options.length))) throw new FxError(`"${text}": this spirit picks ${g.pick} of ${g.options.length} here`);
      picks.push(...list.map((k) => at + k - 1));
      at += g.options.length;
    }
    if (parts.length) throw new FxError(`"${text}" names too many growth groups`);
    return { picks, tracks: hit[2].toUpperCase(), gain: hit[3] };
  }
  function planWords(spirit, script, follow, wish, cardIndex) {
    const out = Array(128).fill(0);
    if (!script || !follow) return out;
    out[0] = LEANS[script.lean] || 0;
    out[1] = DRAFTS[script.draft] || 0;
    out[2] = Math.min(8, script.turns.length);
    out[4] = follow;
    out[5] = wish;
    script.turns.slice(0, 8).forEach((t, k) => {
      const row = 16 + k * 8;
      const line = t.growth ? readLine(spirit, t.growth) : { picks: [], tracks: "", gain: "" };
      out[row] = line.picks.reduce((a, x) => a | 1 << x, 0);
      [...line.tracks].forEach((c, i) => {
        out[row + 1] |= ({ T: 1, B: 2 }[c] || 0) << i * 2;
      });
      [...line.gain].forEach((c, i) => {
        out[row + 2] |= ({ m: 1, M: 2 }[c] || 0) << i * 2;
      });
      (t.play || []).slice(0, 5).forEach((name, i) => {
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
  function compileGame(cfg, data, opts = {}) {
    const { spirits, boards: names, level = 0 } = cfg;
    const n = spirits.length;
    if (n < 1 || n > 4) throw new Error("one to four spirits");
    const adv = resolveAdversary(cfg.adversary, level);
    if (cfg.deck) adv.deck = cfg.deck;
    for (const [k, v] of Object.entries(cfg.hooks || {})) if (v) adv.hooks[k] = adv.hooks[k] ? `${adv.hooks[k]}; ${v}` : v;
    const map = buildMap(names, data.boards);
    const fxRows = [];
    const add = (rows) => {
      const at2 = fxRows.length;
      fxRows.push(...rows);
      return [at2, rows.length];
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
    const byId = new Map(data.cards.map((c) => [c.id, c]));
    const byName = new Map(data.cards.map((c) => [c.name.toLowerCase(), c.id]));
    const addCard = (c) => {
      if (!index.has(c.id)) {
        index.set(c.id, cards.length);
        cards.push(c);
      }
      return index.get(c.id);
    };
    const hands = spirits.map((s, p) => [...s.cards, ...(cfg.extraCards || [])[p] || []].map((id) => {
      const c = byId.get(id);
      if (!c) throw new Error(`${s.name}: no card called "${id}"`);
      return addCard(c);
    }));
    const minors = data.cards.filter((c) => c.deck === "minor" && !banned.has(c.id)).slice(0, 160).map(addCard);
    const majors = data.cards.filter((c) => c.deck === "major" && !banned.has(c.id)).slice(0, 160).map(addCard);
    const innateAt = spirits.map((s) => {
      const at2 = cards.length;
      for (const i of s.innates) cards.push({ ...i, id: `${s.id}:${i.name}`, innate: true, cost: 0, elements: [], owner: s.id });
      return at2;
    });
    const cardRows = cards.map((c) => guard(c.name, () => {
      const land = isLandPower(c);
      const tree = c.innate ? innateTree(c.levels) : null;
      const [at2, len] = add(tree ? emit(tree, { land }) : compileFx(c.fx, { land }));
      const t = land ? parseTarget(c.target) : { bits: 0, any: 0, all: 0, none: 0, min: 1 };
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
        t.bits,
        t.all,
        t.any,
        t.none,
        at2,
        len,
        cond ? c.far ? 1 : 2 : 0,
        ...cond ? packElements(parseNeed(cond)) : [0, 0],
        t.min,
        movesFirst(fxRows.slice(at2, at2 + len)),
        0,
        0,
        0
      ];
    }));
    const extras = [];
    const later = [];
    const spiritRows = spirits.map((s, p) => guard(s.name, () => {
      const growth = s.growth.map((g) => ({ pick: g.pick, options: g.options.map((o) => [...add(compileFx(o, { land: false })), growthCost(o)]) }));
      const tracks = ["energy", "plays"].map((k) => s[k].map(parseNode).map((nd) => {
        const fx = nd.fx.length ? add(compileFx(nd.fx.join("; "), { land: false })) : [0, 0];
        const main = nd.value !== null ? nd.value : nd.plus ? 100 + nd.plus : 0;
        const [l, h] = packElements(nd.need);
        return k === "energy" ? [main, nd.playsPlus ? 101 : 0, l, h, ...fx] : [0, main, l, h, ...fx];
      }));
      const traits = Array(56).fill(0);
      for (const [k, v] of Object.entries(s.traits || {})) {
        const t = TRAITS[k];
        if (!t) throw new FxError(`unknown special rule "${k}"`);
        if (t[0] >= 0) traits[t[0]] = t[2] === "terrain" ? String(v).split("/").reduce((a, w) => a | (TERRAIN[w] || 0), 0) : +v;
      }
      later.push({ growth, tracks, hand: hands[p] });
      return { s, traits };
    }));
    const hookRows = Object.entries(HOOKS).map(([k]) => adv.hooks[k] ? guard(`adversary ${k}`, () => add(compileFx(adv.hooks[k]))) : [0, 0]);
    const fearList = data.fear.filter((f) => !banned.has(f.name));
    const fearRows = fearList.map((f) => [0, ...f.levels.flatMap((l) => guard(f.name, () => add(compileFx(l)))), 0]);
    const blightList = data.blight.filter((b) => !banned.has(b.name));
    const blightRows = blightList.map((b) => guard(b.name, () => [b.healthy ? 1 : 0, b.blight, ...add(compileFx(b.now)), ...add(compileFx(b.each, { land: false })), ...add(compileFx(b.nowEach, { land: false }))]));
    const fxWords = fxRows.length * 8;
    const pushWords = (w) => {
      const at2 = fxWords + extras.length;
      extras.push(...w);
      return at2;
    };
    const spiritWords = spiritRows.flatMap(({ s, traits }, p) => {
      const { growth, tracks, hand } = later[p];
      const gAt = pushWords(growth.flatMap((g) => [g.pick, g.options.length, ...g.options.flat()]));
      const eAt = pushWords(tracks[0].flat());
      const cAt = pushWords(tracks[1].flat());
      const hAt = pushWords(hand);
      return [0, gAt, growth.length, eAt, tracks[0].length, cAt, tracks[1].length, innateAt[p], s.innates.length, hAt, hand.length, s.startEnergy || 0, 0, 0, 0, 0, ...traits];
    });
    const rules = Array(64).fill(0);
    for (const [k, [at2, d]] of Object.entries(RULES)) {
      void k;
      rules[at2] = d;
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
    for (const [k, [at2, d]] of Object.entries(WEIGHTS)) weights[at2] = cfg.weights?.[k] ?? data.weights?.[k] ?? d;
    const setup = [];
    const put = {
      presence: (land, p, k) => setup.push([land, L.P + p, k]),
      incarna: (p, land) => setup.push([-1, PLAYERS + p * PS + P.INCARNA, land]),
      player: (p, f, v) => setup.push([-1, PLAYERS + p * PS + f, v])
    };
    names.forEach((_, b) => {
      const { state, drop } = setupBoard(b, map, data.boards, names, cfg, put);
      adv.setup.forEach((x) => guard("adversary setup", () => drop(x, -1)));
      guard(spirits[b].name, () => spirits[b].setup.forEach((x) => drop(x, b)));
      (cfg.setup || []).forEach((x) => guard("scenario setup", () => drop(x, -1)));
      for (const { l, p } of state) for (const [k, v] of Object.entries(p)) if (v) setup.push([l.id, FIELD[k], v]);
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
    const size = LANDS + N * LS;
    const mem = [];
    const head = Array(64).fill(0);
    let at = 64;
    const block = (words) => {
      const p = at;
      mem.push([p, words]);
      at += words.length;
      return p;
    };
    const room = (k) => {
      const p = at;
      at += k;
      return p;
    };
    head[0] = n;
    head[1] = N;
    head[3] = size;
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
    head[40] = room(size + n * 64 * 3 + 16 + 5 * 160 + cards.length * 6 + 8);
    head[41] = room(256);
    head[46] = room(N * 16);
    head[47] = head[48] = head[49] = -1;
    head[42] = brain.rolls;
    head[43] = brain.ahead;
    head[44] = brain.width;
    head[45] = brain.simThink;
    head[2] = room(size * 16);
    head[24] = room(games * 12);
    head[26] = room(log);
    head[27] = log;
    head[37] = opts.log ? 1 : 0;
    return { names: spirits.map((s) => s.name), head, blocks: mem, words: at, map, cards, size, games, adversary: adv, fearList, blightList, players: n, order };
  }

  // web/js/engine.js
  async function loadEngine(bytes) {
    const { instance } = await WebAssembly.instantiate(bytes, {});
    const e = instance.exports;
    e.__wasm_call_ctors?.();
    return e;
  }
  function runBatch(engine2, cfg, data, { games = 100, seed = 1, log = false } = {}) {
    const c = compileGame(cfg, data, { games, log });
    const p = engine2.blood_alloc(c.words * 4, 16) >>> 0;
    if (!p) throw new Error("not enough memory for this game");
    const m = new Int32Array(engine2.memory.buffer, p, c.words);
    m.fill(0);
    m.set(c.head, 0);
    for (const [at, words] of c.blocks) m.set(words, at);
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

  // web/js/worker.js
  var engine;
  self.onmessage = async (e) => {
    const m = e.data;
    if (m.wasm) {
      engine = await loadEngine(m.wasm);
      self.postMessage("ready");
      return;
    }
    try {
      const r = runBatch(engine, m.cfg, m.data, m.opt);
      self.postMessage({ id: m.id, out: { rows: r.rows, cards: r.cards.filter((c) => c.held || c.used || c.seen), replay: r.replay } });
    } catch (x) {
      self.postMessage({ id: m.id, error: x.message });
    }
  };
})();
