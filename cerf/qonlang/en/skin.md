---
layout: qonlang-guide
permalink: /cerf/qonlang/en/skin/index.html
title: Qonlang · Theme
description: The Theme page in Qonlang — ten colour presets and your own presets, a background image, individual colours, seven font slots, downloading free-for-commercial-use fonts and importing local fonts.
lang: en
section: skin
slug: skin
---

<div class="q-mod-head">
  <div class="q-mod-top">
    <h1 class="q-mod-title">Theme <span class="q-badge">App-Level Skin</span></h1>
    <div class="q-mod-actions">
      <button type="button" class="q-btn q-sm" data-hotspot="sk-presets">10 Presets &amp; Share</button>
      <button type="button" class="q-btn q-sm" data-hotspot="sk-bg">Fonts / Card / 31-Font Library</button>
      <button type="button" class="q-btn q-primary q-sm" data-hotspot="sk-prev">Live Real Preview</button>
    </div>
  </div>
  <div class="q-mod-hint"><strong>Personalize Your Desk:</strong> Stored per computer without touching project files; the right inspector previews live using actual sentences and entries from your project.</div>
</div>

<section class="q-stage" id="stage-skin-main" data-stage-title="Theme Studio: 10 Presets, Background, Colors, Font Slots, Entry Card & Live Preview">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Theme Studio: 10 Presets, Background, Colors, Font Slots, Entry Card & Live Preview</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="skin-main" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/skin-main.webp" alt="Theme Studio: 10 Presets, Background, Colors, Font Slots, Entry Card & Live Preview" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>

<div class="q-doc-body" markdown="1">

# Theme

The theme is an **application setting** (stored in the preferences in the data folder, not in the project file): colours, a background image, the fonts used in each place, and the font library. The inspector is a live preview: each of the fifteen colours and seven font slots **has a matching sample** in it (entry card, example sentence, gloss, script, buttons, badges, list, code, plus a row of swatches for every colour at the bottom). The sentence is the first analysed sentence in the current project's corpus (current language first); its text, segmentation, gloss, translation and script line all come from that sentence, and a built-in sample is used when there are none. Changing an item on the left flashes the matching spot on the right, and hovering an item on the left outlines it on the right.

## 1. Presets

Ten built-in presets in two rows, each named "name · colour":

- First row: **Yaye Garden · Cyan** (the default look, formerly **Default**), **Forest Fantasia · Green** (formerly **Bamboo grove**), **Qiyexita · Purple** (formerly **High fantasy**), **Nuolian Isle · Indigo** (an indigo leaning towards blue, colder than Qiyexita) and **Blueland Song · Blue** (formerly **Sea**).
- Second row: **Starry Night · Black** (formerly **Ink night**; a blue-black night sky with faint yellow and blue star dots over the whole window, and star yellow as the accent in the dark theme), **Shanhaijing · Brown** (formerly **Classical Chinese**; paper-coloured background, brown accents, a kaishu interface font), **Meizhusa · Red** (red and white), **Waqifu · Yellow** (dark navy with golden yellow accents and red for warnings; in the light theme, a cream background with navy text) and **Xuelizi · Orange** (soft orange on warm white).

Each has a light and a dark palette, switched automatically by **Settings → General settings → Interface → Light or dark**; a preset you chose before keeps working. Presets with very bright accents use dark text on primary buttons. Clicking a preset spreads the new palette like ink from where you clicked (it switches instantly when your system asks for reduced motion).

**Export / import**: **Export skin** writes the current one to a `.qonlang-skin.json` (colours, fonts and the per-script font choices). When there is a background image, a **Include background image** tick box appears next to it, **off by default** — an image is several MB and would go into the file whole. **Import skin** lets you **try it on first**: the window and the preview card change to the imported look right away and a bar appears at the top saying "Trying out …, Apply / Cancel"; only **Apply** saves it, and leaving the Theme page without confirming reverts. A file without the right marker says it isn't a skin file, and one from a newer version of Qonlang says so too.

