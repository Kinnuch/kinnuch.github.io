---
layout: qonlang-guide
lang: en
section: faq
slug: faq
permalink: /cerf/qonlang/en/faq/index.html
title: Qonlang · FAQ
description: Frequently asked questions for Qonlang v1.4.2 — where every feature lives and how to use it fast.
---

<div class="q-mod-head">
  <div class="q-mod-top">
    <h1 class="q-mod-title">Frequently Asked Questions <span class="q-badge q-badge-accent">v1.4.2 Quick Finder</span></h1>
    <div class="q-mod-actions">
      <a class="q-btn q-sm" href="/cerf/qonlang/en/">Overview</a>
      <a class="q-btn q-primary q-sm" href="/cerf/qonlang/en/getting-started/">Getting Started</a>
    </div>
  </div>
  <div class="q-mod-hint"><strong>Find Any Feature Fast:</strong> Filter by category below or search from the topbar (e.g. "auto IPA", "export font", "LaTeX", "MCP", "Field sheet").</div>
</div>

<div class="q-faq-filter">
  <button type="button" class="q-btn q-sm active" data-faq-cat="all">All</button>
  <button type="button" class="q-btn q-sm" data-faq-cat="start">Start &amp; UI</button>
  <button type="button" class="q-btn q-sm" data-faq-cat="phon">Phonology &amp; Changes</button>
  <button type="button" class="q-btn q-sm" data-faq-cat="lex">Lexicon &amp; Paradigms</button>
  <button type="button" class="q-btn q-sm" data-faq-cat="script">Custom Scripts</button>
  <button type="button" class="q-btn q-sm" data-faq-cat="corpus">Corpus &amp; Docs</button>
  <button type="button" class="q-btn q-sm" data-faq-cat="io">Import, Export &amp; MCP</button>
</div>

<div class="q-doc-body" markdown="1">

## Start, Files &amp; Workspace

<details class="q-faq-card" data-cat="start" id="faq-start-order" open>
  <summary>What is the recommended order to build a language in Qonlang?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Start → Example Projects (browse Aelith / Tsahun first)</div>
    <p>Suggested flow: <strong>Languages</strong> → <strong>Phonology</strong> (IPA chart, C/V classes, Orthography → IPA) → <strong>Lexicon → Parts of speech &amp; dimensions</strong> → <strong>Lexicon / Morphemes</strong> → <strong>Paradigms</strong> → <strong>Sound Changes / Script / Corpus / Docs</strong>. Nothing is locked—revisit any module anytime and cross-links update automatically. See <a href="/cerf/qonlang/en/getting-started/#4-a-suggested-order-for-building-a-language">Suggested order</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="start" id="faq-mac-win">
  <summary>Windows SmartScreen or macOS Gatekeeper blocks the first launch—what should I do?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Unsigned Open-Source App Setup</div>
    <p><strong>Windows:</strong> click More info → Run anyway. <strong>macOS 15+:</strong> double-click once, then open System Settings → Privacy &amp; Security and click Open Anyway. If macOS says "is damaged", run <code>xattr -cr /Applications/Qonlang.app</code> in Terminal. See <a href="/cerf/qonlang/en/getting-started/#1-installing-and-launching">Installing and launching</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="start" id="faq-multi-window">
  <summary>Can I view two modules side-by-side in separate windows?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Left nav rail → Right-click a module → Open in new window (or drag outside the window)</div>
    <p>Yes (desktop app). Detached windows edit the exact same live project with shared save, undo, and redo. Click Dock back to main window when done. See <a href="/cerf/qonlang/en/getting-started/#working-positions">Working positions &amp; module windows</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="start" id="faq-ipa-input">
  <summary>How do I type IPA symbols, diacritics, or my custom script characters anywhere?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Press Ctrl+I (Cmd+I on macOS) in any input, or click the keyboard icon on the bottom-left</div>
    <p>The floating Character Panel inserts at your cursor <strong>without stealing focus</strong>. Search by phonetic feature ("retroflex", "nasal"), hover to star favorites (Ctrl+I opens Saved), stack diacritics in Compose, or click Project for your language’s phonemes and custom glyphs. See <a href="/cerf/qonlang/en/chars/">Character panel</a>.</p>
    <p>Search for glyphs across the project from any tab. In the Aelith example, search for <code>ansuz</code>, check the language and script in the results and click <code>ᚨ</code> to insert it.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="start" id="faq-shortcuts">
  <summary>Where can I customize keyboard shortcuts?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Settings → Shortcuts</div>
    <p>Filter by command name or scope, click an action, and press your preferred key combo in the right inspector. Key defaults: <code>Ctrl+K</code> Command Palette, <code>Ctrl+I</code> Chars, <code>Ctrl+\</code> Inspector, <code>Alt+Left</code> Back, <code>Ctrl+Z/Y</code> Undo/Redo. See <a href="/cerf/qonlang/en/settings/">Settings</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="start" id="faq-games">
  <summary>How do I play Flashcards, Wordle, Sage Spelling, or Crosswords with my own conlang?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Start page → Mini-Games</div>
    <p>Pick any of the four games and choose your project and language. They are read-only, support full keyboard input, and Crosswords exports playable offline HTML pages and printable blank grids. See <a href="/cerf/qonlang/en/getting-started/#2-the-start-page">Start page</a>.</p>
  </div>
