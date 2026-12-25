---
layout: qonlang-guide
permalink: /cerf/qonlang/en/corpus/index.html
title: Qonlang · Corpus
description: The Corpus page in Qonlang — entering example sentences, automatic gloss analysis, the interlinear editor, confirmation and preferred analyses, hover cards, four export formats and custom templates, statistics and the abbreviation list.
lang: en
section: corpus
slug: corpus
---

<div class="q-mod-head">
  <div class="q-mod-top">
    <h1 class="q-mod-title">Corpus <span class="q-badge">Nav #8</span></h1>
    <div class="q-seg">
      <button type="button" class="active" data-stage-jump="stage-corpus-list">Sentences &amp; Folders</button>
      <button type="button" data-stage-jump="stage-corpus-editor">Interlinear Editor</button>
      <button type="button" data-stage-jump="stage-corpus-workbench">Workbench &amp; Deck</button>
    </div>
    <div class="q-mod-actions">
      <button type="button" class="q-btn q-sm" data-hotspot="cp-tabs">Stats / Abbr / Dedup</button>
      <button type="button" class="q-btn q-primary q-sm" data-hotspot="cp-dir">1.4.0 Batch ZIP Export</button>
    </div>
  </div>
  <div class="q-mod-hint"><strong>Smart Interlinear Suite:</strong> Auto-glossing, affix stripping, hover reassignment, reverse Translation Workbench + Attachment Deck, and 1.4.0 multi-select batch ZIP export!</div>
</div>

<section class="q-stage" id="stage-corpus-list" data-stage-title="View 1 · Sentence Cards (Script + Gloss + Hover) & Shared Folder Inspector">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> View 1 · Sentence Cards (Script + Gloss + Hover) & Shared Folder Inspector</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="corpus-list" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/corpus-list.webp" alt="View 1 · Sentence Cards (Script + Gloss + Hover) & Shared Folder Inspector" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>

<div class="q-doc-body" markdown="1">

# Corpus

The Corpus page collects example sentences and produces an **interlinear gloss** for every word automatically. It has three sub-pages: **Sentences**, **Statistics** and **Abbreviations**.

### Project-wide folders {#shared-folders}

**Project-wide folders**: Corpus, Phrasebook and Docs now share one nested folder tree. Creating, renaming or moving a folder on one page updates the same directory on the other two. Existing corpus and document folders retain their contents and hierarchy; unassigned records appear in `Default`. Conflicting legacy folder names receive a number rather than being merged. Moving a record does not change its language.

In Corpus, Phrasebook or Docs, click **Root directory** in the path to browse folders in the right inspector. The small triangle immediately to its left opens or closes the entire sidebar. The sidebar starts closed. Select a folder to see its contents. Open a sentence, phrase or document to go to its page. Switch between **Icons** and **Details**, then go to **Settings → General settings → Folder view** and choose **Visible details** to select tags, creation date, file size and type in the inspector. Size estimates the UTF-8 record data, excluding separate attachments and disk allocation. Older records without a creation date show “—”.

**Drag to open.** In **Corpus**, drag a single sentence from the folder view in the right inspector to the main area on its left. Release when **Drop to open** appears. This works with the sidebar closed and preserves the record’s folder and order. Drop on a folder in the tree to move the record instead. Dragging several selected records still moves them together.

The four filter buttons beside **Icons** and **Details** show **All**, **Corpus**, **Phrasebook** or **Docs**. The default is **All**. Folder counts and sizes in this view follow the filter. All folders remain available, including empty ones.

Select a sentence to switch between **Sentence** and **Folders** in the inspector. Browsing and filtering folders keeps the central list, search, selection and scroll position intact. Choose **Open this folder’s sentences** to list the sentences stored directly in that folder.

**Root directory** and `Default` are distinct. The root view lists `Default` alongside top-level folders; open `Default` to see unassigned records. `Default` is not the parent of other top-level folders. Folder counts include sentences, phrases and documents in that folder and every descendant; the root count covers the whole project. Tree arrows expand or collapse a branch without changing its count. Breadcrumbs start at Root directory and let you return through the hierarchy.

`Default` cannot contain folders. Create, move or paste folders in Root directory, or drag them onto its root icon. Records can still be dropped into `Default`. Pasting records without folders at the root opens `Default` to show where they landed.

**Select several items in the inspector.** Click checkboxes, Ctrl-click (⌘-click on macOS) to toggle individual items, or Shift-click to select a range. Drag from empty space with the left mouse button to draw a selection rectangle. Drag toward an edge to scroll. Ctrl/⌘+A selects all items at this level under the current filter, including those below the viewport. Esc clears the selection. The built-in `Default` folder cannot be selected.

Right-click the selection or use the toolbar above it to copy, cut, paste, move, export or delete. You can select folders, sentences, phrases and documents together. Moving or deleting a batch can be undone in one step. Deleting a folder moves unselected contents up one level. Only records you explicitly select are deleted.