**Your own presets**: once you have adjusted colours and fonts, click **Save as my preset** and give it a name; an existing name is overwritten. Your own presets sit on a third row, their cards show thumbnails of their own palettes, and hovering one lets you rename or delete it (deletion can be undone).

Changing any colour or font puts the current preset into the **Custom** state; you can click a preset again at any time to switch everything at once.

## 2. Background image

**Choose image** (click the thumbnail or the button) picks an image and lays it over the whole window: translucent, and it never blocks clicks. In the light theme it is multiplied onto the page and in the dark theme it is screened, so text stays readable.

| Item | Description |
|---|---|
| Fit | Fill / Fit whole / Tile / Centre / Stretch |
| Align | Centre / Top / Bottom / Left / Right; shown for **Fit whole**, **Tile** and **Centre** |
| Opacity | 0–100%, 18% by default |
| Scale | 5–300%, for **Tile** and **Centre** |
| Blur | 0–30px |

**Change image** swaps it and **Remove background** takes it away. The image is shrunk to at most 2400 px on its long side and stored in your local preferences, not in the project file; switching presets and **Reset to default** leave the background image alone.

## 3. Colours

Fifteen colours, saved separately for the current theme (light / dark): page background, panel background, sunken background, hover background, border, strong border, text, secondary text, faint text, accent, accent hover, accent tint, accent text, danger and warning. Each has a colour picker; changed items are highlighted and get a reset button.

## 4. Font slots {#4-font-slots}

Each font slot has a size control. At 100%, text uses its original size. **Corpus text size** scales all the text in a sentence card, including examples under lexicon entries. An existing percentage from the former **Sentence text size** setting carries over.

**Bold corpus source text** is on by default. It affects the original line of a corpus card, surface words in the interlinear editor and the original text of lexicon examples. Set **Bold style** to **Automatic** to use the current font’s bold weight. Choose **Custom bold font** and set **Bold font** to use a separate typeface. Turn off **Bold corpus source text** to restore normal weight. The theme preview shows the result. These choices are saved with the theme and included in theme imports and exports.

| Slot | Affects |
|---|---|
| Interface | Menus, buttons, descriptive text |
| Language data | Headwords, rules, IPA and other conlang data (default Gentium Plus, with a built-in Latin subset) |
| Monospace | Rule source code, and glosses by default |
| Corpus text | Sentence text and the segmentation line, phrase text |
| Corpus translation | Translations, the body of doc previews |
| Gloss line | |
| Custom script | The default font for scripts without an embedded font |

Each slot accepts several font names separated by commas, forming a fallback chain; leave it empty for the default. While typing you get suggestions from installed fonts and common system fonts.

### A font for each script

Each project script can also have its own size. Reset the script's size to inherit the **Custom script** font slot again.

When a project is open, every custom script in the project is also listed below the font slots ("name (language)"), and each can be given its own font: after importing a font file or installing one from the font library, choose it here, and the glyph table, inspector, lexicon and corpus all switch to it for that script. This choice takes priority over the font set for the script on the Script page (including an embedded font), is stored in your local preferences and not in the project file; leave it empty to use the script's own font.

## 5. Entry card

The look of the read-only entry card in the lexicon's inspector is set here, and changes take effect immediately (stored in your local preferences, not in the project file):

