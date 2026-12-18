---
layout: qonlang-guide
permalink: /cerf/qonlang/en/script/index.html
title: Qonlang · Script
description: The Script page in Qonlang — glyph tables for custom writing systems, importing from font files, embedded fonts, the drawing pad and font export, transliteration-to-script mapping rules, and how scripts show up in the lexicon, corpus and exports.
lang: en
section: script
slug: script
---

<div class="q-mod-head">
  <div class="q-mod-top">
    <h1 class="q-mod-title">Script <span class="q-badge q-badge-accent">Aelith Runes / Tsahun</span></h1>
    <div class="q-seg">
      <button type="button" class="active" data-stage-jump="stage-script-glyphs">Glyphs</button>
      <button type="button" data-stage-jump="stage-script-pad">Glyph Pad</button>
      <button type="button" data-stage-jump="stage-script-rules">Mapping &amp; Packing</button>
    </div>
    <div class="q-mod-actions">
      <button type="button" class="q-btn q-sm" data-hotspot="sc-tools">Import / Export TTF</button>
      <button type="button" class="q-btn q-sm" data-hotspot="sc-insp">Marks &amp; Kerning</button>
      <button type="button" class="q-btn q-primary q-sm" data-hotspot="scp-tools">Hand-Draw Pad</button>
    </div>
  </div>
  <div class="q-booktabs">
    <button type="button" class="q-booktab active" data-stage-jump="stage-script-glyphs">Aelith Runes (Marks + Kerning)</button>
    <button type="button" class="q-booktab" data-stage-jump="stage-script-rules">Tsahun Syllabary (Packing + Vertical)</button>
  </div>
  <div class="q-mod-hint"><strong>Complete Conscript Studio:</strong> Hand-draw, vectorize images, import fonts or RIME tables, configure diacritic offsets &amp; kerning groups, pack syllables, render vertically, and export TTF/OTF.</div>
</div>

<section class="q-stage" id="stage-script-glyphs" data-stage-title="Tab 1 · Glyph Table: Multi-Source Input, Diacritics & Kerning">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Tab 1 · Glyph Table: Multi-Source Input, Diacritics & Kerning</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="script-glyphs" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/script-glyphs.webp" alt="Tab 1 · Glyph Table: Multi-Source Input, Diacritics & Kerning" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>

<section class="q-stage" id="stage-script-pad" data-stage-title="Vector Glyph Pad: Tracing Underlay, Bezier, Components & Metrics">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Vector Glyph Pad: Tracing Underlay, Bezier, Components & Metrics</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="script-pad" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/script-pad.webp" alt="Vector Glyph Pad: Tracing Underlay, Bezier, Components & Metrics" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>

<div class="q-doc-body" markdown="1">

# Script

The **Script** page manages a language's **custom writing systems**: alphabets, syllabaries or abugidas of your own design, or ready-made Unicode blocks you borrow (runes, Tengwar in the Private Use Area, Devanagari…). Once a script is defined, the lexicon gets a Script column, corpus sentences and phrases get a script line, and dictionary exports include it — all generated automatically from rules.

A language can have several scripts (say, a formal hand and a cursive). Next to the page title is the switch between the three sub-pages **Glyphs / Mapping rules / Preview**; further right, each script of the language has its own bookmark tab. Click a tab to switch; press and drag it onto another tab to change their order.

