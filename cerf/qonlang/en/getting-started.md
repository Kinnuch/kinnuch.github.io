---
layout: qonlang-guide
permalink: /cerf/qonlang/en/getting-started/index.html
title: Qonlang · Getting started
description: Installing Qonlang, the start page, starter templates, the project file, and how saving and backups work.
lang: en
section: getting-started
slug: getting-started
---

<div class="q-mod-head">
  <div class="q-mod-top">
    <h1 class="q-mod-title">Getting Started · Start Page <span class="q-badge">Setup</span></h1>
    <div class="q-seg">
      <button type="button" class="active" data-stage-jump="stage-welcome-home">Start Overview</button>
      <button type="button" data-stage-jump="stage-welcome-examples">Example Projects</button>
    </div>
    <div class="q-mod-actions">
      <button type="button" class="q-btn q-sm" data-hotspot="wl-gallery">Daily Gallery</button>
      <button type="button" class="q-btn q-sm" data-hotspot="wl-games">4 Mini-Games</button>
      <button type="button" class="q-btn q-primary q-sm" data-hotspot="wl-actions">+ New Project</button>
    </div>
  </div>
  <div class="q-mod-hint"><strong>Start Page Mirror:</strong> Click any mirrored button above or numbered arrow below to learn about starter templates, Daily Gallery, mini-games, and Example Projects.</div>
</div>

<section class="q-stage" id="stage-welcome-home" data-stage-title="Start Page: Templates, Daily Gallery, Recent Projects & Mini-Games">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Start Page: Templates, Daily Gallery, Recent Projects & Mini-Games</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="welcome-home" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/welcome-home.webp" alt="Start Page: Templates, Daily Gallery, Recent Projects & Mini-Games" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>

<div class="q-doc-body" markdown="1">

# Getting started

## 1. Installing and launching {#1-installing-and-launching}

