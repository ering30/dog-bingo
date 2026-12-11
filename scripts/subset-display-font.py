"""Trim Shantell Sans 700 to only the characters the app sets in it.

Shantell Sans is used only for headings, buttons and the big numbers. Trimming it
to those characters takes it from ~47 KB to a few KB.

If you add or change text that uses the display font (textStyle display.* or
title, fontFamily="display", or an AppButton / IconAppButton), add its strings to
DISPLAY_TEXT below and re-run. A missing character falls back to the system font.

Run once with fonttools and brotli installed (they are not project dependencies):

    python3 -m venv /tmp/ftenv
    /tmp/ftenv/bin/pip install fonttools==4.69.1 brotli==1.2.1
    /tmp/ftenv/bin/python scripts/subset-display-font.py

Source: @fontsource/shantell-sans (SIL Open Font License 1.1, no reserved font name).
"""

from pathlib import Path

from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "node_modules/@fontsource/shantell-sans/files/shantell-sans-latin-700-normal.woff2"
OUTPUT = ROOT / "src/assets/fonts/shantell-sans-700-subset.woff2"

DISPLAY_TEXT = [
    "Dog Bingo",
    "BINGO!",
    "BINGO! Claim it",
    "Start a new card",
    "Keep spotting",
    "Play a new card",
    "Home",
    "Reset",
    "0123456789",
    " / 24 spotted",
]


def main() -> None:
    chars = sorted(set("".join(DISPLAY_TEXT)))
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["kern", "liga", "calt"]
    options.name_IDs = ["*"]  # keep copyright and licence names
    options.notdef_outline = True
    font = subset.load_font(str(SOURCE), options)
    subsetter = subset.Subsetter(options)
    subsetter.populate(text="".join(chars))
    subsetter.subset(font)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    subset.save_font(font, str(OUTPUT), options)
    print(f"{len(chars)} characters: {''.join(chars)!r}")
    print(f"{SOURCE.stat().st_size} -> {OUTPUT.stat().st_size} bytes")


if __name__ == "__main__":
    main()
