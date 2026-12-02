#!/usr/bin/env python3
"""Check that every <section> follows the section structure.

The rule (SKILL.md, "Section structure"): a <section> has exactly one container (an element with the class
`container`) directly inside it, and that container holds all the content. The only other things allowed
directly inside the section are backgrounds (photo, video, shade) and full-bleed bands (edge to edge across the section).

For each section in each .astro file, this prints:
  ERROR  when the section has no container directly inside it, or more than one;
  CHECK  for every other direct child. The script cannot see what is full width, so look at each one:
         it must be a background or a full-bleed band, or it moves into the container.

Usage:
  python3 .claude/skills/develop/scripts/check-sections.py            checks every .astro file in src/
  python3 .claude/skills/develop/scripts/check-sections.py <path>...  checks only these files or folders

Exit code: 1 when there is any ERROR, otherwise 0.
"""

import re
import sys
from pathlib import Path

# HTML elements that never have a closing tag.
VOID_TAGS = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}

# One tag: <name ...>, </name>, or <name ... />. Attribute values may be quoted or {expressions}.
TAG = re.compile(
    r"<(/?)([A-Za-z][\w.:-]*)"
    r"((?:[^<>{}\"']|\"[^\"]*\"|'[^']*'|\{(?:[^{}]|\{[^{}]*\})*\})*)"
    r"(/?)>"
)
CLASS_ATTR = re.compile(r"\bclass(?::list)?\s*=\s*(\"[^\"]*\"|'[^']*'|\{(?:[^{}]|\{[^{}]*\})*\})")
ID_ATTR = re.compile(r"\bid\s*=\s*(\"[^\"]*\"|'[^']*'|\{[^{}]*\})")
CONTAINER_CLASS = re.compile(r"(?<![\w-])container(?![\w-])")
FIRST_WORD = re.compile(r"[A-Za-z_][\w-]*")


def blank_out(match):
    """Replace a match with spaces, keeping its line breaks so line numbers stay right."""
    return re.sub(r"[^\n]", " ", match.group(0))


def markup_of(text):
    """Return the file's markup with frontmatter, comments, scripts and styles blanked out."""
    if text.startswith("---"):
        end = text.find("\n---", 3)
        if end != -1:
            text = re.sub(r"[^\n]", " ", text[: end + 4]) + text[end + 4 :]
    for pattern in (r"<!--.*?-->", r"\{/\*.*?\*/\}", r"<script\b.*?</script>", r"<style\b.*?</style>"):
        text = re.sub(pattern, blank_out, text, flags=re.S)
    return text


def describe(name, attrs):
    """A short label like div.hero__band or section#hero."""
    label = name
    found_id = ID_ATTR.search(attrs)
    if found_id:
        label += "#" + found_id.group(1).strip("\"'{}")
    found_class = CLASS_ATTR.search(attrs)
    if found_class:
        word = FIRST_WORD.search(found_class.group(1))
        if word:
            label += "." + word.group(0)
    return label


def is_container(attrs):
    found_class = CLASS_ATTR.search(attrs)
    return bool(found_class and CONTAINER_CLASS.search(found_class.group(1)))


def sections_in(path):
    """Yield (line, label, children) for each <section>; children are (line, label, is_container)."""
    text = markup_of(path.read_text(encoding="utf-8"))
    stack = []  # open elements: [name, children-or-None]
    found = []
    for match in TAG.finditer(text):
        closing, name, attrs, self_closing = match.groups()
        # The attribute pattern can swallow the "/" of "/>", so look for it there too.
        self_closing = bool(self_closing) or attrs.rstrip().endswith("/")
        line = text.count("\n", 0, match.start()) + 1
        if closing:
            while stack and stack[-1][0] != name:
                stack.pop()
            if stack:
                stack.pop()
            continue
        if stack and stack[-1][0] == "section":
            stack[-1][1].append((line, describe(name, attrs), is_container(attrs)))
        if self_closing or name.lower() in VOID_TAGS:
            continue
        if name == "section":
            entry = ["section", []]
            stack.append(entry)
            found.append((line, describe(name, attrs), entry[1]))
        else:
            stack.append([name, None])
    return found


def astro_files(targets):
    for target in targets:
        path = Path(target)
        if path.is_dir():
            yield from sorted(path.rglob("*.astro"))
        elif path.suffix == ".astro":
            yield path


def main():
    targets = sys.argv[1:] or ["src"]
    errors = checks = total = 0
    for path in astro_files(targets):
        for line, label, children in sections_in(path):
            total += 1
            containers = [child for child in children if child[2]]
            others = [child for child in children if not child[2]]
            report = []
            if len(containers) != 1:
                errors += 1
                if containers:
                    where = ", ".join(f"line {c[0]} {c[1]}" for c in containers)
                    report.append(f"  ERROR  {len(containers)} containers; a section has exactly one: {where}")
                else:
                    report.append("  ERROR  no container directly inside the section")
            for child_line, child_label, _ in others:
                checks += 1
                report.append(f"  CHECK  line {child_line} {child_label}: allowed only if it is a background or a full-bleed band")
            if report:
                print(f"{path}:{line}  <{label}>")
                print("\n".join(report))
                print()
    print(f"Checked {total} sections: {errors} with an ERROR, {checks} CHECK items to look at.")
    if checks:
        print("Each CHECK must be a background (photo, video, shade) or a full-bleed band; anything else goes inside the container.")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