For a hands-on first example, start with [Vowel signs and Rime dictionaries](#script-starter).

Right-click any glyph in a multiselection to change the category for all selected glyphs, delete them or clear the selection.

## 1. Creating a script and its basic properties

To remove a newly created script, right-click its name in the tab bar and choose **Delete**. Use **Undo** in the notification to restore it.

Use **New script** at the far right of the title bar, then set in the inspector:

| Field | Description |
|---|---|
| Name | e.g. "Aelith runes" |
| Type | Alphabet / Abjad / Abugida / Syllabary / Logographic / Featural / Mixed / Other. The type doesn't affect the engine; it only decides which hints the Mapping rules page gives you |
| Direction | Left to right / right to left / top to bottom. RTL makes displays use `dir="rtl"`; top to bottom is vertical by itself |
| Vertical layout | Off by default. When on, everywhere this script is displayed (corpus, phrasebook, lexicon, entry cards, character panel, the preview on this page) it is laid out vertically (`writing-mode`) with upright glyphs; columns run right-to-left, or left-to-right if the direction is set to left to right |
| Parentheses | How parentheses in the source text (half- or full-width) are written in the script: **Keep them, transliterate inside and outside separately** (default, e.g. "kala（mira kala）") / **Drop them, merge the content into the word** (optional letters such as "tal(a)n" are merged into the word; a parenthesised phrase becomes a space) / **Drop them together with their content** |
| Font | A system font name, or an imported font file embedded in the project |
| Notes | Free text |

**Corpus folder scope:** in the script’s basic properties, choose **All folders**, **Hide in corpus**, or **Custom folders**. A custom scope includes entire selected subtrees and can exclude individual subtrees within them; `Default` means only unfiled records. Sentences, phrases, entry examples, the script’s corpus preview and interlinear exports use the same scope. Lexicon word forms are unaffected. Moved or copied records follow their destination folder’s scope; newly copied folders do not inherit exclusions tied to the original folder IDs. Source text, manual script forms and confirmed token analyses are preserved.

## 2. Fonts

- **System font name**: for fonts installed on the computer, just type the name.
- **Import font file**: TTF / OTF / TTC / WOFF / WOFF2. The file is stored in the project file as a data URL, so it displays on any computer. TTF / OTF / TTC can also provide the glyph list (see below).
- With a font, the glyph cards, the inspector title and the **Character** input use the script's font; Private Use Area glyphs show as boxes without one.
- **Changing the font in Theme**: below [Theme → Font slots](/cerf/qonlang/en/skin/#4-font-slots), every script of the current project is listed and can be given its own font (installed from the font library or imported locally), which takes priority over the setting here; it only changes the display on this computer and doesn't touch the project file.
- Without a font, script text falls back to the Theme's "custom script" font slot, and then to the language data font.
- **Export font** <a id="export-font"></a>: the **Export font** menu above the **Glyphs** tab. **Export TTF** and **Export WOFF** rebuild a font from the embedded font's glyphs plus every drawn or edited glyph (drawn ones replace the originals) and save it; **Update embedded font** replaces this script's embedded font with the rebuilt TTF, so the project carries the edited font, with Undo on the toast.
  - When the embedded font is **TrueType**, the original file is operated on rather than rewritten: only the glyphs you drew or edited are swapped in, glyph ids stay exactly as they were and new glyphs are appended at the end, so the original font's **kerning, ligatures and the hinting of every other glyph are kept as they are**.
  - What can't be kept: the **hinting of the glyphs you edited** no longer matches their new outlines, so it is dropped; a **composite glyph** that references a glyph you edited changes with it (edit `A` and `Á` `À` `Ä` … change too); the **digital signature** is always dropped.
  - Reading glyphs from a TTC extracts its first face without changing glyph IDs. If that face is TrueType, font export also uses the layout-preserving path above. A TTC embedded directly without reading glyphs still uses the rebuild path below.
  - When the embedded font is an **OTF (CFF outlines), a WOFF / WOFF2, a TTC, or there is no embedded font at all**, the font has to be written from scratch: only glyphs mapped to characters are included, everything is rescaled to 1000 units per em, and kerning, ligatures and hinting cannot be kept. An embedded WOFF2 font can't even be read, so only the glyphs you drew or edited come out.

## 3. Glyphs

When space is tight, open **More** (…) to find **Import glyph from image**, **Read glyphs from font**, **Paste glyph list** and **Auto-categorize**. **Add glyph** stays on the toolbar. If **Export font** and **Draw a glyph** appear as icons, hover to see their names.

You can combine the following five ways of adding glyphs.

1. **Read glyphs from font**: reads the glyph list and names from TTF, OTF, WOFF, WOFF2 and TTC (the first face in a collection). The preview lists each internal glyph ID once: multiple Unicode aliases for one glyph do not create duplicate records, and all aliases remain usable. Different glyph IDs are kept separate even if their outlines look identical. Basic Latin letter and digit aliases are filled together as transliteration values; other readings are left for you to enter. Unencoded ligatures and alternate glyphs are included and assigned unused private-use characters. Their original glyph IDs and GSUB / GPOS layout tables remain intact, so they can be mapped directly without breaking the font’s existing ligatures. When the font contains glyph names, choose whether to use them as names, transliterations, notes or categories, or skip them. Inspect conflicts before importing. Existing entries take priority.

   Choose a font, inspect the glyph preview and alias/unencoded counts, then choose **Import glyphs** to embed the font and add records. Importing the same font again reuses existing glyphs without overwriting readings, names or drawings. Opening an old project never deletes alias records automatically. When you confirm reimporting a byte-identical font, the preview counts old default duplicates that can be merged safely. A single edited representative keeps its stable ID and custom metadata; existing readings are transferred only where other mappings cannot change. Drawings, conflicts and uncertain sources are preserved as separate records. One Undo restores the complete pre-import font and all old records, and merged legacy IDs still resolve to the representative glyph. The preview also reports detected kerning groups and rules. When static pair adjustments coexist with contextual or script-specific positioning, the import preview identifies the part handled by the original font; those positioning features remain active. Horizontal GPOS kerning and legacy kern pairs are supported. A font containing only individual pairs imports them as individual pairs. Compressed fonts are decoded on this device. If the compiled font has no author-assigned group names, imported groups are named by side, number and a representative glyph. Confirm the import to apply the spacing. Manual rules take precedence, and reimporting the same file preserves your edits.
2. **Paste glyph list**: one line per glyph — "character transliteration name", separated by tabs or spaces, e.g. `ᚠ f fehu`. The import preview in the inspector updates as you paste, and the card for the line you changed flashes; characters already present are faded and skipped.
3. **Add glyph**: add them one by one by hand.
4. **Draw a glyph**: **Draw a glyph** above the glyph table (or **Draw this glyph** / **Edit drawing** in a glyph's inspector) opens the **drawing pad** for drawing a character by hand or editing a character from the font; see [Drawing pad](#glyph-pad) below. After **Save**, Qonlang turns the hand-drawn characters of this script into a font placed first in the script's font stack — the glyph table, the inspector, the lexicon's script column, entry cards, the corpus and transliteration results all show them, and other characters keep using the original font. An empty character gets a Private Use Area code point automatically (skipping ones used by any script in the project or present in the embedded font); if the character is an existing one (such as `a`), `a` in this script is shown in your handwriting. **Edit drawing** redraws it and **Remove drawing** turns it back into an ordinary glyph.
5. **Import glyph from image** accepts one or more SVG, PNG, JPEG, WebP, GIF or BMP files, up to 32 MB each. Each file produces one glyph. Select files in the preview, adjust the threshold and inversion separately, and edit names and transliterations. Confirm the selection together. Unreadable files are marked and skipped. SVGs follow the same monochrome rasterization and outline extraction as other images. The resulting outlines are editable, including their counters.

Each glyph has:

| Field | Description |
|---|---|
| Character | The glyph itself (combining marks allowed; Private Use Area code points too) |
| Transliteration | What stands for the glyph in the **Transcribe from** field (the headword's spelling by default; a logographic script can use codes such as `aa01`); **the mapping rules are generated from it**. Leave it empty to exclude the glyph from automatic mapping |
| Name | Glyph name |
| Category | Letter / Vowel sign / Consonant / Syllable / Mark / Number / Punctuation / PUA glyph / Space / Other, or a custom one. **Auto-categorize** looks at the transliteration first: it is read as sounds using the primary orthography (if **Transcribe from** is set to a pronunciation, the value is taken as sounds directly) — all vowels make a vowel sign, all consonants a consonant, both a syllable; transliterations that are punctuation or digits count as such. Only glyphs without a transliteration are classified by the character itself (letter, mark, PUA glyph…). Categories you named yourself are left alone, and a toast reports how many went into each category. New glyphs read from a font or pasted in are categorised the same way |
| Notes | |

Glyph cards can be filtered by category; click a card to edit it in the inspector.


### Positioning glyphs as marks {#mark-placement}

In **Script → Glyphs**, select a glyph and find **Mark placement** in the inspector. Choose **Above**, **Below**, **Overlay**, **Left** or **Right**. Choose **Ordinary glyph** to let it occupy its own position again. After rule mapping or syllable packing produces the final text, consecutive marks attach to the preceding base. A mark at the start of a line or after whitespace retains its own character.

Horizontal and vertical offsets use em and scale with the font size. Positive horizontal values move right, and positive vertical values move down. Try `ka↑↓` in the public Aelith example’s inscription script. The arrows map to a dot `˙` and a low line `ˍ`, both attached to the same `a` glyph, `ᚨ`. Selecting and copying the text retains its characters in the original order.

### Letter spacing and kerning pairs {#glyph-spacing}

On the **Script** page, scroll to the bottom of the inspector for the whole script. **Letter spacing and kerning** is always expanded there. If you are inspecting a single glyph, switch to **Preview** to return to the script settings. **Default letter spacing (em)** applies to adjacent base glyphs in this script. Positive values spread them apart and negative values bring them closer. Under **Kerning pairs**, enter or select two base glyphs in reading order, enter the adjustment, then click the plus button to save the pair. The adjustment is added to the default spacing. Reversing the glyphs makes a different pair. Deleting a rule falls back to the next applicable group rule or the default spacing. An explicit zero overrides a broader adjustment. Marks stay with their base, with no extra tracking inside the group.

In the Aelith inscription example, default spacing is `0.04 em` and the `ᚲ → ᚨ` pair adds `−0.12 em`, bringing those two bases `0.08 em` closer than their original spacing. These settings control the project’s rendered text and preserve both its Unicode characters and the kerning tables of existing font files.

To adjust several glyphs together, select a glyph in the table and choose an existing group in the **Kerning groups** field in the inspector. To create a group, select **New kerning group…**, enter the **Group name** in the field that appears, and choose **Add** or **Cancel**. These controls follow the same layout as the other inspector fields. By default, the group applies to either position. Select **Separate first and second groups** to set **As first glyph** and **As second glyph** independently in reading order. Back in **Kerning pairs** for the whole script, either side can be an **Individual glyph** or a group. A glyph–glyph match takes precedence, followed by glyph–group, group–glyph and finally group–group.
### Drawing pad {#glyph-pad}

Choose **Import tracing image** to place a reference beneath your strokes. The image is scaled proportionally, converted to grayscale and displayed at 32% opacity.

1. After import, the **Ink** layer stays active so you can start drawing. To align the reference, switch to **Tracing image**. Drag inside the frame to move the image, drag a corner to resize it, or use the round handle above the frame to rotate it. **Lock proportions** is on by default. Turn it off to adjust width and height independently, or hold Shift while dragging a corner to scale proportionally.
2. For precise alignment, use **Horizontal offset**, **Vertical offset**, **Width (%)**, **Height (%)** and **Rotation (°)**. Positive offsets move the image right or up in font units. Positive angles rotate it clockwise. With the reference selected, the arrow keys move it by 10 font units, or 50 with Shift. **Reset tracing image** restores the original position, size and angle.
3. Switch back to **Ink** to continue drawing. Turning off **Show tracing image** also returns you to **Ink**. Showing it again restores the position, size and angle you set. Each layer has its own undo and redo history, including undo for **Reset tracing image**.

The reference lasts for the current drawing session. Saving and font export keep only the strokes and outlines you drew. To turn the image itself into a character, choose **Import glyph from image** in the glyph table.

The Aelith sample includes two overlapping rectangles named Cross. The center stays solid in the drawing and font preview. Compare it with the hollow diamond punctuation mark. Reversing an outline can create a counter where opposite directions cancel.

The glyph table, lexicon and corpus display saved drawings through a generated font. Joins and crossings form continuous ink, while enclosed counters stay open. Reopen the drawing pad to edit the original strokes and nodes.

The pad shows the ascender, cap height, x-height, baseline (green) and descender; the grey area is the body box, the two vertical lines are the glyph's origin and advance width, and the dot under the right line can be dragged to change the advance (or type it into **Advance**). A glyph is made of **strokes** (lines drawn with the pen) and **outlines** (filled closed shapes: loaded from the font or dragged out with Shapes), layered together.

**Loading from the font**: when a glyph has no drawing yet and the script's embedded font has this character, the pad loads its outline as soon as it opens, ready to edit. **Load from font** next to the title reloads it at any time, replacing what is on the pad (undoable). WOFF2 fonts can't be read.

**Grid and guides**, **Project presets** and **Insert component** open floating panels anchored to their buttons without changing the toolbar or canvas height. Only one is open at a time. Edit fields, add guides or save presets within the panel; click outside it or press Escape to close it. Applying a preset or inserting a component also closes the panel so you can continue on the canvas.

| Tool | How it works |
|---|---|
| **Pen** | Draw freehand; **Weight** sets the line width. **Stabilizer** runs 0–10, default 5, remembered on this computer: the tip hangs on a string behind the pointer, and while drawing you see the string and a ring at the pointer — higher is steadier but lags more. Each stroke is smoothed when you lift. Dragging no longer turns the cursor into a "forbidden" sign or breaks the stroke (a browser drag used to start), and drawing carries on when the pointer leaves the canvas |
| **Shapes** | Drag out a rectangle, ellipse or regular polygon (adjust **Sides**) — these three are filled outlines — or a straight line, which is a stroke using **Weight**. Hold Shift for a square, circle or 45° line |
| **Bézier** | Click to add anchors, or drag to pull out symmetric handles. Continue adding anchors, then choose **Close curve** or press Enter to finish a closed contour. Escape discards the unfinished path. With **Nodes**, drag anchors and handles; select a segment endpoint to convert the segment to a line, quadratic or cubic curve, or **Split** it without changing its shape |
| **Select** | Click or drag a box to select strokes and outlines (Shift adds); drag to move, drag the square at the top-right corner to scale (Shift keeps proportions); arrow keys nudge by 10, Shift by 50; Ctrl+A selects everything, Delete removes |
| **Nodes** | Click an outline or stroke to show its nodes: squares are on-curve points and small circles are control points; drag them to reshape, and Delete removes the selected node |
| **Eraser** | Locally erase ink with a circular brush: click or drag; the circle shows its range. The independent **Eraser diameter** slider ranges from 10–220 font units, default 60. Works on strokes, closed shapes and loaded font outlines. Releasing the pointer completes one undoable erase action; **Save** writes the result back to the glyph |

To remove particular objects, switch to **Select**, select strokes or outlines, then press Delete or choose **Delete selection**. **Clear canvas** in the upper toolbar asks for confirmation and clears all strokes and outlines on the current canvas. Both operations can be undone in the drawing editor.

The actions row under the tools applies to the selection, or to the whole glyph when nothing is selected (its left end says **n selected** or **Whole glyph**):

- **W** / **H** resize by the bounding box, keeping the bottom-left corner; stroke weights stay the same. The chain between them is **Lock aspect ratio**.
- **Flip horizontally**, **Flip vertically**.
- **Reverse**: reverses outline direction — use it when a hole is filled or a shape has turned into a hole; for strokes it reverses the point order.
- **Outline**: turns filled outlines into strokes along their edges (a hollow glyph), using **Weight**.
- **Bold**: one-click bold, thickening each side by the number of font units typed next to it (strokes get heavier, outlines grow outward and holes shrink).
- **Duplicate (offset down-right)** and **Delete selection** need a selection.

Ctrl+Z undoes and Ctrl+Y or Ctrl+Shift+Z redoes, for the pad's own steps only; the bin button **Clear all** starts over. Scroll to zoom, drag with the middle button to pan, and click the percentage button to reset the view. Nothing is written back until **Save**; clicking outside the pad (or pressing Esc with nothing selected) closes it without saving.

With the **Nodes** tool, select an anchor to use **Smooth node** or **Corner node** in the selected-segment row, for both pen strokes and closed outlines. Smooth handles stay collinear: dragging one keeps the opposite handle’s length while updating its direction; moving the anchor carries both handles. Corner mode retracts the handles to the anchor so each side can be adjusted independently. The mode is saved in the project and remains editable after reopening; stroke weight stays unchanged. **Insert node** splits the selected segment at its midpoint, or double-click the actual curve to insert at that position. **Delete node** or Delete removes the selected node. Insertion preserves the original curve, and each conversion, insertion or deletion is undoable. Existing strokes, outlines and font exports remain supported.

**Grid and guides**: choose its button to open a floating panel and toggle the visible grid and snapping separately, set the step and X/Y origin, or add named horizontal and vertical guides at font-unit coordinates. Changing the origin does not move existing ink. Hold Alt while drawing or dragging nodes to bypass snapping. When zoomed out, the display skips some grid lines; snapping still uses your exact step. Guides aid editing and do not change the exported font’s ascender or descender metrics.

**Characters and components**: use the switch above the glyph table. Components belong to the current script; draw, rename, edit or delete them without assigning character codes. They do not enter mappings, transliteration or font exports. In any pad, enter a **Component name** and choose **Save as component**: this saves the selection, or the whole pad when nothing is selected, and leaves the pad open. In another character’s pad, expand **Insert component** and choose one. An independent copy is inserted and selected, ready to drag, scale or edit by nodes. Editing a copy does not change the library, and deleting a library component does not change copies already inserted.

**Project presets**: enter a name and save the current advance, stroke weight, grid, snapping, origin and guides. Presets travel with the project and are available to every script in it. Select one and **Apply**, or **Set as default** for the next pad you open. Existing glyphs keep their own advance when opened; explicitly applying a preset changes it. **Clear default** keeps the preset without automatically applying it. **Reset settings** restores the original pad defaults. Saving components or presets changes the project immediately; cancelling the pad only discards unsaved edits to the glyph.

Click the first glyph and Shift-click the last to select a range. Copy with Ctrl+C, switch languages, open the destination script’s glyph table and paste with Ctrl+V (⌘C and ⌘V on macOS). This transfers the character, readings, name, category, notes and hand-drawn geometry. Characters already in the destination are skipped. For private-use characters supplied by a font, choose a font that contains them in the destination script.

## 4. Mapping rules

<section class="q-stage" id="stage-script-rules" data-stage-title="Tab 2 · Mapping Rules & Syllable Packing (Tsahun Vertical Example)">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Tab 2 · Mapping Rules & Syllable Packing (Tsahun Vertical Example)</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="script-rules" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/script-rules.webp" alt="Tab 2 · Mapping Rules & Syllable Packing (Tsahun Vertical Example)" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>


The rule language is the same as on the Sound changes page (see [Rule language](/cerf/qonlang/en/sound-changes/#rule-language)), with a list view and a source view.

The list shows the glyph-table mapping as a highlighted block. Place rules above it to change the transcription before lookup, or below it to process the resulting glyphs. Use `@glyphs` in source. The spelling `@glyph` is also accepted. Older rules without a marker apply the glyph table last.

The special part is the line `@glyphs`: it expands into **the mapping generated from the glyph table** — one `transliteration > character` rule per glyph with a transliteration, sorted by transliteration length, longest first (`th` before `t`, so the short one doesn't eat the long one). You can inspect the expansion under **Automatic mapping** at the bottom of the page (the glyphs on the right are shown in the script's font). Transliterations containing symbols that mean something in rules (`?` `.` `#` `*`), or capital letters that share a name with a class, get a backslash in front when expanded (`\? > ⸮`) so they are matched literally — giving a glyph to a question mark no longer turns entire words into that glyph.

Rules written **before** `@glyphs` run first; rules **after** it run last. That is how the different script types are handled:

To map a halfwidth comma, put `,` alone in the glyph's transliteration field, or explicitly write `\, > target glyph` in the mapping rules. A lone comma is literal punctuation, while ordinary alternate-reading fields such as `a,b` retain their existing separator meaning. Automatic writing omits an unassigned halfwidth or fullwidth comma from the source. To display the original comma, assign it to itself. The same mapping reaches ordinary and vertical scripts, script tests/corpus previews and automatic corpus/phrasebook script lines. In syllable packing, commas are kept outside consonant-vowel packing. Ordinary hand-entered script overrides stay literal; scripts reading inspector codes continue to map hand-entered codes. This display change does not rewrite original sentences, tokens or chosen entries.

| Type | Typical approach |
|---|---|
| Alphabet | Usually just `@glyphs`; for digraphs, give the dedicated glyph a longer transliteration |
| Abjad | Delete unwritten vowels before `@glyphs`: `[aiu] > / C_` |
| Abugida | Mark originally word-final consonants first, then handle the inherent vowel and vowel signs. See the tutorial below |
| Syllabary | One glyph per syllable with its transliteration (ka, ki…); longest match is handled automatically. For complex packing patterns use **Syllable packing** below |
| Logographic | Fill in each word by hand in the lexicon's **Script form**; rules only handle the regular part |
| Featural | Map classes to components first, then assemble them with rules |
| Mixed | Write each part as a separate block of rules and use `-*` stage snapshots to inspect intermediate results |

Rules can refer to the classes and digraphs from the Phonology page. In the inspector's **Try it** box, type a transliteration (words separated by spaces) and the script appears immediately.

The inspector also has **Transcribe from**: by default a script transcribes the entry's **headword**, but you can switch it to a **stem**, the **pronunciation** in one orthography, or an **inspector module** (for instance a field that holds another transcription); when that field is empty it falls back to the headword. The lexicon's script column, entry cards and this script's line in the corpus all follow it.

When it is an **inspector module** (a logographic script: glyphs are transliterated with codes, and each entry lists its glyph codes in a field), the script lines in the corpus, the phrasebook, the script page preview and exports are no longer transcribed from the sentence itself. Instead **each word is looked up in the lexicon** — by the entry its analysis picked in the corpus, otherwise by headword and inflected forms — and written from that entry's field; words that aren't found keep their spelling. Codes typed into a hand-entered script form, for an entry or a sentence, turn into glyphs too.

**When a word is made of several morphemes** (a word written with a hyphen, such as `naegō-moh`, or a word you split with **Fix** in the corpus), **each piece of the script line is written on its own**: first the entry that piece is attached to, then the word's own entry if it recognises that spelling, then the spellings of the piece's morpheme, then the piece's own spelling looked up in the lexicon — and the piece is written from whichever entry is found. A piece that isn't found simply falls back to transliterating its own spelling and doesn't affect the others; only when no piece can be written does the word fall back as a whole.

**Syllable packing** and **Automatic mapping** are two titled sections below the rule list; the triangle to the right of each title collapses it. When **Add rule** makes the rule list taller, they simply move down.

### Vowel signs and Rime dictionaries {#script-starter}

Try three spellings. In this example, `क` by itself reads `ka`. Add the vowel sign `ि` to write `ki` as `कि`, or the vowel-cancelling sign `्` to write a bare `k` as `क्`. These Devanagari characters are examples you can replace with your own.

**1. Give two characters their readings.** In **Script**, create a script of type **Abugida**. Under **Glyphs → Paste glyph list**, paste these two rows, check the preview and confirm. The left column is what you want to display; the right column is what you will type. A vowel sign displayed on its own may appear on a dotted circle. Copy the character in the box below.

```text
क	k
ि	i
```

**2. Try `ki` first.** Under **Mapping rules → Source**, leave just `@glyphs`. Type `ki` in the inspector’s test box. The glyph table turns `k` into `क` and `i` into `ि`. Together they read `कि`. The font draws the sign on the left, but you still enter `k` first. Leave syllable packing off so the mapping rules are used.

**3. Tell `ka` and `k` apart.** Replace the source with these four lines:

```text
C=k
C > C् / _#
a > / C_
@glyphs
```

The first line puts `k` in the consonant class `C`. The second adds the cancelling sign to a consonant that was originally word-final. The third removes `a` after a consonant because its glyph already supplies that vowel. The last line applies the glyph table. Try `ka ki k`: you should see **क कि क्**. The order matters: mark an originally bare consonant before dropping `a`.

To add the consonant `t`, enter `त` with reading `t` in the glyph table and change the first rule to `C=k t`. Type `ti` to get `ति` with the same vowel sign.

**For a script that writes only consonants**, try a separate table with `כ` for `k` and `ת` for `t`. Use two lines of source: `[aiu] > / _` to drop those three short vowels, followed by `@glyphs` to look up the remaining letters. Type `kat` to get `כת`.

**If you already have a Rime dictionary, check what one row represents.** In your `.dict.yaml`, find the line containing only `...`. The code table begins below it. These three example rows each give a complete written syllable:

```text
क	ka	100
कि	ki	80
क्	k	60
```

Create a second script to try this. Remove the header, comments and the final weight column. Paste these two columns in **Paste glyph list**:

```text
क	ka
कि	ki
क्	k
```

For this script, leave just `@glyphs` in the rule source. Type `ka ki k` to get the same **क कि क्**. If your table encodes consonants and vowel signs separately, follow steps 1–3 instead. Combine alternative readings of a character in one value, such as `ka/ga`. Choose one automatic output for a code that has multiple candidates. If the dictionary declares custom `columns`, use its actual text and code columns. For keyboard shortcuts that differ from your headword spellings, convert the codes or select a custom field containing them as the script’s transcription source.

For the source dictionary format, see the [official Rime schema guide](https://github.com/rime/home/wiki/RimeWithSchemata).

### Syllable packing

**Syllable packing**, below the rules tab, is an alternative route for **CV / VC syllabaries**: when enabled, the rule chain is skipped and the transliteration is packed into syllables using the glyph readings.

**The packing grid is derived from the glyph table itself**: every glyph whose reading splits into exactly "one consonant + one vowel" (or the reverse) is a grid cell, and readings longer than that (whole words, root blocks) are preferred as whole chunks. So once the glyph readings are right, packing works.

The remaining settings are things the software can't infer and you need to tell it:

| Setting | Description |
|---|---|
| Killer (vowel-cancelling) reading | The reading of the glyph that removes a vowel or marks a voiceless sound, e.g. `∅` |
| Borrowed vowel | Which vowel to borrow when a consonant has no vowel to pack with; the killer then cancels it |
| Letters needing a mark | Space-separated. These consonants read as voiced when they appear alone, so they are either repeated across two cells or paired with the killer |
| Vowels | Space-separated; tells the software which units are vowels |
| Transcription units | Space-separated, digraphs included, e.g. `th dh ch á â a e …` |
| Spelling → glyph letter | One per line, e.g. `dh=th`, `b=p`, `ch=h`, folding voiced sounds and digraphs into the letters used in the glyph table |
| How many copies a vowel gets | e.g. `á é = 2`, `â ê = 3`: half-long and long vowels are written once more in the middle |
| Base vowel of a long vowel | e.g. `á=a`, telling the software which plain vowel a vowel with a diacritic is based on |

The packing logic: a short vowel between two grid cells is written twice; a voiceless sound appears across two cells while a voiced one appears only once; word-initial voiceless sounds and consonants with no vowel to pack with get the killer; in the headword part before a middle dot, the killer and long-vowel marks may be omitted. **Without a killer reading**, a word-final consonant with no vowel to pack with is simply written as the consonant itself, without borrowing a vowel — so the preview doesn't grow an extra vowel out of nowhere.

Enable **Choose glyphs from the current segment, left to right** when the project needs packing to consume text in that order. You can list readings allowed to lose their vowel, a glyph reading for a noninitial segment, and how a vowel changes before a cluster. The project’s glyph table must contain the chosen readings. An explicitly delimited initial or final cluster can use an eligible CVC glyph followed by the cancellation mark. When the consonants need separate glyphs, packing can prefer the vowel of that syllable.

To assign spellings to punctuation, spaces, boundaries or mathematical signs, add ordered Unicode regular expressions and output glyphs under **Symbol mappings (first match wins)**. A blank output omits a match. If one match produces several glyphs, each retains the same source range. You can still apply [mark placement](#mark-placement) or [letter spacing](#glyph-spacing) to the resulting glyphs.

The Kessar script of Theusrin (瑟乌丝林语) is configured this way following the "Writing rules" chapter of its grammar. Checked against the spellings of 414 words in that grammar, about 60% match exactly; most of the rest are cases where the grammar writes a whole root with its inherent-sound glyph — that is lexical information, and can be filled in by hand in the entry's **Script form** to override.

## 5. Preview

The **Preview** sub-page shows the first 40 lexicon entries and the first 10 corpus sentences converted to the script, to help check the rules.

## 6. Connections

| Where | What you see |
|---|---|
| Lexicon list | Tick "Script: name" under **Columns** to add a column shown in the script's font |
| Lexicon Edit mode | The **Script form** field overrides the automatic result by hand (for logographic scripts and irregular spellings) |
| Entry card / hover card | A script line below the headword |
| Corpus | A script line at the top of the editor and of list cards; all exports (Leipzig, Markdown, HTML, LaTeX) include the script line; custom templates use `&#123;&#123;script&#125;&#125;` |
| Phrasebook | A script line at the top of each card |
| Dictionary export | The script follows the headword (can be turned off) |
| Character panel | The **project characters** tab lists every glyph of the current language; click to insert |
| Theme | Each script can be given its own font (taking priority over the script's own font); the "custom script" font slot is the default when there is no font |

## 7. Tips

- Want the script to apply **only to some words**? Set the **Script form** of the words you don't want converted to the same text as the headword.
- No system font can display Private Use Area (PUA) glyphs, so embed the font. A font assigned to a script in Theme only applies on your computer; projects you send to others rely on the embedded font.
- A large font file (several MB) makes the project file larger too. That is a deliberate trade-off: the project carries everything it needs.
- Hand-drawn glyphs are stored as strokes (tens to hundreds of points) and outlines inside the project file, so they show up on another computer without any extra font. To use them in other software, [export the font](#export-font).

</div>
