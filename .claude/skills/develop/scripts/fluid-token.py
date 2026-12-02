#!/usr/bin/env python3
"""Write the clamp() for a fluid token from its phone and desktop sizes.

A fluid token keeps its phone value up to 390 px wide and grows to its desktop value at the `desktop` breakpoint,
read from src/styles/utils/_mixins.scss (styles.md, "Tokens"). Give the two sizes in px; the script prints the
value to put in src/styles/critical.css, and names any fluid token there that already has the same two sizes, so
you reuse it instead of adding a copy.

Usage:
  python3 .claude/skills/develop/scripts/fluid-token.py <phone px> <desktop px>
  python3 .claude/skills/develop/scripts/fluid-token.py 15 18
"""

import re
import sys
from pathlib import Path

PHONE_WIDTH = 390
ROOT_PX = 10  # html { font-size: 62.5% }: 1rem = 10px
TOKENS = Path("src/styles/critical.css")
MIXINS = Path("src/styles/utils/_mixins.scss")


def desktop_width():
    """The `desktop` breakpoint from _mixins.scss, where fluid tokens reach their desktop value."""
    if MIXINS.exists():
        found = re.search(r'"desktop"\s*:\s*(\d+)px', MIXINS.read_text(encoding="utf-8"))
        if found:
            return int(found.group(1))
    sys.exit(f"No \"desktop\" breakpoint found in {MIXINS}. Run this from the project folder.")


def number(value):
    return f"{value:.3f}".rstrip("0").rstrip(".") or "0"


def clamp(phone, desktop):
    slope = (desktop - phone) / (desktop_width() - PHONE_WIDTH)
    start = (phone - slope * PHONE_WIDTH) / ROOT_PX
    sign = "-" if slope < 0 else "+"
    return (
        f"clamp({number(phone / ROOT_PX)}rem, {number(start)}rem {sign} {number(abs(slope) * 100)}vw, "
        f"{number(desktop / ROOT_PX)}rem)"
    )


def existing(phone, desktop):
    if not TOKENS.exists():
        return []
    found = []
    for name, low, high in re.findall(
        r"(--[\w-]+):\s*clamp\(\s*([\d.]+)rem\s*,[^,]+,\s*([\d.]+)rem\s*\)", TOKENS.read_text(encoding="utf-8")
    ):
        if round(float(low) * ROOT_PX, 1) == phone and round(float(high) * ROOT_PX, 1) == desktop:
            found.append(name)
    return found


def main():
    if len(sys.argv) != 3:
        print(__doc__.strip())
        return 1
    phone, desktop = float(sys.argv[1]), float(sys.argv[2])
    if phone == desktop:
        print("Both sizes are the same: use a fixed token, not a fluid one.")
        return 0
    matches = existing(phone, desktop)
    if matches:
        print(f"Already a fluid token with {number(phone)} px -> {number(desktop)} px: {', '.join(matches)}")
        print("Use it if it is the same kind of value (a font size takes --fs-*, spacing takes --space-*).")
    print(clamp(phone, desktop))
    return 0


if __name__ == "__main__":
    sys.exit(main())