</details>

## Phonology &amp; Sound Changes

<details class="q-faq-card" data-cat="phon" id="faq-fortis">
  <summary>How do I type the Korean fortis mark?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Character panel → Diacritics → strong articulation</div>
    <p>Type <code>k</code>, press <code>Ctrl+I</code> (<code>⌘+I</code> on macOS) and search for <code>fortis</code> or <code>U+0348</code>. Click <code>◌͈</code> to get <code>k͈</code>. The dotted circle shows the position of the mark and stays out of the text. <a href="/cerf/qonlang/en/chars/">Character panel</a></p>
  </div>
</details>

<details class="q-faq-card" data-cat="phon" id="faq-auto-ipa">
  <summary>How do I auto-generate IPA pronunciations (with stress) for my entire Lexicon?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Phonology → Orthography → Write Spelling→IPA rules → Re-derive all entries</div>
    <p>Fill orthography spellings on digraph phonemes in Phonemes, use <code>@phonemes</code> plus contextual &amp; stress rules (e.g. <code>ˈ = -2</code>) in Orthography, test in the right inspector, then click Re-derive all entries. Manually overridden irregular pronunciations are preserved. See <a href="/cerf/qonlang/en/phonology/#3-orthography">Phonology · Orthography</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="phon" id="faq-rule-preview">
  <summary>Why does a spelling rule miss the word I expected in its preview?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Phonology → Orthography → Select a rule</div>
    <p>Check where <code>@phonemes</code> occurs. If it maps <code>sh</code> to <code>ʃ</code>, match <code>sh</code> before the mapping and <code>ʃ</code> after it. The preview processes multiword entries one word at a time. If it fails to load, select the rule again. <a href="/cerf/qonlang/en/phonology/">Orthography rules</a></p>
  </div>
</details>

<details class="q-faq-card" data-cat="phon" id="faq-wordgen">
  <summary>How do I generate natural-sounding words that match my existing lexicon?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Phonology → Phonotactics &amp; generator → Check "Learn from lexicon" → Generate</div>
    <p>Click Fill from inventory, add forbidden clusters and optional phoneme weights, enable Learn from lexicon, and click Generate. Click any candidate to add it directly to Lexicon. See <a href="/cerf/qonlang/en/phonology/#5-phonotactics--generator">Phonology · Wordgen</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="phon" id="faq-evolve">
  <summary>How do I batch-evolve a proto-language lexicon into a daughter language?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Sound Changes → Add <code>-* Stage</code> markers &amp; bind languages → Evolve all lexicon words</div>
    <p>Bind stages to your source and target languages (or historical stages) in the right inspector, then open Evolve all lexicon words at the bottom. Preview before writing; etymology links are created automatically and Ctrl+Z reverts the whole batch. See <a href="/cerf/qonlang/en/sound-changes/#7-evolving-the-lexicon">Evolving the lexicon</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="phon" id="faq-chain">
  <summary>Where can I see phonological splits, mergers, and bidirectional correspondences?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Sound Changes → Bottom view bar → Chain Graph</div>
    <p>Chain Graph traces every segment across stages, labeling splits and mergers with synchronized Forward (Early → Late) and Backward (Late ← Early) correspondence tables and example words below. See <a href="/cerf/qonlang/en/sound-changes/#1-rule-sets">Sound Changes</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="phon" id="faq-simul">
  <summary>How do I make two sound changes apply simultaneously (e.g. a &gt; b and b &gt; a without feeding)?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Sound Changes → + Add simultaneous group (or Source: <code>-( Name ... -)</code>)</div>
    <p>Rules inside a simultaneous group evaluate against the same pre-group input and combine results once—so <code>a &gt; b</code> and <code>b &gt; a</code> turns <code>ab</code> cleanly into <code>ba</code>. See <a href="/cerf/qonlang/en/sound-changes/#rule-language">Rule language</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="phon" id="faq-stages">
  <summary>How do I model Old / Middle / Modern stages within one language?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Languages → Select language → Inspector → Historical stages (+ Add stage or Merge into stages)</div>
    <p>Add chronological stages (e.g. <code>CAe → Ae</code>) so sound-change stages bind to them and Entry Cards show historical chains. Existing parent-child languages can also be merged into stages with one click. See <a href="/cerf/qonlang/en/languages/#historical-stages">Historical stages</a>.</p>
  </div>
