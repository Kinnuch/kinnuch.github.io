---
layout: qonlang-guide
permalink: /cerf/qonlang/en/chars/index.html
title: Qonlang · Character panel
description: Qonlang's IPA character panel — pulmonic consonant chart, vowel chart, diacritics and suprasegmentals, free diacritic composition, recent and saved symbols, project phonemes and glyphs, inserted anywhere with Ctrl+I.
lang: en
section: chars
slug: chars
---

<div class="q-mod-head">
  <div class="q-mod-top">
    <h1 class="q-mod-title">Character Panel <span class="q-badge">Ctrl+I Anywhere</span></h1>
    <div class="q-mod-actions">
      <button type="button" class="q-btn q-sm" data-hotspot="ch-search">Search IPA and project glyphs</button>
      <button type="button" class="q-btn q-primary q-sm" data-hotspot="ch-grid">Click-Insert &amp; Star Favorites</button>
    </div>
  </div>
  <div class="q-mod-hint"><strong>Always at Hand:</strong> Press <code>Ctrl+I</code> in any text box to open Saved. Stack diacritics in Compose or browse your current language’s glyphs in Project.</div>
</div>

<section class="q-stage" id="stage-chars-panel" data-stage-title="Floating Character Panel: IPA Tables, Feature Search, Favorites & Project Glyphs">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Floating Character Panel: IPA Tables, Feature Search, Favorites & Project Glyphs</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="chars-panel" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/chars-panel.webp" alt="Floating Character Panel: IPA Tables, Feature Search, Favorites & Project Glyphs" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>

<div class="q-doc-body" markdown="1">

# Character panel

The character panel is a floating window (movable and resizable). Clicking a symbol inserts it at the cursor of **the input that last had focus**, without interrupting your typing. It works on every page.

Press `Ctrl+I` (`⌘+I` on macOS) to open **Saved** with the previous search cleared. Press the shortcut again to close the panel. The keyboard icon in the navigation bar reopens the last tab you used.

Hover over a character and click the star in its upper right corner to save it. Click the filled star to remove it. Clicking the star leaves your text untouched. This also works in search results, the Compose preview, Recent and Project.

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
| Project | The current language's **phonemes** and the **glyphs** of each of its scripts, shown in the script's font |

Click anywhere in the search box to search by name or feature, such as “retroflex”, “nasal” or “voiced”. Drag the empty part of the title bar to move the panel. Hover over a symbol to see its name and code point. Qonlang includes a glyph for superscript capital S (`꟱`, U+A7F1) in Latin extended.

**Find a project glyph.** From any tab, use the search box at the top to find glyphs across all languages in the project. Search by character, glyph name, transliteration value or Unicode code point. For a glyph with multiple readings, any one of them works. To find a whole category or script, enter its full name. Each result identifies its language and script. Equally close matches from the current language appear first. If there are more matches, click **Show more project characters**. Built-in symbols appear in a separate list below.

In the Aelith example, search for `ansuz` or `U+16A8` and click `ᚨ` to insert it. Search for `vowel` to see more glyphs in that category.

**Type a Korean tense consonant.** In **Diacritics**, choose **strong articulation** `◌͈`, or search for `fortis`, `경음`, `紧音`, `U+0348` or the symbol `◌͈` itself. Type `k` and click the mark to get `k͈`. The dotted circle only shows where the mark sits. You can also look up weak articulation, voiceless above and syllabic above.

## 2. Compose

Pick a base character, then click diacritics one after another; the preview shows the combined result live, and several diacritics can be stacked. The **Normalize** switch decides whether the output is NFC-composed (precomposed characters are used where they exist, e.g. `e` + `́` → `é`). When it looks right, click **Insert** or **Copy**.

## 3. Tips

- Clicking in the panel doesn't take focus away from the input, so you can insert several symbols in a row.
- In Theme, choose a font with complete IPA coverage (Charis SIL / Gentium Plus) for the "language data" slot so that stacked diacritics display correctly.

</div>
