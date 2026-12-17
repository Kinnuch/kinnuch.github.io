---
layout: page
permalink: /cerf/qonlang/en/chars/index.html
title: Qonlang · Character panel
description: Qonlang's IPA character panel — pulmonic consonant chart, vowel chart, diacritics and suprasegmentals, free diacritic composition, recent and saved symbols, project phonemes and glyphs, inserted anywhere with Ctrl+I.
---

# Character panel

[← Guide index](/cerf/qonlang/en/) · [中文](/cerf/qonlang/chars/) · the keyboard icon at the bottom left of the navigation bar, or `Ctrl+I` in any text box

The character panel is a floating window (movable and resizable). Clicking a symbol inserts it at the cursor of **the input that last had focus**, without interrupting your typing. It works on every page.

Press `Ctrl+I` (`⌘+I` on macOS) to open **Saved** with the previous search cleared. Press the shortcut again to close the panel. The keyboard icon in the navigation bar reopens the last tab you used.

Hover over a character and click the star in its upper right corner to save it. Click the filled star to remove it. Clicking the star leaves your text untouched. This also works in search results, the Compose preview, Recent and Project characters.

The row and column headings on the consonant and vowel charts and the non-pulmonic group names follow the interface language. Hover over a heading to see the English term.

## 1. Tabs

The existing Latin section includes encoded superscript and subscript letters such as 𐞥 (q), 𐞪 (small-capital R) and ₓ. Digits and raised or lowered arithmetic signs are available in the tones and symbols sections. Each button inserts the actual Unicode character; glyph availability depends on the font. [Unicode character data](https://www.unicode.org/Public/17.0.0/ucd/UnicodeData.txt)

| Tab | Contents |
|---|---|
| Pulmonic consonants | The IPA chart by place × manner |
| Non-pulmonic | Clicks, implosives, ejectives |
| Vowels | The vowel chart + other vowels |
| Diacritics | Every IPA diacritic (shown in the ◌̥ form) |
| Suprasegmentals | Length, stress, syllable boundaries, etc. |
| Tones | Tone letters and contour marks |
| Symbols | Other common symbols |
| Latin extended | Common Latin letters with diacritics |
| Compose | See below |
| Recent / Saved | Recently inserted symbols and characters you have starred |
| Project characters | The current language's **phonemes** and the **glyphs** of each of its scripts, shown in the script's font |

Click anywhere in the search box to search by name or feature, such as “retroflex”, “nasal” or “voiced”. Drag the empty part of the title bar to move the panel. Hover over a symbol to see its name and code point. Qonlang includes a glyph for superscript capital S (`꟱`, U+A7F1) in Latin extended.

## 2. Compose

Pick a base character, then click diacritics one after another; the preview shows the combined result live, and several diacritics can be stacked. The **Normalize** switch decides whether the output is NFC-composed (precomposed characters are used where they exist, e.g. `e` + `́` → `é`). When it looks right, click **Insert** or **Copy**.

## 3. Tips

- Clicking in the panel doesn't take focus away from the input, so you can insert several symbols in a row.
- In Theme, choose a font with complete IPA coverage (Charis SIL / Gentium Plus) for the "language data" slot so that stacked diacritics display correctly.