</details>

## Lexicon, Morphemes &amp; Paradigms

<details class="q-faq-card" data-cat="lex" id="faq-custom-field">
  <summary>How do I add custom fields (like Cultural Notes or Glyph Code) to every entry?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Lexicon → Parts of speech &amp; dimensions → Scroll to bottom "Inspector modules"</div>
    <p>Create text or list modules, scope them by language, optionally bind a custom-script font, and choose where they appear on Entry Cards. Custom fields work automatically in Lexicon columns, topbar <code>field=</code> search, and CSV import/export. See <a href="/cerf/qonlang/en/lexicon/#1-sub-pages-and-modes">Lexicon · Taxonomy</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="lex" id="faq-paradigm">
  <summary>How do I auto-generate declension or conjugation tables for nouns and verbs?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Paradigms → Pick dimensions → Build slot pipelines → Bind POS in inspector → Derive</div>
    <p>Define POS and grammatical dimensions in Lexicon → Parts of speech &amp; dimensions, multiply them into slots in Paradigms, chain affix/tweak/sound-change steps (using <code>@morpheme</code> and <code>{FEM:g|k}</code> conditions), bind the POS, verify in Test Bench, and derive. See <a href="/cerf/qonlang/en/paradigms/">Paradigms</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="lex" id="faq-allomorph">
  <summary>How do I configure vowel-harmony or case-conditioned allomorphs?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Morphemes → Edit mode → Allomorphs → + Add allomorph</div>
    <p>Attach multiple allomorphs to one morpheme by phonological environment (Spelling only / IPA only / Both) and/or grammatical dimension values (Match all / Match any). Referencing <code>@-lAr</code> in Paradigms picks the right form automatically. See <a href="/cerf/qonlang/en/morphemes/#allo-values">Morphemes · Allomorphs</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="lex" id="faq-graph">
  <summary>Where is the Etymology Relation Graph and Cognate Comparison?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Lexicon → Select entry → Entry Card top → Relation graph → Compare</div>
    <p>Visualizes ancestors, derivatives, compounds, cognates, and custom relations; click Compare to align sister-language cognates with their sound shifts. To compare two whole languages, Ctrl/Cmd-click them on the Languages page. See <a href="/cerf/qonlang/en/lexicon/#graph">Relation graph</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="lex" id="faq-merge-paths">
  <summary>Can I keep both histories when I merge homographs?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Lexicon → Edit → Merge duplicates</div>
    <p>Yes. Compare the intermediate forms and senses, then confirm the merge. For example, <code>bei → bek</code> and <code>blek → bek</code> remain separate paths you can edit individually. If a previous version already discarded a path, recover it from a backup made before the merge. <a href="/cerf/qonlang/en/lexicon/">Lexicon</a></p>
  </div>
</details>

<details class="q-faq-card" data-cat="lex" id="faq-voice">
  <summary>How do I attach and play audio recordings on Lexicon entries? (New in 1.4.0)</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Settings → MCP &amp; Plugins → Installed plugins → Enable "Voice Support" → Lexicon Edit</div>
    <p>Voice Support is a built-in plugin (off by default). Once enabled, attach, preview, replace, or remove local recordings in Lexicon Edit mode and click the speaker icon next to IPA to play (saved with the project; no TTS synthesis). See <a href="/cerf/qonlang/en/lexicon/#entry-audio">Entry audio</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="lex" id="faq-card-custom">
  <summary>Can I hide, reorder, or resize blocks on the Lexicon Entry Card?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Theme → Entry card</div>
    <p>Toggle visibility, drag-reorder all 9 movable blocks, and adjust pixel font sizes per block with a real Entry Card preview on the right. See <a href="/cerf/qonlang/en/skin/#5-entry-card">Theme · Entry card</a>.</p>
  </div>