- **Visibility of each block**: each of the ten rows has a **Show** checkbox, on by default. Untick it to hide the block and tick it again to restore it. **Headword & pronunciation** is one fixed block containing the headword, script, part of speech, pronunciation, dimensions and dialects; the other nine blocks are controlled separately. These local preferences apply to lexicon View mode, hover cards and start-page gallery cards. They do not delete content or change editing, project files or exports. Empty blocks still occupy no space. History stays synchronized with its existing switch under Settings → General settings → Display, preserving old preferences.
- **Font size of each block**: every block in the list (headword & pronunciation, senses, tags, etymology, history, stems, inflected forms, relations, derived words, notes) has a slider on its right, directly in pixels (10–30, default 15; changed values are shown in the accent colour); all the text in that block scales in proportion. **Headword & pronunciation** is fixed at the top: its visibility and size can be changed, not its position. Hiding a block keeps its size. Multipliers set in 0.8.0 are converted to font sizes automatically.
- **Block order**: the nine blocks senses, tags, etymology, history, stems, inflected forms, relations, derived words and notes can be reordered by pressing a row and dragging it up or down (the Show checkbox and size slider do not drag the row); hovering outlines the row with a dashed border. Hiding a block keeps its position. **Reset** restores every block’s visibility, order and size.
- **Preview**: the preview in the inspector on the right contains a real entry card (using the word in the project with the most complete senses, etymology, inflected forms, relations and so on; a built-in sample when the project has no entries yet), so changes to size and order are visible immediately. Hovering a row on the left draws a dashed outline around that block in the preview card (no outline if this word has nothing in that block), and the preview card scrolls into view when you start dragging or moving a slider.
- Your own **inspector modules** are not in this list — they follow the senses and etymology according to their own **position** setting (see [Lexicon](/cerf/qonlang/en/lexicon/)). Hiding senses or etymology leaves these independent modules in their original positions. Images also remain independent; hiding the headword gives the first image its own space so it does not overlap other content.

## Document toolbar {#document-toolbar}

Choose **Document toolbar** between **Entry card** and **Font library**. Drag a tool or use its arrows to move it. Clear **Show** to hide a button. The preview above the list reflects each change. Reset restores the original order and visibility.

These preferences apply on this device in both Visual and Source modes. Existing images, formulas and tables remain visible when their buttons are hidden.

## 6. Font library

A built-in catalogue of 31 fonts that are **free for commercial use** (OFL / Apache), each downloadable to the data folder with one click (they remain after restarting). Each one carries a **preview** line: Latin fonts show `The quick brown fox jumps over the lazy dog`, CJK fonts add four dense Han characters after it, scripts with no Latin glyphs (runes, Old Turkic) show the same sentence transliterated into them, and symbol fonts show a row of common symbols. **That line is always drawn in the font itself** — a small subset of every catalogue font (just the characters this preview line uses, a few KB each) ships with the app, so you see what a font really looks like before downloading it; once installed, the full font takes over. Fonts with a common Chinese name carry it in grey under the English one.

- Chinese: LXGW WenKai (Simplified / Traditional), Source Han Serif, Source Han Sans, Ma Shan Zheng, Zhi Mang Xing, Long Cang
- **gilatod unicode**: the standard font of the 【荏苒之境】 encyclopedia, bundled with the app — just click **Install**, no internet needed
- Latin / IPA: Charis SIL, Gentium Plus, Andika, Cardo
- Interface sans-serif: Inter, Noto Sans, Fira Sans, IBM Plex Sans
- Body serif: Noto Serif, EB Garamond, Libre Baskerville, Lora, Source Serif 4, Merriweather
- High fantasy: Cinzel, Uncial Antiqua, MedievalSharp
- Scripts: Noto Sans Runic, Noto Sans Old Turkic, Noto Sans Symbols 2
- Monospace: JetBrains Mono, Fira Code, Noto Sans Mono

Downloads show their progress; on networks in mainland China you can enter a GitHub accelerator prefix (such as `https://ghfast.top/`). You can also **Add from local file** (TTF / OTF / WOFF / WOFF2); the font family name is read from the file and registered. Just type an installed font's name into a font slot to use it. To stop one download, click **Cancel** below that font’s progress indicator. You can retry later while other fonts continue downloading.

## 7. Connections to other modules

- **Script**: a font assigned to a script in the Theme is used for it; otherwise the font set on the Script page (a system font name or an embedded font) is used, and failing both, the **Custom script** slot.
- **Settings → Project settings → Languages & fonts → Font for language data** is a project setting (it travels with the project), while the Theme's **Language data** slot is an application setting; when both are set, the project setting wins.
- Dictionary exports use the language data font from the project settings.

</div>
