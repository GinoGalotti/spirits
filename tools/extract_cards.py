#!/usr/bin/env python3
"""Reads the card katalog's db.ts as text (never executes it) and writes raw card facts as JSON.

usage: python3 -I tools/extract_cards.py path/to/db.ts out.json
The output holds card wording, so keep it out of git: it is only the input to tools/import.mjs.
"""
import json
import re
import sys


def split_args(s, i):
    """s[i] is '('. Returns (args, index after the closing paren)."""
    depth, args, cur, quote = 0, [], "", None
    while i < len(s):
        c = s[i]
        if quote:
            cur += c
            if c == "\\":
                i += 1
                cur += s[i]
            elif c == quote:
                quote = None
        elif c in "\"'`":
            quote = c
            cur += c
        elif s.startswith("//", i):
            i = s.index("\n", i)
        elif c in "([{":
            depth += 1
            if depth > 1:
                cur += c
        elif c in ")]}":
            depth -= 1
            if depth == 0:
                if cur.strip():
                    args.append(cur.strip())
                return args, i + 1
            cur += c
        elif c == "," and depth == 1:
            args.append(cur.strip())
            cur = ""
        else:
            cur += c
        i += 1
    raise ValueError("unbalanced")


def text(a):
    """Joins one or more concatenated string literals."""
    parts = re.findall(r'"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`', a)
    return "".join(x or y for x, y in parts).replace('\\"', '"').replace("\\n", "\n")


def main(src, out):
    s = open(src, encoding="utf-8").read()
    res = {"cards": [], "fear": [], "blight": []}
    for m in re.finditer(r"new (PowerCard|FearCard|BlightCard)\(", s):
        args, _ = split_args(s, m.end() - 1)
        kind = m.group(1)
        if kind == "PowerCard":
            res["cards"].append({
                "set": args[0].split(".")[-1], "deck": args[1].split(".", 1)[-1], "name": text(args[2]),
                "cost": args[3], "speed": args[4].split(".")[-1], "range": args[5], "target": args[6],
                "elements": re.findall(r"Elements\.(\w+)", args[7]), "text": text(args[9]), "extra": args[10:],
            })
        elif kind == "FearCard":
            res["fear"].append({"set": args[0].split(".")[-1], "type": args[1], "name": text(args[2]),
                                "levels": [text(a) for a in args[3:6]], "extra": args[6:]})
        else:
            res["blight"].append({"args": args})
    json.dump(res, open(out, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print({k: len(v) for k, v in res.items()})


main(*sys.argv[1:3])