</details>

## Custom Scripts &amp; Fonts

<details class="q-faq-card" data-cat="script" id="faq-font-export">
  <summary>Can I draw my own conscript inside Qonlang and export a real TTF/OTF font?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Script → + New script → Glyphs → Hand-draw / From image → Export font</div>
    <p>Yes! Use the vector Glyph Pad (brush, Bezier, reusable components, tracing underlay) or import raster images to vectorize outlines, configure diacritic offsets and kerning groups, then click Export font to compile an installable TTF/OTF. See <a href="/cerf/qonlang/en/script/#glyph-pad">Script · Glyph pad &amp; Export</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="script" id="faq-abugida-rime">
  <summary>How do I set up abugidas, vertical syllabaries, or migrate a RIME dictionary?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Script → Glyphs → Paste table → Mapping rules (@glyphs / Syllable packing) → Inspector: Vertical</div>
    <p>Strip frequency columns from a RIME <code>.dict.yaml</code> and paste 2 columns into Paste table; enable Syllable packing for CV/VC syllabaries; check Vertical display in the inspector. See <a href="/cerf/qonlang/en/script/#script-starter">Diacritics &amp; RIME starter</a>.</p>
  </div>
</details>

## Corpus, Phrasebook &amp; Docs

<details class="q-faq-card" data-cat="corpus" id="faq-gloss-fix">
  <summary>How do I fix a mis-glossed word or choose between homophones in Corpus?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Corpus → Hover the word → Click "Change" (or open the Interlinear Editor)</div>
    <p>Hovering for 2 seconds pins the WordPopover so you can switch homophones side-by-side or click Change to assign any lexeme/morpheme without altering the original sentence. Confirmed tokens train future analyses. See <a href="/cerf/qonlang/en/corpus/#4-hover-cards">Hover cards</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="corpus" id="faq-intermediate-forms">
  <summary>Can the corpus recognize intermediate forms?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Lexicon → Edit → Etymology</div>
    <p>Record <code>B</code> in the history <code>C → B → A</code> of the entry <code>A</code>. Analyze a sentence containing <code>B</code> to match it to <code>A</code> without changing the original spelling. Confirmed analyses, headwords and inflected forms take priority. <a href="/cerf/qonlang/en/corpus/">Corpus analysis</a></p>
    <p>You can record a sentence or phrase first and add the intermediate form later. Automatic updates keep manual annotations and confirmed choices. To check unconfirmed words in the sentence manually, click <strong>Analyze</strong>.</p>
    <p>While you browse an older project, Qonlang checks previously unmatched words in sentences and phrases. If new matches make the top bar show <strong>Unsaved</strong>, review the matches and save the project. The original text stays unchanged.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="corpus" id="faq-workbench">
  <summary>How do I compose a new conlang sentence starting from an English/Chinese translation?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Corpus or Phrasebook → Right inspector → Click "Workbench" beside Translation</div>
    <p>Type your translation to retrieve matching words from Lexicon, drag them into word order, and click any word chip to open the Attachment Deck to pick inflected forms or attach affixes/particles—even coining missing words inline. See <a href="/cerf/qonlang/en/corpus/#workbench">Translation Workbench</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="corpus" id="faq-corpus-zip">
  <summary>How do I batch-export multiple sentences to Leipzig / Markdown / HTML / LaTeX? (New in 1.4.0)</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Corpus list or Folder Inspector → Multi-select sentences → Batch export</div>
    <p>Select multiple sentences to export combined into one file or one file per sentence packed as a ZIP (Leipzig, Markdown, HTML, LaTeX, plus CSV/JSON). See <a href="/cerf/qonlang/en/corpus/#batch-examples">Batch export</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="corpus" id="faq-doc-embed">
  <summary>How do I embed entries/sentences in Docs—and create missing items on the fly? (New in 1.4.0)</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Docs → Toolbar → Embed icon (or type <code>[[lemma]]</code>)</div>
    <p>Embed any of 11 record types (lexemes, morphemes, languages, phonemes, orthographies, scripts, sound rules, paradigms, sentences, phrases, docs). When a search returns no match, click Create below the results to coin and embed right at your cursor in one undoable step. See <a href="/cerf/qonlang/en/docs/#links">Docs · Links &amp; Embeds</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="corpus" id="faq-doc-lookup">
  <summary>Can I add a missing word without leaving my document?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Docs → Select a word or hover over an unresolved entry link</div>
    <p>Use the add button on the card, check the spelling and language, then enter a definition and save. The new card opens in place. The text and selection stay intact. The button is hidden in read-only projects. <a href="/cerf/qonlang/en/docs/#editing-modes">Document lookup</a></p>
  </div>
