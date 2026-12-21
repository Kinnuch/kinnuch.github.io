---
layout: qonlang-guide
permalink: /cerf/qonlang/en/lexicon/index.html
title: Qonlang · Lexicon
description: The Lexicon page in Qonlang — View and Edit modes, custom columns and widths, entry fields, senses and etymology chains, the history row and correcting a step, merging duplicates, multi-select and batch tags, example sentences, the relation graph and compare view, CSV and Lexicanter import, dictionary export.
lang: en
section: lexicon
slug: lexicon
---

<div class="q-mod-head">
  <div class="q-mod-top">
    <h1 class="q-mod-title">Lexicon <span class="q-badge">40 entries</span></h1>
    <div class="q-seg">
      <button type="button" class="active" data-stage-jump="stage-lexicon-list">Entries</button>
      <button type="button" data-stage-jump="stage-lexicon-edit">Edit &amp; Audio</button>
      <button type="button" data-stage-jump="stage-lexicon-taxonomy">POS &amp; Dims</button>
      <button type="button" data-stage-jump="stage-lexicon-graph">Relation Graph</button>
      <button type="button" data-stage-jump="stage-lexicon-import">CSV Import</button>
    </div>
    <div class="q-mod-actions">
      <button type="button" class="q-btn q-sm" data-hotspot="lx-io">Columns &amp; Export</button>
      <button type="button" class="q-btn q-primary q-sm" data-hotspot="lx-card">Entry Card</button>
    </div>
  </div>
  <div class="q-mod-hint"><strong>Core Hub:</strong> Pronunciations, custom scripts, derived inflections, and example sentences update automatically. Click the 5 tabs above to jump across real views!</div>
</div>

<section class="q-stage" id="stage-lexicon-list" data-stage-title="Main View · Virtualized Table + Right Entry Card (Aelith kaso)">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Main View · Virtualized Table + Right Entry Card (Aelith kaso)</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="lexicon-list" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/lexicon-list.webp" alt="Main View · Virtualized Table + Right Entry Card (Aelith kaso)" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>

<div class="q-doc-body" markdown="1">

# Lexicon

The lexicon is the heart of a project: each record is a **lexeme** — the word, part of speech, senses, etymology, stems and inflected forms, pronunciations, script forms, relations and tags.

Document examples in View mode preserve table cells, bold and italic text and highlight the matching visible word. Right-click a selected row in a multiselection to open the bulk tag panel, delete the selected entries or clear the selection.

Project settings let you choose one definition language, two languages, or all available definitions. Corpus translations have a separate setting.

Copy or cut one or more selected entries from the toolbar, context menu or with Ctrl/Command+C/X, then paste with Ctrl/Command+V. Copies get new IDs, including links between the copied entries. A cut moves the records only on a successful paste in the current project. Incompatible language-specific references are reported and the original records are kept.

## 1. Sub-pages and modes {#1-sub-pages-and-modes}

In the inspector, kerned script forms and combining marks appear inside the editable field. Click the result to edit the underlying characters. Clear the override to use automatic transliteration again.

