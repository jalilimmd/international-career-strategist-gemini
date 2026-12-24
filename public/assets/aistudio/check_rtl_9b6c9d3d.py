#!/usr/bin/env python3
"""Check Persian markdown files for RTL-unsafe lines and table cells.

A line or a table cell is unsafe when its first strong left-to-right character
comes before the first right-to-left one (a Latin letter at the start). Digits
are weak and are not flagged here.

Usage: check_rtl.py <file.md> [more.md ...]
Exit code 1 when at least one unsafe line or cell is found.
"""
import sys
import unicodedata


def first_strong(text):
    for ch in text:
        cat = unicodedata.bidirectional(ch)
        if cat == "L":
            return "L"
        if cat in ("R", "AL"):
            return "R"
    return None


def unsafe_cells(line):
    problems = []
    for i, cell in enumerate(line.strip().strip("|").split("|")):
        if first_strong(cell) == "L":
            problems.append(i)
    return problems


def check(path):
    bad = []
    in_code = False
    with open(path, encoding="utf-8") as f:
        for n, line in enumerate(f, 1):
            s = line.rstrip("\n")
            if s.lstrip().startswith("```"):
                in_code = not in_code
                continue
            if in_code or not s.strip():
                continue
            if s.lstrip().startswith("|"):
                if set(s) <= set("|-: "):
                    continue
                cols = unsafe_cells(s)
                if cols:
                    bad.append((n, f"cell {cols}: {s[:90]}"))
                continue
            if s.lstrip().startswith(("http://", "https://")):
                continue
            if first_strong(s) == "L":
                bad.append((n, s[:90]))
    return bad


def main():
    total = 0
    for path in sys.argv[1:]:
        bad = check(path)
        for n, text in bad:
            print(f"{path}:{n}: starts with Latin: {text}")
        total += len(bad)
    sys.exit(1 if total else 0)


if __name__ == "__main__":
    main()