Folder exports include the full subtree regardless of the current filter. For a mixed selection, choose **All selected content** for a JSON snapshot or **Separate files** for a directory with an `index.json` listing. Sentences and phrases use CSV and JSON. Each document has an HTML snapshot. Markdown and LaTeX pages also include their `.md` or `.tex` source. Alternatively, choose [Examples only](/cerf/qonlang/en/corpus/#batch-examples).

Copy, cut and paste follow the focused area. Record clipboard operations stay within the open project session. To paste after reopening a project or restarting the app, copy the items again. Text selection and editing work as usual. Read-only projects cannot change records.

### Corpus folders {#folders}

The first visit to **Sentences** opens `Default` directly. Older unassigned sentences remain there, and existing single-level folders stay at the root. Click **Root directory** in the path to browse folders, enter subfolders by clicking them, and return using the breadcrumb or **Parent folder**. **Open this folder’s sentences** shows only its direct sentences. Right-click the current background to create a subfolder or import; a folder’s menu also offers rename, move, import, export and delete. `Default` is reserved and cannot be renamed or deleted.

Deleting a folder keeps every sentence: its direct sentences and child folders move to the parent, while deeper subtrees remain intact. Conflicting promoted folder names receive a number such as `Child (2)`; IDs, text and analyses are not merged. Undo restores the former parent, names and assignments while preserving later manual changes.

Drop a folder at another folder’s center to move inside it, or at the left edge of a sibling to reorder; items snap to grid slots on release. **Move folder** also offers a destination chooser that excludes the source and all its descendants. A folder cannot move into its own subtree. Move sentences using **Move to folder** or drag selected cards onto the directory targets shown during the drag; a selected batch moves together. Invalid, cross-project or cross-language drops leave assignments unchanged. Links from documents, lexical examples or the start page open the sentence’s actual nested path.

In project settings, choose one or two translation languages for corpus cards, or show them all. For example, select Chinese and English to read both lines on bilingual cards. The inspector still lets you edit other translations.

Close the analysis panel using × to keep the current sentence selected. Click the sentence again to reopen it. With several sentences selected, [export them as a batch](/cerf/qonlang/en/corpus/#batch-examples), confirm their existing analyses or copy, cut, paste and delete records.

## 1. Sentence cards {#1-sentence-cards}

When the source uses another orthography, select it between the source and translation fields. In the public Aelith example `ilen ve dovar goelde`, select the scholarly transcription. The analyzer applies its spelling-to-IPA rules and then the primary IPA-to-spelling rules to look up the final word as `gölde`. The card and exported source keep the original text. Languages with one orthography use it automatically. Additional spellings previously entered on a sentence are retained when you save an older project.

The gallery centers the complete sentence with faded previews of adjacent cards. Use the left and right arrows to browse the text, translation and available source information. Masonry arranges cards of different heights in columns. Click a card in any of the three views to select it. In list and masonry views, hover over the card or move keyboard focus to its controls to reveal **Edit**. In the gallery, **Edit** stays in the lower-right corner. On touch screens the button is also available without hovering. Choose it to open the interlinear editor. In the list and masonry views, use the lower-right triangle to expand or collapse a long card.

The list shows one card per sentence: the script line (if a script is defined; when the script transcribes from an inspector module, it is written word by word from the lexicon — see [Script](/cerf/qonlang/en/script/)), the original text (shown as written, punctuation and spaces included; each word can be hovered / clicked), the gloss line (shown once everything is confirmed), translations, source and tags, and a badge counting confirmed words. Press a card and drag it onto another to move it there. Select a card to edit its text, translations, source orthography, source, tags, extra lines and notes in the inspector. Extra lines can have any label and are included in exports. The inspector also contains the export controls.

In **Script form** in the inspector, letter spacing, kerning and marks are displayed within the field. Long runs wrap or scroll within it, and vertical scripts keep their writing direction. Click the rendered text to edit its characters. Clear a manual entry to restore automatic transcription.

**Range selection and batch deletion**: click a card, then `Shift`-click another to select a continuous range in the current list. `Ctrl` (`⌘` on macOS) adds or removes individual cards; `Ctrl/⌘ + Shift` adds a range. Selection is scoped to the current folder and search results. Changing the filter clears the old range rather than including hidden sentences. Delete using the selection toolbar, the context menu or `Delete`; one Undo restores the original IDs and order. Internal links retain the same literal references as single deletion and resolve again when sentences are restored. Read-only projects cannot delete sentences.

**Scripts shown for each sentence:** when two or more scripts apply to the current folder, use the checkbox next to each name in the inspector’s script forms to choose which lines to display for that sentence. If only one script applies, it is shown directly without checkboxes, while previous choices are retained. Set folder scope in [the script’s basic properties](/cerf/qonlang/en/script/#1-creating-a-script-and-its-basic-properties). Hiding affects display and interlinear exports; manual forms remain editable in the inspector and confirmed analyses are preserved.

In [Theme → Fonts](/cerf/qonlang/en/skin/#4-font-slots), **Corpus text size** scales sentence text from 50% to 200%. Custom scripts, original text, interlinear glosses and translations scale together, including example sentences under lexicon entries. For the weight of the original text, use **Bold corpus source text**. This setting also covers surface words in the interlinear editor and the original line of lexicon examples. Translations and glosses keep their own weight. These preferences are saved with the theme on this computer.

**Spaces in constructed scripts**: under **Settings → Project settings → Word splitting & gloss**, disable **Keep spaces in constructed-script output** to display the script line continuously. The same project switch is available in **Script → Preview**. It affects only the generated script output; original spelling, headwords, segmentation and analyses remain unchanged, and line breaks are kept. This also removes gaps between words in vertical scripts. Enable it again to restore spaces.

**Find mentioning documents**: select a sentence to see **Documents mentioning this sentence** in the inspector, with each document's title, language and matching method. Click one to return to [Docs](/cerf/qonlang/en/docs/#links) and locate the mention in Preview. This also works from the translation workbench; **Back** resumes its draft. Prefer explicit `[[sentence:original text]]` links. Identical sentences are resolved in the document's language, with ambiguous matches left unresolved. Plain text is marked **Complete sentence** for a full independent paragraph, paired quotation marks or an HTML `<q>` containing the exact long original (at least eight characters with word spacing, final sentence punctuation or at least eight Han characters). `We use “ilenler kasoda jatdu.” here` therefore works without a separate paragraph. Short words, code, HTML attributes and similar substrings are excluded.

**Find duplicates**: the button next to the title finds sentences in the current language with identical or similar (≥80%) text. Pairs that differ only in their source are merged straight away, with the source written as "A & B"; similar but not identical pairs (or pairs with conflicting translations) are listed in a dialog where you tick the ones to merge. A merge keeps the upper sentence's text and analyses and fills in missing translations, tags and extra lines.

### Translation workbench {#workbench}

<section class="q-stage" id="stage-corpus-workbench" data-stage-title="View 3 · Translation Workbench & Attachment Deck">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> View 3 · Translation Workbench & Attachment Deck</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="corpus-workbench" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/corpus-workbench.webp" alt="View 3 · Translation Workbench & Attachment Deck" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>


When you know what a sentence should mean but not yet how to write it, build it backwards from the translation:

1. Add a sentence (or select one) and click **Workbench** next to the translation in the inspector; the main area becomes the workbench.
2. Write the translation in the middle (it goes into the field for the current interface language). The app looks up words you may need — it matches entry definitions and morpheme meanings, by substring for scripts written without spaces such as Chinese and by word for alphabetic ones; a word that other sentences and phrases already use for the same meaning is preferred — and floats them below as bubbles. Parts of the translation that match nothing in the lexicon or the morpheme table are listed under the translation box (**No word found for:**), one button each: click one to go to the lexicon and create an entry with that part already filled in as its definition; when you are done, click **Back** to return to the workbench with everything you built still there (switching back from another module works too). Some meanings come from a paradigm instead (a locative case for “in”, say); then no new entry is needed.
3. Drag the words you want into the row above, or click one to add it at the end; **Add all in order** adds one candidate per match in translation order. Drag within the row to reorder; each word shows its gloss underneath. For a word that isn't in the lexicon, type it into **Not in the lexicon? Type it** and press Enter (if it is exactly a headword or a stored inflected form, it is linked to that entry; if not, you can pick which part of speech it counts as in the attachment deck and it inflects with that paradigm). A morpheme bubble (a prefix, suffix and so on) dropped onto a word attaches to that word.
4. Click a word in the row to open the **attachment deck** below it, where you pick its form and add tense, aspect, voice, mood and the like (see below).
5. When you open an existing example, choose **Update corpus entry** to save the composed text, the current translation and your analyses to that sentence. Its other translations, source, tags and notes stay with it. Choose **Add to corpus** to create a separate entry, or to fill the new blank example you started from. **Cancel** returns to the list.

**Match a frame and the word inside it.** A lexeme or morpheme glossed `在…中` can match the two ends of the translation 在光中. A separate entry glossed 光 is still suggested for the middle. Use `...`, `…` or `……` for a nonempty gap. Individual suggestions for 在 and 中 are hidden when they occur only as part of the matched frame. A frame cannot span a comma or a sentence boundary.

**Approximate gloss suggestions** follow exact results and carry a label: **Normalized match**, **Gloss contains fragment** or **Similar spelling**. Hover to compare the original translation fragment with the stored gloss. For example, `ligth` can suggest an entry glossed `light`, and 闪烁 can suggest 闪烁发光. Unicode width or accent differences can produce normalized suggestions. Spelling similarity permits one insertion, deletion, substitution or adjacent transposition in longer words; short words, single common Han characters and slotted frames are not broadly guessed. Suggestions can be wrong and do not establish synonymy. Click or drag one to confirm it manually. **Add all in order** skips approximate results; selecting one does not collect other alternatives, and unmatched-translation hints remain. Search and display are bounded, so split long translations when needed.

Choosing a candidate sends the other alternatives for that occurrence in the translation into the bin at the upper right of the candidate area. Open the bin and drag a word back into the candidate area to use it again. For example, if three entries translate “cloud”, choosing one sets the other two aside. Their lexicon and morpheme records are kept.

**Check the finished text.** For new corpus sentences the workbench capitalizes the first letter of a sentence in scripts that have case and carries over punctuation from the translation. With the translation 在光中，星星闪耀！ and the words `amid`, `light`, `stars`, `shine`, the default result is `Amid light, stars shine!`. If you reorder the words, check or edit punctuation in the final text before adding it. The headwords in the lexicon keep their original spelling. **Formatting settings** starts collapsed and controls capitalization, punctuation source, style and a default period. Existing text loads its words, punctuation and confirmed analyses. Edit punctuation, spacing and case in the final box; change words or order with the blocks. If translation marks still have no position, saving asks explicitly whether to omit them and save the displayed text, or cancel to adjust it. The text shown in the final box is exactly what is written.

#### The attachment deck {#bench-attach}

The top shows the part of speech of the word you clicked (for a typed word you pick it there); below it, everything that can go with the word is listed by kind. Each kind has its own colour, and the matching piece in the word block above has the same colour:

- **Paradigm**: the word's own paradigm, one row per dimension (number, case, focus…), each value showing the form you would get; **Use the base form** goes back to the headword.
- **Via "some part of speech"**: some dimensions are marked as usable for this part of speech (**For parts of speech** on a dimension under Parts of speech & dimensions) yet live not in the word's own paradigm but in another part of speech's paradigm — say, a verb's mood, aspect and tense carried by a "verb head". That paradigm is shown too, and the piece you pick is attached to the word (forms ending in a joiner such as "·" go in front).
- **Pieces that can attach**: prefixes, suffixes, infixes, circumfixes, clitics, particles, and function words from the lexicon — every word of a part of speech named particle, preposition, classifier, marker and the like, and from other parts of speech only words whose definition names a grammatical marker ("perfective marker", "instrumental suffix"). Groups follow the project's own dimensions first — a morpheme's grammatical features, a tag named after a dimension, a gloss matching a dimension value — then Leipzig abbreviations (and the names in the project's abbreviation table) sort the rest into tense, aspect, mood, voice, negation, number, case…, and after that tags and morpheme types. Click to add, click again to remove; for separate words (dashed boxes), whether they go before or after the word also follows the corpus; a word written in two parts (`ne…pas`) puts the first part before the word and the second after it.

  Order: pieces used with this kind of word in the corpus and phrasebook, and dimensions whose **For parts of speech** names it, come first in each group. While the corpus has few analyses, the deck guesses from the project's structure — the dimensions this part of speech's paradigm uses, **For parts of speech**, and part-of-speech names such as noun or verb — offering number, case and definiteness to noun-like words and tense, aspect and mood to verb-like ones; with no clue at all it shows everything. Guesses are drawn lighter. Each group shows what it has grounds for first; click **+N** for the rest. Pieces that look meant for other parts of speech wait under the **more** list.
- **Applies to all words**: paradigms such as initial mutation or sandhi, run over the whole word last.

The coloured strip in the middle is the word as built: each piece shows its spelling and gloss; added pieces can be dragged to change their order or removed with ×. Which prefix goes outermost is worked out from how far each sits from the stem in the corpus.

When the deck gets tall and hides the translation and bubbles below, click **Collapse** at its top right to fold it into one line (part of speech, word and definition); it stays folded when you pick another word or come back from another module, and **Expand** opens it again.

## 2. Automatic analysis {#2-automatic-analysis}

After configuring a model in the desktop analysis settings, manually analyze a sentence to combine its suggestions with local candidates. A proposed split must reproduce the original word. Valid syntax results show the part of speech, dependency label and head under each word.

Different languages can favour different splits. To try particular affixes first, choose the language and their order in [Analysis settings](/cerf/qonlang/en/settings/#analysis-settings).

You can start a new sentence with an opening parenthesis, type the word, then close the parenthesis. A punctuation-only source can be saved. Automatic analysis produces tokens once the source contains tokenizable text.

Selecting a sentence runs its first analysis. To check unconfirmed words manually, click **Analyze**. **Re-analyze all** also resets confirmed words.

**Add an entry after recording a sentence.** Suppose a sentence contains an unrecognized `bei`. In the same language, add an entry for `bek` and record `bei` as an intermediate form. When you return to the sentence, `bei` can match `bek` without retyping the text. New headwords, stems and inflected forms also count. Automatic updates preserve manual annotations and confirmed choices.

As you browse the corpus in an older project, Qonlang checks previously unmatched words in batches. If it finds new matches, the top bar may show **Unsaved**. Review the analyses and save the project to keep them. The original sentences stay unchanged.

For each word, **confirmed analyses** come first: an analysis of the same word already confirmed in another sentence of the project. Then the word is cut into pieces, and each piece is looked up in:

1. **Headwords**: lexemes in the lexicon.
2. **Inflected forms**: the forms stored in entries (the gloss carries the slot abbreviation, e.g. `house.PL`). For entries that were never **Derive**d, slots whose paradigm only adds affixes or reduplicates (no sound changes) are generated on the fly and looked up too.
3. **Stem slots**.
4. **Morphemes**: roots, prefixes, suffixes and clitics; particles, infixes and the like only count as whole words. A word that is just a clitic on its own is glossed as that clitic.
5. **Intermediate forms**. If the entry for `A` records `B` in the chain `C → B → A`, the whole word `B` can match `A` while the sentence still reads `B`. Intermediate forms from a sound change chain also qualify when its final result matches the headword. Confirmed analyses, headwords and inflected forms take priority. For merged entries, each path leads to its associated senses.

A word can be prefixes + stem + suffixes, with affixes stacked several layers deep (`kaso-lar-da`) and more than one stem (two words written together plus affixes: `yvpli-hemelia-xete-s`). The possible segmentations are ranked like this, and the first is selected by default:

- **Fewer pieces first**: a word found whole in the dictionary isn't cut up needlessly, and splitting off affixes beats splitting into several words.
- **Single-letter pieces cost extra.**
- **Allomorph environments**: for morphemes whose allomorphs have environments, the allomorph whose environment matches ranks higher and one that doesn't ranks lower (it isn't dropped, in case the environment is written loosely).
- **Learning from confirmed words**: which entry or morpheme the same stretch of text was confirmed as elsewhere, how a run of pieces was split (once `don` is confirmed as `do-n`, it's split that way next time), and which morpheme usually follows which — the more of the corpus you confirm, the more accurate it gets.
- **The translation**: among the segmentations, those whose entries' definitions match this sentence's translation rank higher.

Matching ignores case and differences in Unicode composition; morphemes not found in the current language are looked up in the morpheme lists along the ancestor chain (so a root list kept in the proto-language still works).

These are also tried:

- **Apostrophe contractions** (first add `'` in **Settings → Project settings → Word splitting & gloss → Morpheme boundary symbols**; many languages use the apostrophe as a letter, so it doesn't split by default): `t'am` and `m'nem` are split at the apostrophe, the first half is looked up with one or two vowels added (`t'` → `ta`) and the second half as usual; the hover card uses the longest piece's entry.
- **Paradigms that apply to all words**: initial mutations and the like (see [Paradigms](/cerf/qonlang/en/paradigms/)) — the surface word (or the stem between affixes) is changed back to its base form and looked up again, with the mutation's abbreviation added after the gloss.

  If a registered alternation changes `denrú` to `dhenrú`, the analysis menu keeps the surface form and shows a base-form hint such as `dhenrú → denrú · 芒草.LEN`. Homographic alternatives remain selectable. A mutation must be verified by applying the project’s paradigm forwards; arbitrary similar spellings are not forced into a base form, and the sentence still reads `dhenrú`.
- **Dropping diacritics**: words written with stress or length marks are still found when the dictionary doesn't write them.

These results are **guesses** — until confirmed, the card stays yellow and they don't count as recognised in the coverage:

- matches found only after dropping diacritics;
- segmentations with two or more stems (compounds, words written together), unless those words were confirmed together elsewhere;
- segmentations using a single-letter morpheme that hasn't been confirmed anywhere in the corpus yet — once it is, the same morpheme in other words no longer counts as a guess.

**Inflected forms with spaces**: forms written as two words in the dictionary (a determiner + noun like `ar mae`) merge the corresponding consecutive words in the text into one word before analysis, and hover cards and glosses treat it as a single word; words already confirmed are never merged.

**Discontinuous words**: an entry whose headword is split into several parts by `…` (or `...`) — `ma…gò` — is written in a sentence with other words in between (`ma`, a word or two, then `gò`). The analysis looks for the parts **in order** within one sentence: once the first part matches, each later part is searched for up to 12 words further on; entries with more parts are tried first, each word is used by only one match, and words you have already confirmed are left alone. Only a complete set counts, and then every part gets the same entry and the same gloss. A part on its own (`ma` with no `gò` later in the sentence) is not attached. On the script line each part is written with only its own half — the entry's **Script form** is split on `…` in the same way.

Words with morpheme boundaries written in the text (the symbols defined in Settings; `-` and `=` by default) are split at the boundaries first, and each piece is then segmented as above (a piece may hold only affixes, with the stem in another piece); each piece keeps candidates from a few different entries, and the combinations become analyses in the candidate drop-down. A reversed initial mutation is re-applied forwards as a check, and results that don't match are dropped.

Every word gets some candidates, and the first is selected by default. Words that can't be found get the gloss `?` and the card is marked yellow. The gloss is the first short part of the definition, cut at the first semicolon, comma, full stop, colon or parenthesis (`house (building); home` gives `house`; a definition starting with a parenthetical note like `(of plants) grow` gives `grow`).

## 3. The interlinear editor

<section class="q-stage" id="stage-corpus-editor" data-stage-title="View 2 · Interlinear Editor (Token Cards, Manual Split & Confirm)">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> View 2 · Interlinear Editor (Token Cards, Manual Split & Confirm)</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="corpus-editor" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/corpus-editor.webp" alt="View 2 · Interlinear Editor (Token Cards, Manual Split & Confirm)" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>


Each word gets a small card with, from top to bottom: the original word, its segmentation (`kaso-da`), the gloss (`house-LOC`), the candidate drop-down, confirm ✓, **Refresh candidates**, and, when nothing is found, **New lexeme**. This opens a form with the surface text prefilled. You can edit the headword, enter definitions and optionally select relation types and target entries. Confirm to create the entry and link the token while retaining the sentence as written.

- Both the segmentation and the gloss boxes can be edited; your edit becomes a custom analysis and moves to the top. The separator is shown as you wrote it, `-` or `=` (where you didn't write one it follows the morpheme type: clitics use `=`).
- Hovering the gloss box shows the full names of the abbreviations (from the abbreviation list).
- **Confirm all**: confirms every word that has a candidate at once. The editor fades and closes (the inspector stays on the sentence; click the card again to open it), and the list card grows its gloss line and flashes green.
- Confirmed words have a green border; confirmed analyses become the first choice for the same word in other sentences.

## 4. Hover cards {#4-hover-cards}

Any word in the editor or the list whose analysis points to an entry shows the lexicon's View-mode entry card on hover; click **Open in lexicon**, or click the word itself, to jump to the lexicon with it selected.

Hover over a glyph in a corpus script line to see its original letters or sound segments. Two packed glyphs may share the same vowel. Whole-word or morpheme spellings show their source word or morpheme. A manually written sentence is labeled as such. You can also Tab to the line and use the arrow keys along its writing direction to inspect each glyph.

The progress ring, pin and close buttons stay beside View and Fix on the edge nearest the original word. When the card opens above the word, these controls are at the bottom.

Hold the pointer on the same original word in a sentence for **two seconds**. The ring on the word card’s pin fills and the card stays pinned. Leaving early cancels the countdown. Moving to a different word starts a new one. Click the pin to unpin, or press Escape or click outside to close.

**Pin a component before acting on it.** Hover over a component button to preview it. Hold for a full **two seconds**, or click it, to pin it. The progress ring to the left of X finishes with an expanding highlight and a pin icon. Passing over another component keeps the pinned content; click that component or hover over it for a fresh two seconds to switch the pin. Click the pin to unlock. With reduced motion enabled, a static half-ring indicates the hold. With keyboard focus on a component, Enter or Space selects and pins it. X, Escape or an outside click closes the card and cancels a pending hold. Reduced motion keeps the same two-second timing.

In the public Aelith example, search for `ilenkasoda jatdu` and hover over `ilenkasoda`. Its existing `ilen` and `kasoda` components provide a pin/unpin exercise. Pin the intended position before choosing **Fix**. Hovering another component cannot take over a search in progress. To edit another position, click it and choose Fix again; identical forms retain separate positions. Only choosing a search result writes the assignment. Read-only projects allow viewing and pinning, while modification, sense assignment and candidate writes are unavailable.

Component chips and prefix/suffix badges in search results remain whole when moving to a new line. Long definitions may be abbreviated; hover a result for its full tooltip. This only affects display and does not truncate stored content.

**When several candidates can't be told apart**: when a whole word matches several homographs (the same spelling meaning "star" and "support", say), the software first checks the sentence's own translation — if only one entry fits, that's it. Then it checks other sentences — which entry the same word was confirmed as elsewhere, and which entries are mentioned in the translations of sentences containing it — and uses a clear winner. If it still can't decide, the word gets a **wavy warning underline**, and hovering lists the candidates side by side (up to four, each with its part of speech and first few definitions). Click **This one** to write it into the analysis and confirm it; from then on the word is fixed to that entry, and this confirmation becomes evidence for the same word in other sentences.

**Words matched to the wrong entry**: next to **Open in lexicon** at the bottom of the card is **Fix**. Clicking it turns the card into the same search box, titled "Which word is …?", with the word already filled in (when the card is showing one piece of the segmentation, that piece is filled in and only that piece is changed); click a result to write it into the analysis and confirm it. When candidates are listed side by side, there is **None of these — search** at the top. Cards hovered in the start page's gallery have **Fix** too: it opens the project, jumps to the sentence in the corpus and opens the search box right on that word.

**Picking a different sense**: when the entry is right and only the sense is wrong, there is no need for **Fix** — just **click that sense** on the card. When the card is showing one piece of the segmentation (click `delì` in `delì-hi`), clicking a sense changes only that piece, so a word made of several morphemes can have a sense chosen piece by piece. The candidate dropdown below lists one row per sense as well.

Below the search box is **Also rewrite the word in the sentence**, off by default (once ticked it stays on for the rest of the session): with it on, picking an entry also replaces **this one occurrence** in the sentence text with that entry's spelling (the inflected form, if that is what you picked, keeping the original capitalisation), while the same word elsewhere in the sentence is left alone. The text and the analysis change together, and `Ctrl+Z` takes both back in one step. The tick box only appears when you are replacing a **whole word**: replacing one piece of a segmentation, or picking a morpheme or a split, never touches the text.

**Words that can't be identified**: when a whole word isn't found, or a piece of it isn't (its gloss is `?`, or it has a gloss but can't be attached to any entry or morpheme), hovering still shows a card that says "Nothing found". Pieces are first looked up by spelling, then by meaning: an entry counts if one of its definitions matches the piece's gloss and one of its forms (headword, stem, inflected form) occurs whole inside the piece — so stems with a prefix attached or written with different accents are still recognised (`wéñgaus` contains the weak focus form `eñgaus`). The search box below is pre-filled with the word itself and searches this language's entries and morphemes by spelling, definition or gloss; click one to assign it. When what you type can be split (several words, or a root with a string of affixes, written together), a few **Split** options come first — pick one to replace the word (or the missing piece) with those pieces. The pieces of the word are lined up at the top of the card, with the missing piece in a yellow dashed box — click it to switch to assigning that piece; recognised pieces can still be opened. Once every piece is recognised, the word counts as confirmed.

## 5. Export (inspector)

| Format | Description |
|---|---|
| Leipzig plain text | The script line (if any), segmentation line, gloss line (columns aligned, with CJK characters counted as double width), extra lines and translation |
| Markdown | A table |
| HTML | Classes such as `gloss__row` / `gloss__w` / `gloss__m` / `gloss__g` / `gloss__script`, so you can style it on your own web page |
| LaTeX | The `\gll` format of `gb4e` |
| Custom template | `&#123;&#123;text&#125;&#125; &#123;&#123;translation&#125;&#125; &#123;&#123;source&#125;&#125; &#123;&#123;morphs&#125;&#125; &#123;&#123;gloss&#125;&#125; &#123;&#123;script&#125;&#125;`, with a per-word block `&#123;&#123;#tokens&#125;&#125;&#123;&#123;sep&#125;&#125;&#123;&#123;surface&#125;&#125; &#123;&#123;morphs&#125;&#125; &#123;&#123;gloss&#125;&#125;&#123;&#123;/tokens&#125;&#125;`; templates can be saved in the project |

Each script line in the preview uses that script’s own font. Segmentation and gloss use monospaced text. Plain text contains the characters and line breaks; select the corresponding font in the receiving application to see the same glyphs.

The copy button copies the current format directly. In the preview, the script line uses the script's own font while Latin text stays aligned in the monospaced font.

### Export selected examples {#batch-examples}

1. In the corpus list, use `Ctrl` (`⌘` on Mac) to add individual sentences or `Shift` for a range. Choose **Export selected** in the toolbar or context menu. You can also start from the folder view in the inspector.
2. Choose Leipzig gloss (`.txt`), a Markdown table (`.md`), HTML, LaTeX (`.tex`), CSV or JSON. If your selection includes documents or phrases, choose **Examples only** to export just the sentences.
3. **One file** keeps the sentences in corpus order. The four interlinear formats leave a blank line between examples. CSV and JSON retain their structure. **One file per example** creates a ZIP with numbered files named after each sentence. Each file can be opened separately. LaTeX uses `gb4e` and works best with XeLaTeX.

To choose one sentence per dictionary entry and export to Excel, use the [fieldwork reference sheet](/cerf/qonlang/en/settings/#field-sheet).

### Importing and batch export

When importing by line, choose the translation language, paste or load the originals and translations separately, then verify their row numbers in the preview. Leave an empty translation line for a sentence without a translation. Hover cards prioritize exact spellings with diacritics, so sed and śed can point to separate entries.

Use line-by-line import to preview one sentence for each nonempty line of pasted text or a file. Windows CRLF, Unix and modern macOS LF, classic Mac CR and Unicode line breaks are supported. Pasting several lines into the sentence editor lets you preview them as new records or keep them in the current sentence. Quoted CSV and TSV fields retain embedded line breaks.

Click **Root directory** in the path, then right-click a folder. Import targets the directory where the menu was opened; the root background targets `Default`. The live preview remains available, and confirmation uses the destination captured when the panel opened. Exporting from the root background includes every folder in this language. A directory’s **Include sentences in subfolders** switch explicitly selects direct sentences or its complete subtree. Existing formats are retained:

- **Import from a table**: opens the import panel in the main area; choose a CSV / TSV file or paste text directly (one sentence per line also works). The inspector shows an import preview — the first few sentences' text, translations, source and tags after import, with skipped ones marked and the reason given (empty text, already present, duplicate of an earlier row); changing the separator, header or column fields updates it immediately, with changes highlighted and fading. **Separator** is automatic by default: if not every line contains the same separator, each line is treated as one sentence, so commas inside sentences don't split them; you can also pick comma, tab, semicolon or pipe manually. After import the new sentences are checked for duplicates, and those that differ only in their source are merged. With **First row is a header** ticked, each column is guessed from its header — text, a translation in some language, source, tags or notes — and can be changed column by column; rows with empty text, or text already present in this language, are skipped.
- **Import from JSON / Export JSON**: Qonlang's own format, carrying analyses along; importing also uses the panel above — pick a file, check the preview, then click **Import**. When moving between projects, analyses that refer to entries or morphemes that don't exist are dropped, and the sentence is re-analysed when selected.
- **Export CSV**, or export the chosen folder as Leipzig plain text, Markdown, HTML or LaTeX. A temporary list search does not omit sentences from a folder export.

#### Table format {#table-format}

| Header (any of these) | Field |
|---|---|
| `text`, `原文`, `例句`, `句子`, `sentence` | Text (required) |
| `translation:zh`, `译文`, `翻译`, `释义`, followed by a language (`译文(英)`, `translation en`) | The translation in that language; a plain "translation" column goes to the next gloss language not yet taken |
| `source`, `出处`, `来源` | Source |
| `tags`, `标签` | Tags (comma-separated) |
| `notes`, `备注`, `注释` | Notes |
| An orthography's name (e.g. `转写`) | The spelling in that orthography (other than the primary one) |
| A script's name | The script form (overrides automatic transliteration) |
| `自由行`, `直译`, `literal` | Extra lines, using the column name as the label; several columns make several lines |

Exported CSV files also contain `morphemes` (segmentation) and `gloss` columns, which are for reading only and are ignored on import — to move analyses, use JSON. Without a header, the first column is the text and the second is the translation in the first gloss language; plain text with one sentence per line is text only. **Format help** at the top right of the import panel opens this section.

## 6. Statistics

Layout and interaction are described in [Common conventions](/cerf/qonlang/en/#common-conventions); pick a language in the top bar first. On this page:

- **Number cards**: sentences, tokens (average per sentence), distinct word forms (and how many occur only once), recognised / confirmed tokens, fully confirmed sentences, sentences with a translation / source / hand-entered script, lexicon and morpheme coverage, unrecognised words.
- **Distributions**: by source, tag, gloss abbreviation usage and sentence length.
- **Rankings**: word frequency (by surface form, with each inflected form counted separately) and the most used entries (by lexeme).
- Click a source, word form or unrecognised word to return to the sentence list searched by it; click an entry to jump to the lexicon.

## 7. Abbreviations

The abbreviations used in glosses (`PL`, `LOC`…) and their full names (in several languages). **Fill in Leipzig abbreviations** imports the common abbreviations of the Leipzig Glossing Rules in one go; add your own freely. The list is saved with the project, and hovering a gloss shows the full names.

## 8. Connections to other modules

- Any change in the **Lexicon / Morphemes / Paradigms** affects the next analysis; confirmed analyses are never rewritten automatically.
- Hovering a word in a sentence shows its entry card. When the analysis didn't recognise an entry, the software looks up headwords, stems and inflected forms first, then strips one layer using the **affixes written in paradigms** and looks again, so even heavily inflected words find their entry; when a morpheme is recognised, a morpheme card appears instead.
- The bottom of the card lists the word's **parts** (the words of a compound, the root morphemes); click one to switch to it. **Open in lexicon** on the card jumps to the lexicon, where the list scrolls to the word and highlights it briefly.
- Once a **Script** is defined, cards and exports gain a script line.
- **Theme** lets you set separate fonts for the text, translation and gloss lines.
- The **Current language** in the top bar decides which sentences are shown.

## 9. Tips

- Punctuation in sentences is stripped during tokenisation and doesn't affect matching; the list still shows it as written.
- How well the attachment deck sorts things depends on how much of the corpus is analysed: the more confirmed sentences there are, the clearer it is which morphemes go with which kind of word, on which side, and in what order. With no corpus yet it makes a rough guess from paradigms and dimensions; filling in a dimension's **For parts of speech** and glossing morphemes with Leipzig abbreviations (PL, PST…) both help it sort more accurately.
- When the same word means different things in different sentences, just pick and confirm the right candidate in each; the first choice is only the default order. Filling in translations greatly reduces how often you have to pick.
- After filling gaps in the lexicon, review the updated candidates before clicking **Confirm all**.

</div>