- **Entries**: the list plus the inspector.
- **Statistics** (pick a language in the top bar first): layout and interaction are described in [Common conventions](/cerf/qonlang/en/#common-conventions). It shows the total number of entries; the number and share with a definition / pronunciation / etymology / inflected forms / images / relations; entries that do and don't occur in the corpus; the number of senses; average word length; identical headwords; recent additions. Distributions are by part of speech, tag, initial letter, word length, etymology type, dialect and each dimension (part of speech, tag, initial letter and dimensions are clickable and filter the list); the ranking shows the entries used most in the corpus, and clicking one jumps to it.
- **Parts of speech & dimensions**: define parts of speech (name, abbreviation, bound paradigms, stem slots, the components of a compound part of speech) and grammatical dimensions (such as "number: singular / plural" or "case: nominative / accusative / locative", each value with a name and abbreviation). All of this is project data; the software presets no terminology.
  - **Renames follow through**: an entry's stems are stored under the stem slot's name, and its inflected forms under the slot name (value names joined with `.`). When you rename a stem slot or a dimension value and leave the input, content stored under the old name in every entry that uses it moves to the new name, and the lexicon's columns, scripts' **Transcribe from** and stem names written in paradigm pipelines change too; a toast says how many entries were moved. Anything already stored under the new name is left alone. Part-of-speech names and abbreviations and dimension names are stored by internal ID anyway, so renaming them shows up in the lexicon immediately.
  - **Stem slots**: which stems entries of this part of speech have, for example a noun's strong / middle / weak forms or a verb's stem vowel. Give each slot a name and a description (where it comes from, how it's used) and add slots with **+ Stem slot**. In Edit mode, entries of this part of speech list one stem input per slot, and the **stem** drop-down in paradigm pipelines offers these slots.
  - **Compound parts of speech**: add a few parts of speech under **Made of** below a part-of-speech card to make it a compound, for example "noun/verb" for a word that is both (if you haven't changed its name and abbreviation, they are built automatically from the components, like `noun/verb` and `n./v.`). The chips under **Made of** can be dragged to change their order, and an unchanged name and abbreviation are rebuilt to match. If a compound part of speech has no paradigm or stem slots of its own, those of its components are used (the first component with a paradigm); filtering by part of speech, `pos=` searches and the part-of-speech filter of lexicon evolution all take the components into account.
  - **Dimensions for some parts of speech only**: add parts of speech under **used for** on a dimension card, and entry editing only lists the dimensions that fit (dimensions that already have a value are still shown); with none selected, the dimension applies to all parts of speech.
  - **Inspector modules**: click **Add module** at the bottom of the page to add a kind of content the lexicon doesn't have by itself — variant characters of a logographic script, cultural notes, geographical distribution — without waiting for the software to add fields for your language. Give each module a title (per gloss language), choose whether its content is "a piece of text" or "a list of items (separated by 、)", and choose where it goes on the entry card: above the senses / between senses and etymology (default) / below the etymology / at the very bottom. **Used for** can restrict it to certain languages, **Font** can display it in a script's font (useful for variant characters), and **Column names also recognised on import** lists column headers that may appear in spreadsheets. The title, content and position controls line up across the row. In narrow windows, the selectors move below the title.
    In Edit mode the input appears at the same position; on the entry card it shows as a section (a list shows one box per item). The top-bar search accepts `title=text`, and **Columns** in the lexicon can add the module as a column. Deleting a module deletes what every entry filled in for it; this can be undone.
  - **Collapse one by one**: each part of speech, dimension and inspector module has a small triangle in front of it that folds it into a single line — name, abbreviation, followed in small print by its bound paradigms, stem slots, values and the parts of speech it applies to. **Collapse all / Expand all** next to each section title folds or unfolds the whole section. Collapsed states are remembered on this computer.

The **Entries** sub-page has two modes:

- **View mode**: the inspector shows a read-only entry card with a clean layout, good for looking things up — headword, script, pronunciation, part of speech, dimension values, senses, tags, etymology, history, stems, inflected forms, relations, derived words and your own inspector modules. Etymology, history, stems and inflected forms are each a block of their own (the inflected-forms block only lists what the paradigm produced; stems are a separate block), and the card's block visibility, font sizes and order are set block by block in [Theme](/cerf/qonlang/en/skin/) → Entry card; the symbols around pronunciations (`/…/`, `[…]`, none) are chosen in Settings → General settings → Display → Pronunciation brackets. A sense's registers show as boxed labels (one character in Chinese, such as `文`; abbreviations in English, such as `lit.`); **Settings → General settings → Display → Register labels on entry cards** can switch to full names. When a sense has its own part of speech that differs from the entry's (common for entries with a compound part of speech), its abbreviation (e.g. `n.`) is shown faintly before the definition. Example sentences are listed below the card, separated by a rule. Every word on the card can be clicked to jump to it.
- **Edit mode**: the inspector becomes a form for editing field by field.

**History** <a id="history"></a>: in View mode there may be a **History** row between the entry card and the example sentences, stringing together the forms this word went through from its source, such as `PAe kasu → CAe kaso → Ae kaso`. It appears when the etymology source is an entry, a morpheme, or a custom source whose language name matches a language or a [historical stage](/cerf/qonlang/en/languages/#historical-stages), and some sound-change rule set has every stage marker from the source's stage to this entry's stage bound to a language (or a stage of a language). The label before each form is the stage abbreviation, or else the language abbreviation, or else the stage marker's name; the rule set's name at the start of the row opens that rule set. If the final result doesn't match the entry's spelling, **mismatch** is shown next to it (hover it for "running the sound changes to the end does not give this entry's spelling; check the rules or the etymology"). In the default block order, History sits between the etymology and the stems; if you'd rather not see it, **Settings → General settings → Display → Show the history row on entry cards** hides the whole block (it is on by default).

**Correcting a step**: click the form of the step that came out wrong, type the right one and press Enter (or click elsewhere) — it is stored as an etymology **stage**, and every later step is re-derived from it. A corrected step is shown in the accent colour with a small pencil after it, and the ↺ next to it (**Back to the derived form**) takes the correction back; typing the derived form in again, or clearing the box, does the same. Only the lexicon inspector lets you edit — hover cards and the start-page gallery just show the row.

At the top there is also a **Relation graph** button <a id="graph"></a>: a graph centred on the current word showing derivation, composition, cognates, near-synonyms and other relations; click a node to switch to it. Concatenated forms in custom sources and stages (`gēs-sal`, `a + b`, `x·y`) are split into several nodes, and each piece is looked up in the source language as an entry or morpheme of the same form; pieces that are found can be clicked — that is how you jump across languages. Exact spelling takes priority. Fallbacks consider Unicode normalization, case, diacritics and the source language's "characters ignored in fuzzy matching" (see [Languages](/cerf/qonlang/en/languages/)). After clicking a word in another language, **Back** returns you to the entry in the original language.

After editing a definition, open the relation graph and close it to return to the same entry and scroll position. Selecting a different entry in the graph takes you to that entry when you return to the list.

The language on an external etymology source identifies the donor. For example, if your language has `en` “ear” and borrows `an` from French `en`, the graph links the borrowing to its French source. It links to a project entry or morpheme when there is a unique match in French. Otherwise it shows an external source node. To disambiguate homographs, select the specific entry in the etymology editor.

- **Pan, pin and zoom**: drag the background to pan; Ctrl/⌘ + wheel zooms around the pointer, and **Fit all nodes** fits the visible network. Click a lexeme to recenter; drag a node to pin it, or Shift-click nodes for a group drag. **Unpin** in the context menu lets one node move again, and **Clear pinned positions** unlocks them together. Other nodes keep adjusting until the layout settles.
- **Multiple expansion levels**: **Graph settings → Expansion depth** chooses how many hops to traverse from the centre; 0 shows only the centre. The context menu can still expand one node’s sources, derived words, cognates and marked relations. Existing nodes are reused; collapsing a branch does not rebuild the others. Morphemes and external sources can expand too. Turn **Show cross-links between nodes** off for the expansion tree, or on for the other relationships among visible nodes. Arrows follow the record’s direction; undirected cognate and synonym relationships use plain lines. Edge labels have their own switch. A display-budget message appears when the network is truncated; reduce depth or expand branches gradually to manage its scope.
- **Relationship types and large graphs**: **Graph settings → Relationship types** enables all types by default. Toggle cognates, synonyms, see-also, compound, derived and project-defined relations separately. Traversal follows enabled relationships only: disabling a bridge also removes paths through it. Each type has its own width, solid/dashed/dotted style and color, independently of node color groups. Defaults are 1,000 nodes and 5,000 links, adjustable up to 5,000 nodes and 20,000 links. Counts report which limit was reached; dense networks can reach the link limit first. The actual reachable network, depth, filters and budgets determine the count. **View graph full screen** uses the whole workspace. Click the same full-screen toggle in the left toolbar again, or press Esc, to return to the embedded view.
- **Appearance and forces**: **Graph settings** offers Dots/Cards, relative node and card sizes, label size and visibility, edge labels and line thickness. Above 400 nodes, zooming out keeps labels for the center, selected and pinned nodes; zoom in to restore all labels, or disable **Simplify large-graph labels when zoomed out** to keep them visible. **Center force** pulls towards the graph centre, **Repulsion** separates nearby nodes and **Link force** restores connected nodes towards the preferred spacing. The three forces are independent; 0 disables that force. **Link length** sets the spring’s preferred spacing. Manually pinned nodes stay in place.
- **Color groups**: match all nodes, a part of speech, tag or language. The first enabled matching group wins, from top to bottom; reorder, disable or delete groups as needed. Lexemes, morphemes and external sources also have default category colors. Groups color nodes; depth and branches still control scope. Settings are saved locally per project without changing project data. **Reset settings** preserves manually pinned positions.
- **Four-level walkthrough**: in the bundled Aelith example, select kaso and change depth from 1 to 4. Follow the existing path `kaso → telikaso ← teli (Aelith lexeme) ← teli (Proto-Aelith morpheme) ← *telie (Pre-Aelith source)`. Enable cross-links and edge labels to inspect each component/source record. **About this example** includes steps for dragging and pinning, force controls and tag color groups.
- **Compare** <a id="compare"></a>: when two or more words come from the same root as the centre word, a **Compare** button with the number of groups appears at the top right of the canvas. Roots are found by following etymologies all the way up (entries, morphemes, and each piece of a custom source split at morpheme boundaries); prefixes, suffixes, infixes, circumfixes, clitics and similar morphemes don't count as roots, and the centre word itself is also the root of the words derived from it. In the compare view:
  - the row at the top lists the root groups (cross-language groups first, then those closer to the centre word and with fewer words), and below it you tick the words to compare, up to 6;
  - the table has one column per word: pronunciation; meaning (pieces of meaning shared by all the words are shaded); origin (each step from the root to the word, with its etymology type); parts (other pieces added along the way — prefixes, suffixes, the other half of a compound — highlighted when only some words have them); sound changes (a sound-change rule set with a stage bound to the source language followed by a stage bound to the word's language is found, the source form is run through it again, and the forms at each stage and the rules applied are listed; a yellow warning appears when the result differs from the lexicon's spelling); part of speech, registers, tags and dialects (differences are marked). Click the word at the top of a column to centre the graph on it;
  - **Sound-change differences**: when several of the words were derived with the same rule set, each rule is listed on its own row with every word's form before and after it; by default only the rules that some but not all of the words went through are shown (tick **Show all** to see everything) — for example, the same root with and without a prefix going through different changes;
  - **Sound correspondences**: when two or more words in different languages come straight from the root (without extra pieces), it lists what each sound of the root became in each word — changed ones only; `∅` means lost.
  - In the example project Aelith, open the relation graph of kaso or teli and click **Compare** to see how they differ from their cognates in the sister language Merun (hasu, tel) in sound changes, correspondences and meaning.

**Tag and part-of-speech colors:** choose a color before adding a tag in the entry’s tag input, or edit/reset the color beside an existing tag. The batch-tag panel offers the same controls. Lexicon tags with the same name share a color throughout the project. A newly created part of speech has a color control in its card, where it can also be edited or reset later. Compound parts of speech have independent colors; their components are unchanged. List and entry-card badges are rounded and automatically choose readable black or white text. Colors are saved in the project; reset returns to the theme default. Renaming tags only on selected entries inherits the old color, while merging into an already colored tag keeps the destination color. Unselected entries retain the old name and color.

## 2. The list {#2-the-list}

When a search returns no entries, or only a few without an exact headword match, use the create button beneath the results to open a new entry for editing. A plain-text query prefills the headword. When searching other fields or using a regular expression, enter the headword yourself.

Press the up or down arrow in the list to select an adjacent entry in the current sort and filter order. Switch between viewing and editing in the selected entry’s inspector.

- Search headwords, definitions, inflected forms and pronunciations; or search a single field: `word=` (headword), `gloss=` (definition), `form=` (inflected form), `stem=` (stem), `ipa=` (pronunciation), `pos=` (part of speech), `tag=` (tag), `register=` (register), `etym=` (etymology), `note=` (notes), `script=` (script), `feature=` (a grammatical dimension value — a dimension's name works as a field too, e.g. `gender=fem`), `dialect=` (dialect), or `/regex/` — see [Common conventions](/cerf/qonlang/en/#common-conventions). Header sorting and funnel filters are also described in [Common conventions](/cerf/qonlang/en/#common-conventions); the filterable columns here are initial letter, part of speech, tags, each dimension and dialects, plus language for **All languages**. To sort by last modification, tick **Updated** under **Columns** first and then click its column name.
- **Columns** chooses which columns are shown: part of speech, each gloss language, tags, etymology, pronunciation, each dimension, dialects (when a language defines dialects), each stem slot, each inflected form, each script, and the update time. The choice is saved in the project settings. If columns from different sources end up with the same name, a notice above the list suggests renaming them at their source.
- Column widths **fill** the table area, so there is no empty space on the right: columns you haven't resized get a default width by kind (definitions wider, part of speech and dimensions narrower); adding a column first shares out the existing columns' widths proportionally, never below a minimum, and only scrolls horizontally when they really don't fit. The right edge of each column can be **dragged to resize** — the neighbouring column on the right gives or takes the difference. Widths are stored in your local preferences, and **Reset column widths** is at the bottom of the column menu.
- For entries with several senses, the definition column shows "1、… 2、…".
- **Letter navigation and filtering**: open the funnel in the Word header. Checkboxes filter letter groups; separate letter buttons jump to the first entry in that group in the current list and close the panel. Jumps preserve search, part-of-speech and other column filters. A group with no visible entries has a disabled jump button but an available checkbox.
- **Sort from the end**: tick this beside Select all / Select none in the same panel. Words are compared from their endings using the current language’s alphabet, and navigation/filtering switches to final-letter groups. Multi-character letters remain whole alphabet units; the words themselves are unchanged. Initial and final modes keep separate checks. In bundled Aelith, kaso and telikaso share the o ending group; untick the option to return to initial-letter navigation.

**Marked words only**: use the button next to Select none in the headword filter to show entries bearing the project’s word mark. It works together with the letter, search and other filters. Click again to turn it off.
- The default order is alphabetical (the current language's custom alphabet, or Unicode order without one); the button at the far left of the header switches to a **custom order**, which is stored in the project.
- Duplicate headwords get the whole row shaded pale yellow with a warning icon. To keep only the icon, turn off **Settings → General settings → Display → Highlight duplicate entries**. The inspector also offers **Merge duplicates**: identical entries in the same language are merged into one, with their senses joined in order. If their parts of speech differ, each sense keeps its original part of speech and the merged entry gets the compound part of speech made of them (such as `n./adj.`). Merging can be undone.
- Check the **etymology paths** before merging. For example, two entries for `bek` may have the histories `bei → bek` and `blek → bek`. Click **Merge duplicates** to compare their intermediate forms. Cancel to keep the entries separate. Confirming the merge keeps both paths and their associated senses. View each path on the entry card and edit it separately in Edit mode.
- Entries **without a definition** are flagged in red: a pale red row and a red circle next to the headword.
- A **status bar** at the bottom right of the list counts entries without a definition (red) and duplicate headwords (yellow); hover a badge to list the entries, and click one to jump to it (search and filters are cleared, the row is scrolled into view and flashes). With nothing to report it says **No issues**.
- **Favourites**: each row has a star at its far left. It stays invisible until you hover the row, and one click marks the entry as a favourite (the star fills in yellow and stays visible). The star button at the top right of the page is **Favourites only** — one click narrows the list to your favourites, another restores it. Favourites are stored in the project, and the same star sits next to **Word** in Edit mode.
- **Marks**: tick **Mark** next to **Word** in Edit mode and the entry gets a symbol in front of it in the list and on its card (`*` by default) — a way to flag a handful of words as important. The symbol is set in [Settings](/cerf/qonlang/en/settings/) → Current project → Basics → **Mark symbol**, and changing it changes every marked word at once.
- `Ctrl`-click (macOS: `⌘`-click) selects entries individually; `Shift`-click selects a range. The multiple-selection bar contains **Tags**, **Batch form rows**, **Delete** and **Clear selection**.
- Right-click an entry for **Delete** in red, or select it and press `Delete`. Right-clicking a member of a multiple selection keeps the whole group selected and deletes that group; right-clicking an entry outside the group selects and deletes only that entry. In a text box, `Delete` still edits text. Restore a deletion with the **Undo** toast or `Ctrl+Z`.
- **Batch tags**: **Tags** opens a small panel. Type a tag in the box at the top and press Enter (or click **Add**) to add it to every selected entry. Below, every tag the selection **already uses** is listed with how many entries carry it (`3/5`), followed by three buttons: add it to the rest, rename it (only on the selected entries), and remove it from them.

- **Batch form rows**: select entries in the current list and choose the button beside Tags. Preset rows are identified by paradigm, variant and slot; custom rows by name. Tick existing rows or enter one new custom name per line. Add never duplicates or overwrites an existing row. Remove deletes selected values and hides preset rows only in these entries, without modifying the language’s paradigm. Add restores a hidden row’s display so it can be filled or derived again. Undo restores removed data and order. Filtering row names clears previous checks; Cancel writes nothing.
- **Double-click** a row to select it and open the inspector directly in Edit mode.

## 3. Entry fields (Edit mode)

<section class="q-stage" id="stage-lexicon-edit" data-stage-title="Edit Mode · Senses, Irregular IPA, Paradigms, Stress & 1.4.0 Entry Audio">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Edit Mode · Senses, Irregular IPA, Paradigms, Stress & 1.4.0 Entry Audio</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="lexicon-edit" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/lexicon-edit.webp" alt="Edit Mode · Senses, Irregular IPA, Paradigms, Stress & 1.4.0 Entry Audio" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>


If the language has multiple orthographies, use the checkboxes in the entry’s pronunciation section to choose which readings appear in display mode. All readings are initially visible. The choice belongs to the entry and preserves the stored IPA. A single orthography is displayed automatically.

Use the × at the top right of a sense card to remove that sense. Use Undo to restore it or select Add sense below the list to continue editing.

Choose Add sense below the last sense to focus the first definition of the new sense. Entries with pitch settings show the marks with the pronunciation and a compact sequence such as HL or LHH. **Phonology → Syllables & prosody → Prosody → Lexicon display style** offers Pitch overbars, Inline contour or Appended IPA tone letters. Overbars place high segments and falls above the actual IPA timing units without changing headwords or pronunciation data. Compare the existing Tsahun entries `wa55` (H) and `kwe51` (HL within one unit); see the [Phonology guide](/cerf/qonlang/en/phonology/) for configuration.

| Field | Description |
|---|---|
| Word | Entered in the primary orthography (formerly called "headword") |
| Part of speech | Chosen from Parts of speech & dimensions |
| Historical stage | Only when the language has [historical stages](/cerf/qonlang/en/languages/#historical-stages): the stage this word belongs to, **(latest stage)** by default. The history row is worked out from it |
| Dimension values | The word's inherent grammatical features (noun class, gender, etc.) |
| Dialects | Dialect labels defined on the Languages page |
| Senses | Any number, each with definitions (only the current interface language by default; to write others, add them under [Settings](/cerf/qonlang/en/settings/) → Current project → Languages & fonts → **Languages to write definitions in**), registers, dialects and examples. A sense can have several registers (press Enter to add); common ones such as everyday / formal / colloquial / literary / religious / divine are offered, or type your own. Next to a sense's number you can pick a part of speech for that sense alone (default: same as the entry; for compound parts of speech, its components are listed first). The punctuation after a sense number can be changed in [Project settings](/cerf/qonlang/en/settings/). |
| Etymology | A chain read as "source > stage… > the word itself"; see below |
| Stems | If the part of speech defines stem slots, one input per slot is listed (the grey placeholder is the slot's description; empty means the headword is used). You can also give a single word custom stems (name → form): after typing the name, Tab jumps straight to the form box, and renaming to an existing name warns about the duplicate and keeps the old name. Paradigm pipelines refer to these stems |
| Morpheme slots | Bind a reusable slot to the specific morpheme used by this entry. Choices come from the entry’s language and can be filtered by type, including roots and clitics. Paradigm steps use the binding; see [Morpheme slots and splitting a headword](#morpheme-slots) |
| Inflected forms | Derived by paradigms or typed by hand; see below |
| Pronunciation | One **Orthography-based IPA** row per orthography (written **Orthography-based IPA (orthography name)** when there are several): derived from the spelling by that orthography's to-IPA rules. Tick **!** to mark it irregular — typed by hand, so re-transcription won't overwrite it |
| Affects stress | Off by default. When ticked, **Pass part of speech** and **Pass special stress** appear: with the part of speech passed, stress-rule entries written `<part of speech>` choose by this word's part of speech; with special stress passed, pick the syllable the stress falls on (Syllable no. / From the end, no. / Unstressed), and rules containing `@` use it (see [stress rules](/cerf/qonlang/en/sound-changes/#stress-rules)). The pronunciation is re-derived right away |
| Script form | One per script; empty means generated from the mapping rules |
| Images | Any number of images with captions. The standard size is set in **Settings → Project settings → Languages & fonts → Entry image size** (default 320×240): images of that size are kept as they are, images with the same aspect ratio are scaled, and anything else opens a crop dialog (drag the selection, zoom with the wheel or slider). PNG / GIF are stored losslessly, JPEG / WebP are re-encoded at high quality in their own format. In View mode the first image appears to the right of the headword and the rest as thumbnails |
| Relations | A kind (synonym / antonym / see also / root / compound / derivation / sound change / borrowing / custom…) + a target word. Synonyms and antonyms appear on both entries. Editing or removing either end updates the other end. Existing one-way synonym and antonym links are completed when opening an older project. Picking an entry as an etymology source adds a relation of the same name automatically. Choosing **Custom** in the kind drop-down opens a box next to it, and what you type counts only **when you press Enter or leave the box** (it no longer disappears after the first letter) |
| Tags, Notes | Tags can be dragged onto another tag to change their order |

**Circumfixes** among morpheme sources are written "first half…second half" (e.g. `e…ce`) in chains, entry cards, the Source column and the relation graph.

**Several spellings in one field**: when a word, a stem or an inflected form is written as several spellings separated by a slash or a comma (`fóros/fauros`), each spelling is indexed on its own — whichever one a corpus sentence or example uses is recognised as this word, and a corpus word written that way (`Degnes/Degnant`) is recognised too.

**Discontinuous words**: a word split into several parts by `…` (or `...`) — `ma…gò` — is one that is written with other words in between in a sentence. The corpus recognises `ma`, a word or two, then `gò` as this entry, giving every part the same entry and the same gloss, and the script line writes each part with only its own half (see [Corpus · Automatic analysis](/cerf/qonlang/en/corpus/#2-automatic-analysis)).

### Entry recordings {#entry-audio}

Choose **Settings → MCP and plugins → Installed plugins → Pronunciation audio** and enable the checkbox in the inspector. This built-in plugin is off by default.

1. In **Lexicon**, select an entry and switch to **Edit**. Under pronunciation, choose **Entry recording → Attach audio**. Select a locally playable MP3, WAV, M4A, OGG, Opus, WebM or FLAC file.
2. Each entry accepts one recording. Play, stop, replace or remove it in the editor. Click the speaker beside the IPA in the list or entry card to play it. If the pronunciation column is hidden, the list shows the speaker next to the headword. An empty speaker prompts you to attach a file.
3. Recordings are embedded in the project and shared with it. Disabling the plugin hides the controls and keeps the recordings. Read-only projects allow playback only.

### Morpheme slots and splitting a headword {#morpheme-slots}

Search a morpheme slot by form, gloss or definition. Use the type filter to narrow the alphabetically ordered results. Etymology and relation fields also search in place, with whole-form matches first. To create a missing record, use the add button below the results. Saving it links it to the field you were editing.

Use × at the top right of a slot card to delete that project-wide slot. The confirmation shows how many entry bindings and paradigm steps use it. The entries and morphemes are kept; choose a replacement slot in affected steps or undo the deletion.

The results and inline creation form float beside the input. Select a result, press Escape or click outside to close the panel. The fields below stay in place.

In Edit mode, choose **Add morpheme slot**, name the slot, then explicitly select a morpheme in this entry’s language. Several entries can share a slot named “Entry prefix” while binding it to different prefixes. One [paradigm](/cerf/qonlang/en/paradigms/#morpheme-slots) can then use each word’s binding. The type filter helps find a morpheme; it does not guess or replace the binding.

To separate an initial or final morpheme from the headword, select that part in the headword box and choose **Split headword** beside the binding, or enter the part explicitly in the split panel, including its separator. Check **Remaining stem** and its name, then choose **Confirm stem** to save it as a named stem. The original headword is unchanged. Replacing a different value under an existing stem name requires confirmation. Keep alternating stems as separate named stems and bind an independent suffix separately, rather than treating the alternation and suffix as one fixed ending.

## 4. Etymology chains

<section class="q-stage" id="stage-lexicon-graph" data-stage-title="Relation Graph · Etymology Tree, Derivatives, Cognates & Compare">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Relation Graph · Etymology Tree, Derivatives, Cognates & Compare</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="lexicon-graph" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/lexicon-graph.webp" alt="Relation Graph · Etymology Tree, Derivatives, Cognates & Compare" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>


Drag a sense or etymology source by its handle to change its position. Compound suggestions compare both headwords and saved inflected forms. Choosing a form retains the source entry and the matching inflection.

Root, prefix and suffix badges in etymology search results no longer split inside a label; a badge moves whole to the next line when space is limited. Long definitions may be abbreviated, with the full tooltip available on hover. Stored definitions and sources are unchanged. Corpus component chips use the same layout. Click a component, or hover for two seconds, to pin it before choosing Fix for that position; see [Corpus hover cards](/cerf/qonlang/en/corpus/).

Click the headword at the top of the inspector to scroll to its exact entry, including when several entries have the same spelling. The current sort and filters compatible with the entry are preserved.

Open the arrow beside **Add entry**, choose **Add compound**, and select two existing entries. To adjust the join, click **Add step**, then choose the operation and edit its settings inside the new row. Add further rows with the button below. The available operations include removing units, inserting sounds, setting the separator and applying a custom tweak to either source. Custom rules use [paradigm tweak syntax](/cerf/qonlang/en/paradigms/#53-tweaks). For example, `ab > ba / _#` on the left source changes `cab` to `cba` before it joins the right source. Check each result in the preview. You can also edit the final spelling. Its etymology keeps links to both sources. You can enter the definition and part of speech now or later. For an existing entry, choose **Compound** as the etymology type to see possible combinations of entries and morphemes in the current language. Select a suggestion or enter sources manually.

Use **Swap the two entries** between the sources to reverse their order and inspect the preview. **Continue compounding** saves the result and makes it the first source in the next round. Select a new second entry to continue.

When creating a compound, you can apply a sound-change rule set to the joined word after adjusting the boundary. Select the rule set and its stages to match across the join. The preview shows the result after the listed steps. The relation graph combines equivalent links from etymology and explicit relations while preserving distinct meanings or directions. In Aelith, the etymology and matching forward derivation relation for `kaso → kasolu` draw one derivation line. The two distinct sources of `telikaso` remain separate.

Etymology is no longer a single "proto-form" box but a chain:

```
[source]  >  [stage A]  >  …  >  the word itself
```

1. First pick the **type**: root, compound, derivation, sound change, borrowing, inherited, unknown, or type your own.
2. The type decides where sources are picked from: a root is looked up among **morphemes** (shown with a leading `*`), a compound takes A + B from the **lexicon**, and a borrowing uses a custom source (language + form + meaning). For **Inherited**, the source picker offers records from the current language’s parent and earlier ancestors. A language with no parent has no eligible source in this picker.
3. To record historical intermediate forms, add **stages** — as many as you like, in chronological order.
4. Picking an entry as a source puts the word into the relation graph automatically; **morphemes** have the same etymology editor, so morphemes and entries form one connected graph.

## 5. Inflected forms and paradigms

When an entry follows its part of speech, all selected default paradigms provide its **slot panels**. Use **Derive from paradigm** or type values by hand. Ordinary per-entry derivation preserves manual overrides; bulk derivation on the Paradigms page explicitly asks whether to keep all, keep extras or replace all previous values.

Cells you edited by hand can be **re-derived** at any time: each of them has a ↺ (**Restore derived value**) next to it — at the top-right corner of the cell in the table and tree views — which derives that one slot from the paradigm again. Next to **Derive from paradigm** there is also **Re-derive all**, which derives every slot again, the hand-edited ones included.

**Assigned paradigms** lists every paradigm and variant used by this entry. Following the part of speech shows all its selected defaults; individual paradigms can also be assigned explicitly. Drag each row’s left handle or use the arrows to change this entry’s display order. Ordering never changes stored slot keys or swaps values between same-name tables. Changing a part of speech, paradigm or variant retains manual data with its actual owner; values outside the current tables remain in **Other forms**. **Reconciliation report** remains available on the Paradigms page.

Use **Add a paradigm** to select another paradigm and variant in a new row; × removes an additional set. Another variant of the same paradigm is allowed. Editing or removing an inherited set makes the entry’s combination explicit; choose the part-of-speech option in the main row to follow defaults again. Same-name slots stay separate by paradigm and variant, regardless of display order.

Every derived cell has a **Create entry** button next to it (**Create a new entry from this form**): a new-entry form opens with this form as the headword and the etymology (derived ← this word, with the paradigm and slot in the note) and relation (derivation → this word) already filled in; part of speech, paradigm, definitions in each gloss language and tags can be filled in there before clicking **Create**, and the form warns if the language already has that headword. **Only form, etymology and relation** creates the entry without anything else — such an entry has no definition, so the lexicon flags it in red. After creating, **Open in lexicon** on the toast jumps to it. Results on the Paradigms page's test bench can be turned into entries the same way.

Inflected forms have three views, chosen at the right of the heading (always visible in Edit mode; in Display mode it appears when you hover over the block — both modes share one choice):

- **List**: one slot per line, the default.
- **Table**: the first dimension supplies rows, the second columns, and later dimensions separate tables. Edit cells directly in Edit mode. Headers and values are centered horizontally and vertically. A left-aligned caption above each table reads **Paradigm · Variant**. Both names use a smaller, bold interface font. A paradigm with only one set of forms omits the variant name; one with several sets names the selected variant. View mode, Edit mode and hover cards share this layout. Long variant names are ellipsized within the width already required by the cells below, without widening the table; hover for the full stored name.
- **Tree**: branching dimension by dimension, with the forms as leaves; branches can be collapsed.

For a script with specific spellings, enter or clear a full-form or word-initial spelling in the list, table, tree or custom slots. You can also let one entry retain a fixed spelling across its inflections for a particular script. An explicit spelling on an individual slot takes precedence and stays with that slot when its form is re-derived. For spellings tied to a form or sense, a homograph in corpus text must have a unique match or a confirmed analysis.

The view you pick is also used by **hover cards and the entry cards in the start-page gallery** (they only show it, they don't offer the switch).

Where a dimension value has a **gloss abbreviation** (set under Parts of speech & dimensions), the slot names, row and column headers and branch points in all three views use it (`SG.NOM`, `PL.ACC`); hover one to see the full name. The inflected-form list in Edit mode does the same. Values without an abbreviation keep their names.

Slots whose generator is **Pipeline + affects pronunciation** in the paradigm (see [Paradigms · Affects pronunciation](/cerf/qonlang/en/paradigms/#slot-pron)) store a pronunciation on the form when derived, and the entry card shows it in smaller type after the form in all three views (list, table, tree).

The triangle next to the heading **collapses the whole block** (Display and Edit mode remember it separately); collapsed, it says how many slots there are and how many are filled, and clicking again expands it.

Slot labels are the value names joined with `.` (such as `plural.accusative`); in a CSV import, columns with the same name go straight into inflected forms (showing abbreviations on screen does not change this).

## 6. Example sentences

Use the [fieldwork reference sheet](/cerf/qonlang/en/settings/#field-sheet) to choose one corpus sentence per entry and export to Excel. When embedding project content in [Docs](/cerf/qonlang/en/docs/), you can create and embed a missing entry directly from the search results.

Below an entry, the **example sentences that use the word** are listed — from the corpus, the phrasebook and docs. Corpus sentences count by the entry recorded in their analysis, and words that aren't analysed are compared by headword and inflected forms as whole words; stems are not used for matching (a stem slot often holds only a root or a stem vowel that never stands alone), headwords written with a hyphen (`al-`) only match through their inflected forms, and a word already confirmed as another entry doesn't count even if it is spelled the same. 3 are shown by default (change it in **Settings → General settings → Display → Examples shown under an entry**). **See all examples** opens a page with every occurrence, loading more as you scroll, so it stays fast even for common words.

**The word is highlighted where it occurs**: a whole-word match highlights the whole word; when the match is an inflected form, or only one piece of a compound or affixed word, just that piece is highlighted. When the position can't be pinned down (the text was edited by hand, the analysis is out of date), the sentence still counts as an example, it just isn't highlighted.

With **Examples under an entry also show the script line and where they come from** ticked in [Settings](/cerf/qonlang/en/settings/) → Application → Display, each example gains a line above it with the language's scripts (written as on the Corpus page) and its **source** after it; it is off by default.

When an entry has **several senses** and a corpus word matches it as a whole, the candidate list offers one candidate per sense (each with that sense's gloss), so you can pick which sense it is.

## 7. Importing

<section class="q-stage" id="stage-lexicon-import" data-stage-title="CSV Import Wizard · Mapping, Markers & Real-Time Import Preview">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> CSV Import Wizard · Mapping, Markers & Real-Time Import Preview</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="lexicon-import" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/lexicon-import.webp" alt="CSV Import Wizard · Mapping, Markers & Real-Time Import Preview" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>


- **Import preview**: while importing, the inspector shows an **import preview** — what the first few entries will look like with the current settings (word, part of speech, sense parts of speech and registers, tags, pronunciation, etymology and so on). Change the column mapping, options or marker handling and the preview updates immediately, with changed parts highlighted and fading. Words that already exist in the project are marked as such.
- **CSV**: in the wizard, choose a file or paste a table (TSV) directly, then assign a meaning to each column. The drop-down only lists fields that can be filled for the chosen **Import as**: for entries — word, language, part of speech, definition (per language), register, sense tag, tags, dialect, grammatical feature, pronunciation (per orthography), script form (per script), etymology type, etymology source (source language), etymology stage (with a description), etymology notes, relation (kind), stem, inflected form, paradigm, paradigm variant, notes (with a prefix), inspector module (title) and affects stress; for morphemes — form, language, type, second form, gloss, meaning, allomorphs, grammatical feature, tags, the etymology fields, notes and affects stress. Column mappings can be saved as presets. The target can be entries or morphemes. **Format help** at the top right of the wizard opens the [CSV format](#csv-format) section below.
  - With **Split definitions into senses on semicolons** ticked (the default), `A；B；C` becomes three senses, shown in the list as "1、A 2、B 3、C"; existing `1、` numbering in the source is removed.
  - **Codes at the start of definitions** (when importing entries): this table only appears when digits written right before the text of a definition are detected ("1leave；2go to" — numbering like "1、" and long numbers like "2020" don't count). Choose for each: **Set as sense tag** (type the tag on the right, e.g. `1` → monovalent; typing one sets it as a tag automatically), **Only remove the code**, or **Keep as is** (default). Codes can be written together (`01` = `0` + `1`). The choices are saved with the column-mapping preset, and older presets written as "code=tag" are converted automatically.
  - **Bracket markers** (when importing entries): when markers such as `【专】`, `【神】`, `〔古〕` or `[arch.]` appear in words, definitions or notes, the options list each kind of marker with its count, the columns it appears in and an example, and you choose how to handle each: **Set as register** (the default; type the register name on the right, e.g. "古" → "archaic", or pick a common register), **Set as sense tag**, **Only remove the marker**, or **Keep as is**.
    - The first bracket right after a sense number (`1、`, `2.`, `3)`) counts as a marker too, parentheses included: "1、（古）宅第；2、（方）玉米" is treated like "【古】宅第；【方】玉米", and the numbering is removed as usual.
    - Whether parentheses count as markers is controlled by the option **Parentheses can be register markers too** (ticked by default): unticked, parentheses in this rule and the next always stay in the definition as written and don't go into the marker table; only brackets like `【】`, `〔〕` and `[]` count. The option is saved with the column-mapping preset.
    - The first parenthesis right after a part-of-speech abbreviation (`n.`, `adj.`) counts too, and it can contain several words: `n. (archaic) she-cat`, `adj. (slang, vulgar) …`; set as a register, comma-separated items become several registers. Parentheses that read like a phrase (`(placed before the noun)`, `(+ abs.)`) are kept as text by default — change them in the table if you want a register or tag. Parentheses at the start of the following senses governed by the same abbreviation (`n. (a) …; (b) …`) count too.
    - A marker in a definition covers the text up to the next marker or semicolon, and the parts before and after become separate senses: "房屋；【古】宅第" is two senses, the second with the register "archaic"; "经常的【引】流动的" is also split into two.
    - A passage in the notes that starts with a marker (`【人】某某`) becomes a new sense, and the rest stays as notes; a marker before the word applies to every sense of the entry.
    - Brackets touching letters (`colo[u]r`), brackets not followed by text (a phonetic transcription at the end of a line), purely numeric footnotes, and parentheses with neither a sense number nor a part-of-speech abbreviation in front don't count as markers. The choices are saved with the column-mapping preset.
  - **Part-of-speech labels** (when importing entries): forms like `n.`, `v.`, `adj.` or `v因.` at the start of a definition — "Latin letters + a few characters + a dot" (also after numbering or bracket markers; `n./v.` counts as two) — are listed in a **Part-of-speech labels** table, and again you choose for each: **Set as part of speech** (type the name on the right; common abbreviations are pre-matched, such as `n.` noun, `v.` verb, `adj.` adjective), **Set as sense tag**, **Only remove the label**, or **Keep as is**. Typing the name or abbreviation of an existing part of speech uses it (marked "existing"); a slash-joined name like `noun/verb` is a compound part of speech; names not in the project are marked "new" and created on import. Unrecognised long strings (`house.`, `e.g.`) are kept as text by default.
    - A part-of-speech label covers the senses up to the next label in the same cell: in "n.石头；卵石；v.跑", the first two senses are nouns and the third is a verb.
    - A label may be followed directly by bracket markers (`n.[中古][文学]金石`) without producing a sense that contains only `n.`.
    - If all senses of an entry have the same part of speech, that becomes the entry's part of speech; if they belong to several, the entry gets the compound part of speech made of them and each sense keeps its own. When the table has a part-of-speech column, the entry's part of speech comes from that column, and `n.` or `n./v.` written there are also recognised through this table. The choices are saved with the column-mapping preset.
  - **Links to existing things in the project**: when an etymology source has a source language that exists in the project, headwords or morphemes of the same form are linked directly (`kal ‘stone’ + ri` becomes two sources; the quoted text is the meaning), and anything not found is recorded as an external source. Relations find their targets by headword (the same language first; other rows of the same import count too), and targets not found are listed in the report. Dialects are matched by name or abbreviation and created if missing; paradigms and paradigm variants are matched by name (the base variant's name is recognised too).
  - **Inspector modules**: a column whose name matches an inspector module's title or one of its "column names also recognised on import" is matched automatically; you can also pick **Inspector module** manually and type a title, and a module that doesn't exist yet is created on import (and listed in the report). The **?** next to the **Column mapping** title explains this.
- **Lexicanter**: after choosing a `.lexc` file, the main area first lists how many languages, entries, phrases, rule sets and docs will be created, and lets you choose which gloss language the sense text goes into; the inspector shows the import preview. Nothing is merged into the project until you click **Import**. The lexicon, senses, dialects, pronunciation rules, alphabet, etymologies, phrasebook and docs all come in at once.

### Updating a word list and automatic IPA

CSV, TSV, TXT and pasted tables share these entry options, both off by default. **New project → CSV** opens the same wizard. Morpheme imports do not use these options.

- **Enable automatic IPA for this import** clears **Irregular** for the affected pronunciations and derives them with existing orthography rules. Pronunciation columns select their orthographies; without one, only the primary orthography is affected. Other stored readings remain unchanged. Without a usable rule, the imported value is retained in automatic mode. Original manual IPA has no separate backup and can be replaced by the rule result; leave this off to retain manual readings. The preview shows the resulting IPA and automatic/manual state.
- **Update uniquely matched existing entries** keeps append as the default. Updating requires the same language and exact headword, plus the same part of speech when supplied. Ambiguous homographs or languages are appended and reported. Entry and sense IDs, existing links and unmapped fields remain intact. Only nonempty mapped content is applied; empty cells do not erase values. Senses update by position, preserving other definition languages and additional old senses; etymology sources merge by reference or language/form identity, and stages update by import column or a unique description. Repeating the import does not duplicate them; unmapped sources, stages and existing relations remain intact. The preview marks **Update existing entry**, and the report separates created, updated and ambiguous appended rows. Both options can be saved with column-mapping presets.

**Lexicanter project (new languages)** imports a complete project with its main and related languages, lexicons, orthographies, etymologies and documents. It does not overwrite existing languages by name. To update an existing word list, use CSV/table data and the options above. Plugin importers follow their own rules; opening a complete project file or folder does not use these word-list settings.

## 8. Exporting

The export menu:

- **Entries CSV / Morphemes CSV**: tables with every field.
- **Export dictionary / template…** opens a panel:
  - **HTML**: a two-column print layout grouped by initial letter, with headword, script, pronunciation, part of speech, senses, stems and inflected forms, etymology and notes (each optional; the sense languages are selectable). When a sense's part of speech differs from the entry's, it is written before the definition.
  - **Markdown**: suitable for a wiki.
  - **PDF**: the desktop app writes the file directly; the web version goes through the print dialog.
  - **Per-entry template**: `&#123;&#123;lemma&#125;&#125; &#123;&#123;ipa&#125;&#125; &#123;&#123;pos&#125;&#125; &#123;&#123;script&#125;&#125; &#123;&#123;definition&#125;&#125; &#123;&#123;etymology&#125;&#125; &#123;&#123;notes&#125;&#125; &#123;&#123;tags&#125;&#125; &#123;&#123;language&#125;&#125;`, with blocks `&#123;&#123;#senses&#125;&#125;&#123;&#123;n&#125;&#125; &#123;&#123;pos&#125;&#125; &#123;&#123;text&#125;&#125; &#123;&#123;lang&#125;&#125;&#123;&#123;/senses&#125;&#125;` (`&#123;&#123;pos&#125;&#125;` is the sense's own part of speech, empty when it equals the entry's) and `&#123;&#123;#forms&#125;&#125;&#123;&#123;label&#125;&#125; &#123;&#123;text&#125;&#125;&#123;&#123;/forms&#125;&#125;`. A live preview of the first few entries appears on the right; templates can be saved in the project, exported as text or copied.

### CSV format {#csv-format}

Column names on import aren't fixed — you assign each column in the wizard — but headers with the names below are recognised automatically. Exported CSV files use exactly these names, so they can be edited and imported back. Files are UTF-8 (exports include a BOM so Excel shows them correctly); comma, semicolon, tab and pipe separators are detected automatically, and cells containing commas or line breaks are wrapped in double quotes.

**Entries**

| Header (any of these) | Field | Notes |
|---|---|---|
| `lemma`, `word`, `词头`, `单词`, `字典形` | Word | Required; rows with an empty word are skipped by default |
| `pos`, `词类`, `词性` | Part of speech | Name or abbreviation; abbreviations like `n.` or `n./v.` are recognised through the wizard's **Part-of-speech labels** table, and slash-joined names like `noun/verb` are compound parts of speech; parts of speech not in the project are created |
| `definition_zh`, `释义`, `中文`; `definition_en`, `english` | Definition (in that language) | For other languages write a language code such as `definition_ja`. Semicolons (`;` `；`) separate senses; markers such as `【古语】` before a sense can be set as registers, and abbreviations like `n.` give that sense's part of speech |
| `tags`, `标签` | Tags | Separated by commas or 、 |
| `proto`, `原始形`, `source` | Etymology source | The original form |
| `notes`, `备注` | Notes | |
| `ipa`, `发音` | Pronunciation | Written to the primary orthography and marked as hand-entered |
| `stress`, `对重音影响`, `重音` | Affects stress | `pos` passes the part of speech; `special:-2` (or just a number; `倒数第2` and `第1` work too) passes special stress, with `0` or `unstressed` meaning unstressed; separate items with commas, e.g. `pos, special:-1`. The column is exported only when some entry has it ticked |
| `语言`, `方言`, `词源类别`, `中间态`, `同义词`, `反义词`, `关系`, `构形`, `文字` (in English: `language`, `dialects`, `etymology type`, `stages`, `synonyms`, `antonyms`, `relations`, `paradigm`, `script`) | The corresponding field | Several dialects or relation targets are separated by commas or 、; relations are matched by headword; the etymology type recognises `inherited`, `borrowing` and abbreviations like `bor.` and `inh.`, and unrecognised values are kept as custom types |
| An inspector module's title or one of its "column names also recognised on import" | Inspector module | For list modules, separate items with 、; if the module doesn't exist yet, pick **Inspector module** manually and type the title — it is created on import |
| Other columns | Stems, inflected forms, grammatical features, registers, sense tags, paradigm variants… | Choose the field in the wizard and fill in the stem name, slot name or dimension name; separate several registers in a register column with commas or 、 |

```csv
lemma,pos,definition_zh,tags,proto,notes
kala,名词,【古语】宅第；房屋,基础,*kal-a,
tavi,动词,看见,,,
seru,名词/动词,n. 光；v. 照亮,,,
```

On export, each sense's registers are written before the sense as `【register】`, one after another for several (`【古语】【文学】宅第`; avoid spaces in register names); when importing again, choose **Set as register** under **Markers in words, definitions and notes** to bring them back. When a sense's part of speech differs from the entry's, it is written first as `n. ` (`n. 【古语】宅第`), and the entry's part-of-speech column is written as a compound such as `noun/verb`; set them as parts of speech in the **Part-of-speech labels** table when importing again and everything comes back. Each inspector module gets its own column named after its title and is matched automatically on re-import. Sense tags, stems, inflected forms, images and relations between words are not in this CSV; to move everything, use the project file or **Export as folder**.

**Morphemes**

| Header (any of these) | Field | Notes |
|---|---|---|
| `form`, `词根`, `lemma` | Form | Required; prefixes and suffixes carry hyphens (`sa-`, `-lar`) |
| `type`, `类型` | Type | `root` `prefix` `suffix` `infix` `circumfix` `clitic` `pattern` `particle`; the Chinese names 词根, 前缀, 后缀 and so on are recognised too; unrecognised values become tags |
| `gloss`, `缩写` | Gloss | |
| `meaning_zh`, `释义` | Meaning (in that language) | Other languages likewise use a language code |
| `allomorphs`, `异体形` | Allomorphs | Separate several with semicolons, and form from environment with a slash: `lar / _V；ler / Front_` |
| `form2`, `第二形式` | Second form | The second half of a circumfix, an infix's position, etc. |
| `tags`, `标签` | Tags | |
| `notes`, `备注` | Notes | |
| `stress`, `对重音影响` | Affects stress | As for entries, plus `as:noun` (`算作:名词`) for the part of speech it counts as |

When importing, switch **Import as** to **Morphemes** in the wizard. Allomorphs are not in the exported CSV; add them afterwards in the Morphemes page's inspector. For the corpus and phrasebook table formats, see [Corpus](/cerf/qonlang/en/corpus/#table-format) and [Phrasebook](/cerf/qonlang/en/phrasebook/#table-format).

## 9. Connections

<section class="q-stage" id="stage-lexicon-taxonomy" data-stage-title="Sub-Page · Parts of Speech, Grammatical Dimensions & Custom Modules">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Sub-Page · Parts of Speech, Grammatical Dimensions & Custom Modules</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="lexicon-taxonomy" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/lexicon-taxonomy.webp" alt="Sub-Page · Parts of Speech, Grammatical Dimensions & Custom Modules" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>


| Source | Effect |
|---|---|
| Phonology → orthography rules | **Pronunciation** is generated automatically |
| Script → mapping rules | The Script column and the script line on entry cards |
| Paradigms | Slot panel, inflected forms, the inflection table on entry cards |
| Morphemes | Etymology sources |
| Corpus | Hovering a word in a sentence shows this page's entry card; clicking jumps back here, and the list scrolls to the word and highlights it briefly |
| Docs | `[[headword]]` links jump here |
| Command palette | `Ctrl+K` finds a headword or definition directly |

## 10. Tips

- Deleting an entry can be undone; relations and etymologies that referred to it show `?` instead of raising errors.
- To review proto-language and daughter-language correspondences in bulk in a multi-language project, use **All languages** and tick **Etymology** under **Columns**.
- To put the lexicon on your own website, prefer the per-entry template — the output format is entirely up to you.

</div>