All the installers are on [GitHub Releases](https://github.com/Kinnuch/Qonlang/releases). GitHub can be slow or unreachable on some networks, so please make sure you can reach it before downloading.

- **Windows**: `Qonlang-<version>-setup.exe`. You can choose the install folder; the desktop shortcut is called 千语集 (Qonlang). The installer is not signed: if your browser says the file isn't commonly downloaded, choose **Keep** in the download list; if the first launch shows **Windows protected your PC**, click **More info**, then **Run anyway**. The data folder is `%APPDATA%\Qonlang` (preferences, recent projects, automatic backups and downloaded fonts all live there).
- **macOS**: `Qonlang-<version>-mac-arm64.dmg` (Apple silicon) or `-x64.dmg` (Intel); open it and drag Qonlang into Applications. The app is not signed or notarised, so macOS blocks the first launch:
  - macOS 14 and earlier: right-click Qonlang, choose **Open**, then click **Open** in the dialog.
  - macOS 15 and later: double-click Qonlang once (click **Done** when it says it can't be opened), then open **System Settings → Privacy & Security**, find the message about Qonlang being blocked near the bottom, click **Open Anyway** and enter your password.
  - If it says the app **is damaged and can't be opened**, run `xattr -cr /Applications/Qonlang.app` in Terminal, then open it as usual.

  The data folder is `~/Library/Application Support/Qonlang`.
- **Linux**: `Qonlang-<version>.AppImage`. After downloading, tick **Allow executing file as program** in the file's properties (or run `chmod +x Qonlang-*.AppImage`), then double-click it. On Debian or Ubuntu you can use the `.deb` package instead (`sudo apt install ./qonlang_<version>_amd64.deb`). The data folder is `~/.config/Qonlang`.
- **From source**: after `git clone`, on Windows double-click `dev.cmd` in the repository (it bypasses PowerShell, so execution policies don't get in the way); on macOS / Linux run `sh dev.sh`. The first run installs dependencies with `npm install` automatically.

For every release, GitHub Actions builds the Windows installer, the macOS dmg and the Linux AppImage and deb together when the version tag is pushed, and attaches them to the same Release. Versions with `-beta` in them (such as `1.0.0-beta.1`) are **test builds**, marked **Pre-release** on the Release page: installs of a regular release are not offered them, so download one from the Release page if you want to try it; once you have a test build, later test builds and regular releases are offered as usual.

On first launch the interface language follows your system: if the system language is one of the nine interface languages it is used, otherwise English. You can change it at any time under **Language** at the bottom left of the start page.

If Windows says "running scripts is disabled", that is PowerShell's execution policy blocking `npm.ps1`; use `dev.cmd`, or just run the exe.

## 2. The start page

Point to a project card and open its ⋯ menu to export a folder, a full project CSV or a view-only copy, or to configure a Qonsona study pack. Right-click opens the same menu.

The left column of the start page is how you get going; the middle is your projects and the games. The wordmark at the top left follows the interface language: Simplified Chinese, Traditional Chinese, English, Russian and Arabic each have their own, and the other interface languages use the English one.

1. **Sentence of the day**: the strip at the top, showing example sentences, phrases and words with images from your recently opened projects (up to 3), one card at a time. Sentences and phrases get a gradient background; a word with an image uses that image, blurred, as its background. Arrows appear at both sides when you hover; click one to move to the next card. The order is shuffled by the date, so the first card stays the same all day. When the language has a [script](/cerf/qonlang/en/script/), the card also carries a line above the text with the words written in that script (through its mapping rules, in that script's font) — one line per script, and the card grows to fit. The small icon at the top left says whether this is a sentence, a phrase or a word with a picture, the top right says **Sentence of the day** (**Word of the day** for a picture), and the credit at the bottom right names the language it comes from (`project · language`). Sentences and phrases keep their original punctuation, and any word in them can be hovered to show its word card — words are recognised exactly as on the Corpus page (words joined by boundary symbols and affixes are recognised, analyses that don't point to an entry are resolved from forms, paradigm affixes and segmentation, and each segment can be clicked); **Open in lexicon** on the card opens that project first and then jumps to the word. If a word in a sentence was matched to the wrong entry, click **Fix**: it likewise opens the project, jumps to that sentence in the corpus and lets you pick the right word (see [Corpus · Hover cards](/cerf/qonlang/en/corpus/#4-hover-cards)). The gallery is hidden when none of the recent projects has anything to show (or you haven't opened a project yet).
2. **Starter templates** (they drop down when you click **New project** on the left):
   - **Blank, single language**: one language from scratch — the usual choice for an a priori language.
   - **Language family**: a proto-language plus any number of daughter languages (one name per line); later you derive words from the proto-language with sound changes.
   - **Import from Lexicanter**: reads a `.lexc` file and brings in the lexicon, senses, dialects, pronunciation rules, alphabet, etymologies, phrasebook and docs in one go.
   - **Import from CSV**: creates a blank project and opens the CSV column-mapping wizard.
3. **Recent projects**: four per row, at most two rows (eight); one card per project you opened recently, with its name and author, and a word **written in that project's own script** at the bottom right (files are read one at a time, so the cards appear first and the writing follows; whichever end overflows fades out, downwards for vertical scripts). Hovering a card lights it with a sheen that follows the pointer; click to open it.
4. **Games** appear below your recent projects. Each of the four choices has an icon and a short description. They stack in a single column when space is tight. Choose a game, a project and a language. The game reads your lexicon without opening or changing the project.
   - **Flashcards** show a word on one side and its meaning on the other. You can reverse the order. Click or press Space to flip. Press `←` if you missed the word or `→` if you knew it. Missed words return at the end of the round.
   - **Sage** gives you meanings and letter tiles. Type or click the letters, use `Backspace` to undo a letter and press `Enter` to check. Each tile can be used only once. Click the bulb next to a clue to reveal that word.
   - **Word guess** gives you six tries. Choose a length from 3 to 7 letters. Type or click letters, use `Backspace` to remove one and press `Enter` to submit. The language’s [alphabet](/cerf/qonlang/en/languages/#2-language-properties-inspector) determines what fits in a square, so `th` or `ll` can each count as one letter. Green means correct position. Amber means the letter is in the word but in another position.
   - **Crossword** uses definitions from the lexicon as clues. Click a clue to select its word. Typing advances to the next square. Use the arrows to move, Space at a crossing to switch direction and Backspace to delete. You can also paste a whole word. **Check** checks your entries and **Reveal** fills in the answers. **Export web page** creates a playable, printable offline HTML file with the same keyboard controls. **Export image** produces an empty grid with clues.
5. **Recent**: the list at the bottom of the left column; files that no longer exist are removed from it automatically.

The left column also has New project, Open project, **Example projects** and User guide. **Example projects** contains two fictional projects that, between them, show every module — the quickest way to see what a feature looks like and how its data should be filled in:

- **Aelith** (an agglutinative a priori language): a proto-language → modern language family with a sister language, Merun (compare cognates in the relation graph), vowel harmony, multi-slot suffixes, all eight kinds of pipeline steps, variants and inheritance, disabled slots and hand-filled tables, sandhi voicing that applies to all words (with classes declared inside the tweak step), compound parts of speech, inspector modules, etymology chains and the relation graph, images and dialects, a glossed and confirmed corpus with punctuation, a runic script, features and stress rules (plus a merger of two sounds: t and d both become r between vowels), a custom stress rule, entries with Affects stress, the family node "Ael 语系" with group statistics, the historical stages CAe → Ae with each entry's history (kaso: PAe kasu → CAe kaso → Ae kaso), plural cases based on 复数.主格 (plural nominative), locative slots that affect pronunciation (kasoda reads ˈkasoða), an allomorph picked by a grammatical value (the plural marker is -lAn before the dative: kasolanka), and the verb's third-person cells deliberately left empty so that, in simple mode, they continue from the 极性.时 (polarity-tense) slots.
- **Tsahun** (an isolating tone language): five tones, romanised and Cyrillic orthographies (syllables and sound counts follow the spelling), syllabary packing and **vertical text**, reduplication paradigms and inflected forms containing spaces, homograph candidates, a variant-character module, a logographic script written from glyph codes, classifiers and a whole borrowed numeral system.

Both projects include a new walkthrough in About this example. In Aelith, Merun uses the test string `astra` to compare default template division `as.tra` with its saved three-consonant exception `ast.ra`; `hasta` keeps the default `has.ta`. Tsahun uses the existing `wa55` and `kwe51` entries to compare H and within-unit HL pitch overbars. Switching display does not change entry data. See the [Phonology guide](/cerf/qonlang/en/phonology/).

When the interface isn't Chinese, the documents in the example projects (**About this example**, the grammar sketches and so on) open in English; the example data itself — entries, sentences and so on — stays the same.

Each example card has **Open** and **Make a copy**. **Open** is for trying things out: change anything, but it can't be saved — the top bar shows an **Example** badge and **Make a copy** where Save would be, `Ctrl+S` only shows a hint, nothing is marked as unsaved, and closing never asks. **Make a copy** (on the example card, or in the top bar once opened) asks where to save a copy, and that copy is your own normal project that saves as usual.

The start page offers **User guide**, **Rule syntax**, **FAQ** and **Changelog**. FAQ is immediately to the right of Rule syntax and currently opens an empty panel. The right panel opens with the ten most recent changelog entries and a link to the full history. Open **Developer** to report a problem or copy diagnostics. [Settings · About](/cerf/qonlang/en/settings/#6-about)

Three more sit at the bottom left: **Language** (the interface language), **Theme** (light or dark, and [Theme](/cerf/qonlang/en/skin/) presets) and **Settings** (the **Application** half of [Settings](/cerf/qonlang/en/settings/) — everything that isn't about a project) — all available without opening a project.

## 3. The project file

<section class="q-stage" id="stage-welcome-examples" data-stage-title="Example Projects Panel: Try or Fork Aelith & Tsahun">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Example Projects Panel: Try or Fork Aelith & Tsahun</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="welcome-examples" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/welcome-examples.webp" alt="Example Projects Panel: Try or Fork Aelith & Tsahun" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>


- One project = one `*.laim.json` file, containing all languages, rule sets, parts of speech and dimensions, morphemes, entries, paradigms, sentences, phrases, abbreviations, doc pages and project settings. Fonts embedded in scripts are stored inside it too (as data URLs), so the project still displays correctly on another computer.
- **Settings → Project settings → Export → Export as folder**: one JSON per collection, rule sets additionally as plain text, and doc pages as `.md` — convenient for keeping in git and reading diffs.
- **Autosave**: the interval set in Settings (in seconds; 0 turns it off). Independently, a snapshot is written to the data folder every 5 seconds, so after a crash the app offers to restore it on the next start.
- **Backups**: before every save, the previous file is copied to `Backups/` in the data folder; the last 20 are kept by default.
- **Close protection**: if there are unsaved changes when you close the window or click 千 in the navigation bar to go back to the start page, a prompt lets you save or discard.
- **Checking for changes made elsewhere**: before saving (autosave included), Qonlang checks whether the file was changed by another program since you opened or last saved it — another Qonlang window, a cloud-sync folder and so on. If it was, you are asked first: **Overwrite** replaces those changes with what you have now; **Save as…** saves to another file and leaves the original alone; **Don’t save yet** writes nothing this time and pauses autosave, and `Ctrl+S` lets you choose again.
- **Multiple views of one project**: use the module windows described below to edit the same project together. Separately launching another copy of Qonlang still opens an independent session and shows **Qonlang is already open**; avoid editing the same file in those separate sessions.
- **Format promise**: from 1.0 on, every later version can open project files saved since 1.0 (read-only copies included).

## 4. A suggested order for building a language

1. **Languages**: check the language name, abbreviation and colour; for a family project, get the tree right first.
2. **Phonology**: build the phoneme inventory from the IPA chart, generate the C / V classes with one click, and write the "orthography → IPA" rules.
3. **Lexicon**: enter a first batch of words (or import from CSV / Lexicanter); parts of speech and dimensions are defined on the **Parts of speech & dimensions** sub-page.
4. **Morphemes**: roots and affixes.
5. **Paradigms**: combine dimensions into slots, write generators, bind parts of speech and write the derived forms.
6. **Sound changes** (family projects): rule sets, stages bound to languages, evolving the lexicon.
7. **Script**: if the language has its own writing system.
8. **Corpus** glosses example sentences and prioritizes confirmed analyses for later sentences. [Export a batch](/cerf/qonlang/en/corpus/#batch-examples) as one file or one file per example.
9. **Docs / Phrasebook**. Write grammar notes in Markdown, HTML or LaTeX. Create and embed missing project content directly from the embed dialog. Keep common expressions in the phrasebook.
10. **Lexicon → Export** creates an HTML, Markdown or PDF dictionary. For an Excel word list with examples, choose [Settings → Project settings → Export → Fieldwork reference sheet](/cerf/qonlang/en/settings/#field-sheet).

None of this order is enforced — you can go back to any page at any time, and everything that depends on it updates automatically.

## 5. The top bar

- The **project name** and a **Saved / Unsaved** badge, followed by the **search box** (its placeholder follows the current module, and each module keeps its own search).
- **Current language** drop-down: most pages only show data for the current language; choose **All languages** to see the whole project. New content in the Corpus, Phrasebook, Docs and similar pages belongs to the current language by default.
- Buttons for saving (**Make a copy** for an example project, see above), showing the inspector and closing the project.

### Working positions and module windows {#working-positions}

Qonlang remembers each module’s selection, sub-page, filters, search and scroll position. When you return to a module or reopen the project, you can continue from that position. Docs also keeps each document’s editing view, cursor, selection and editor scroll. These positions are stored locally for this project; they do not add data to its `.laim.json` file. Save the project as usual to keep changes to document text and other content.

Select a module on the left to return to its last working position.

On desktop, drag a module from the sidebar to a point outside the window, or right-click it and choose **Open module in new window**. The detached window contains the module, its search field and its editing controls.

Select **Dock in main window** or drag the detached module title into the main window to return directly to that module. Search, selection, cursor, scroll position and translation workbench drafts follow the view. If both windows have different drafts, you can cancel or explicitly replace the main draft. Use the workbench’s **Add to corpus** or **Update** action to save a draft into a project record.

These module windows edit the same open project, including changes that have not been saved yet. Save, project Undo and Redo work across the windows; ordinary text editing keeps its native undo behavior. Closing a module window keeps its edits in the project. Closing the main window while module windows remain leaves the project available there; closing the last window still asks how to handle unsaved content. **Close project** in the main window closes its related module windows together.

If two windows change the same field before synchronization completes, the editing window keeps its input and asks whether to **Keep my changes** or **Use latest content**. The latter discards all unsynced changes in that window. If the main window becomes unavailable, use **Export recovery copy** before closing the disconnected view. Opening module windows is a desktop feature; the web version still remembers working positions in its local browser storage.

## 6. The web version

The same code can be built into a static site with `npm run build:web`. In the browser it reads and writes local project files through the File System Access API and keeps snapshots and fonts in IndexedDB. Everything works the same, except that PDF export goes through the browser's print dialog.

</div>
