#!/usr/bin/env python3
"""Report each built page's inline CSS size, gzipped, against the 14 KB budget.

Critical CSS is inlined in <style> tags. Each page's inline CSS must stay under 14 KB gzipped, so the first screen
arrives in the first network round trip (styles.md, "Critical CSS").

Run `npm run build` first; this reads the built pages in dist/.

Usage:
  python3 .claude/skills/develop/scripts/inline-css-size.py          checks every page in dist/
  python3 .claude/skills/develop/scripts/inline-css-size.py <folder> checks the pages in another build folder

Exit code: 1 when any page is over budget, otherwise 0.
"""

import gzip
import re
import sys
from pathlib import Path

BUDGET = 14 * 1024
STYLE = re.compile(r"<style\b[^>]*>(.*?)</style>", re.S | re.I)


def main():
    folder = Path(sys.argv[1] if len(sys.argv) > 1 else "dist")
    pages = sorted(folder.rglob("*.html"))
    if not pages:
        print(f"No built pages in {folder}/. Run `npm run build` first.")
        return 1
    sizes = []
    for page in pages:
        css = "".join(STYLE.findall(page.read_text(encoding="utf-8")))
        sizes.append((len(gzip.compress(css.encode("utf-8"), 9)), page))
    over = 0
    for size, page in sorted(sizes, reverse=True):
        mark = "OVER " if size > BUDGET else "ok   "
        over += size > BUDGET
        print(f"{mark} {size / 1024:5.1f} KB  {page}")
    print(f"\n{len(pages)} pages, budget {BUDGET // 1024} KB gzipped: {over} over budget.")
    return 1 if over else 0


if __name__ == "__main__":
    sys.exit(main())