</details>

<details class="q-faq-card" data-cat="corpus" id="faq-latex">
  <summary>How do I write LaTeX docs, preview live, and export to Overleaf? (New in 1.4.0)</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Docs → Inspector Format: LaTeX → Split view → Export LaTeX project (ZIP)</div>
    <p>Import <code>.tex</code>/<code>.latex</code> and images, use native LaTeX toolbar buttons, and preview common commands, tables, KaTeX math, refs, and footnotes live (compile final layout with XeLaTeX/Overleaf using the exported ZIP). See <a href="/cerf/qonlang/en/docs/#latex">Docs · LaTeX</a>.</p>
  </div>
</details>

## Import, Export, Sharing &amp; MCP

<details class="q-faq-card" data-cat="io" id="faq-import-csv">
  <summary>How do I import an existing spreadsheet, CSV, or Lexicanter project?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Lexicon → Import → CSV / Table… or Lexicanter project</div>
    <p>Select a file or paste tabular text, map columns (including POS prefixes and bracketed registers), inspect live preview cards and the sandbox Test bench on the right, and confirm when ready. See <a href="/cerf/qonlang/en/lexicon/#7-importing">Lexicon · Importing</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="io" id="faq-field-sheet">
  <summary>How do I export a Field-Survey Excel workbook with Lexicon + Corpus sheets? (New in 1.4.0)</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Settings → Project settings → Export → Field-survey cheat sheet</div>
    <p>Curate or clear recommended examples per entry (with a "missing example only" filter) in the inspector, then export a two-sheet <code>.xlsx</code> workbook with frozen headers and language filters. See <a href="/cerf/qonlang/en/settings/#field-sheet">Field-survey cheat sheet</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="io" id="faq-share">
  <summary>How do I share a read-only showcase or export a Qonsona Study Pack?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Settings → Project settings → Export → Read-only copy / Export study pack</div>
    <p><strong>Read-only copy</strong> saves an encrypted file that blocks edits, exports, and copying. <strong>Export study pack</strong> builds a <code>.qstudy.json</code> with custom cover, lessons, hidden drafts, levels, and recordings for <a href="https://github.com/Kinnuch/Qonsona" target="_blank" rel="noopener">Qonsona</a>. See <a href="/cerf/qonlang/en/settings/#study-pack">Study pack</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="io" id="faq-git-csv">
  <summary>How do I version my project with Git or edit the whole project in Excel?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Settings → Project settings → Export → Folder format / Export as one CSV</div>
    <p>Folder format splits each collection into JSON, rule <code>.txt</code>, and <code>docs/</code> files for clean Git diffs. Single CSV exports the entire project losslessly (chunking long blobs) and reopens via Open Project. See <a href="/cerf/qonlang/en/settings/#3-exporting-as-a-folder-or-as-one-csv">Folder &amp; single CSV</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="io" id="faq-translate">
  <summary>How do I translate Qonlang’s interface into my own conlang?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Settings → MCP &amp; Plugins → Installed plugins → Enable "Interface Translation"</div>
    <p>Adds a dedicated translation workspace to the left rail supporting custom script fonts, custom wordmarks, stale-source tracking, and <code>.qonlang-ui.json</code> sharing. See <a href="/cerf/qonlang/en/extending/#ui-translate">Interface Translation</a>.</p>
  </div>
</details>

<details class="q-faq-card" data-cat="io" id="faq-mcp">
  <summary>How do I connect Claude, Cursor, or Codex to Qonlang via MCP?</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">Path: Settings → MCP &amp; Plugins → MCP server → Enable "Allow LLM access" → Copy URL &amp; token</div>
    <p>Starts a localhost-only (<code>127.0.0.1:7421/mcp</code>) Bearer-authenticated server exposing <strong>128 tools</strong> with dry-run previews (<code>preview_changes</code>), human-readable write confirmation dialogs, and atomic undo. See <a href="/cerf/qonlang/en/extending/#mcp-setup">MCP setup</a>.</p>
  </div>
</details>

</div>
