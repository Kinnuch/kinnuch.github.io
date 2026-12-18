---
layout: qonlang-guide
permalink: /cerf/qonlang/en/settings/index.html
title: Qonlang · Settings
description: The Settings page in Qonlang — application settings grouped into cards (interface, saving & startup, updates, display) and project settings (basics, languages & fonts, word splitting & gloss, paradigms), exporting as a folder, one CSV, a read-only copy or a study pack, and clearing data.
lang: en
section: settings
slug: settings
---

<div class="q-mod-head">
  <div class="q-mod-top">
    <h1 class="q-mod-title">Settings <span class="q-badge">6 Sections + Inspector</span></h1>
    <div class="q-seg">
      <button type="button" class="active" data-stage-jump="stage-settings-project">Project &amp; Exports</button>
      <button type="button" data-stage-jump="stage-settings-app">General / Analysis / Keys</button>
    </div>
    <div class="q-mod-actions">
      <button type="button" class="q-btn q-sm" data-hotspot="st-tabs">GPU / LLM / Shortcuts</button>
      <button type="button" class="q-btn q-primary q-sm" data-hotspot="stp-exp">1.4.0 Field Sheet &amp; Study Pack</button>
    </div>
  </div>
  <div class="q-mod-hint"><strong>Two-Pane Settings:</strong> Pick any setting on the left to adjust it in the right inspector with live Before / After comparison cards.</div>
</div>

<section class="q-stage" id="stage-settings-project" data-stage-title="Project Settings & 5 Full Exports (Folder, CSV, 1.4.0 Field-Survey Excel, Read-Only, Qonsona Pack)">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Project Settings & 5 Full Exports (Folder, CSV, 1.4.0 Field-Survey Excel, Read-Only, Qonsona Pack)</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="settings-project" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/settings-project.webp" alt="Project Settings & 5 Full Exports (Folder, CSV, 1.4.0 Field-Survey Excel, Read-Only, Qonsona Pack)" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>

<div class="q-doc-body" markdown="1">

# Settings

With a project open, use the six sections at the top of **Settings** to jump to **Project settings**, **General settings**, **Analysis settings**, **MCP and plugins**, **Shortcuts** or **Other settings**. You can also search in the top bar.

Choose a setting in the grouped list on the left and edit it in the inspector on the right. Where a comparison is available, **Before** shows the value when you entered Settings and **After** shows the current result. For example, try **General settings → Folder view** to compare icon and list layouts. If the inspector was closed, selecting a setting opens it temporarily. It closes again when you leave Settings.

On the start page, edit local preferences directly in the Settings panel. Open a project to change its project settings.

Under **MCP and plugins**, choose **Allow LLM access** or **Tool directory** in **MCP server**, or choose **Interface translation** or [Pronunciation audio](/cerf/qonlang/en/lexicon/#entry-audio) under **Installed plugins**. See [Connecting an MCP client](/cerf/qonlang/en/extending/#mcp-setup) and [Interface translation](/cerf/qonlang/en/extending/#ui-translate).

## Analysis settings {#analysis-settings}

In the desktop app, enable **Use an external model**, enter the complete Chat Completions endpoint, model name and any required API key, then save. Use HTTPS for a remote service. A local server may use `http://localhost:PORT/v1/chat/completions`. The app stores the key encrypted on this computer. This option is off by default.

Manual analysis sends the current sentence, word forms, and the splits and glosses of up to eight local candidates per word to your chosen service. Analysis while typing stays local. The external weight defaults to 50%. At 0% only local analysis runs. Higher weights favor the model’s segmentation suggestions. Ties keep the local choice. The model can also supply parts of speech, dependency relations and heads. Local results remain available if you cancel or the service fails.

When a supported discrete graphics adapter is detected, **GPU acceleration for segmentation** is enabled automatically. Select **Balance CPU and GPU** to compare timings across several workloads. The result shows how many candidate spans trigger GPU processing. If the CPU is faster across the tested range, analysis stays on the CPU. Cancelling a calibration keeps the previous result. You can run it again after a device or driver change.

With a project open, select a language under **Affix search order**, then check the prefixes, suffixes, infixes or circumfixes you want to try first. Use the arrows to order the selected types. A preferred split needs an attested headword, stem, stored inflected form or root after removing the affix. Confirmed analyses, explicit boundaries and exact whole-word matches still take precedence. Clear the checkboxes to restore the standard order. Each language’s choice is saved in the project.

Recommendations use the device’s logical core count, available parallelism, and total memory. The web app uses the information exposed by the browser and picks conservative values when information is missing. Each slider marks the recommendation. A red message and a confirmation dialog appear when you raise a value above it. The six limits in the table below are stored on this device and apply to the next analysis. Restore one slider or all sliders to automatic at any time.

| Setting | Effect |
|---|---|
| Segmentation beam width | Paths kept at each position. A wider beam explores more alternatives. |
| Maximum word length for splitting | Measured in Unicode code points, including combining marks. Longer words still receive whole-word lookup. |
| Maximum pieces per split | Components allowed in one automatically proposed split. |
| Guessed split candidates | Number of automatic segmentations considered. Confirmed analyses, exact homographs and their senses, and stored inflections are retained separately. |
| Virtual inflection budget | Unstored paradigm slots attempted when building the index for a language. Stored headwords, stems and inflections remain searchable. |
| Lexicon search batch | Entries scanned before the interface handles other work. Smaller batches let you scroll more often during a search. The completed search includes every match. |

## Shared account {#shared-account}

The sign-in interface is hidden in this version.

## Support development {#support-development}

Choose **Support development** on the start page to see the developer's personal WeChat payment code.

Scan the code with WeChat, then enter and confirm the amount in WeChat. Contributions support Qonlang development.

## 1. Application (stored in the data folder, per computer)

<section class="q-stage" id="stage-settings-app" data-stage-title="General, Analysis (GPU / External LLM), Shortcuts & Live Before/After Inspector">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> General, Analysis (GPU / External LLM), Shortcuts & Live Before/After Inspector</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="settings-app" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/settings-app.webp" alt="General, Analysis (GPU / External LLM), Shortcuts & Live Before/After Inspector" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>


Under **General settings → Folder view**, select **Folder view** to switch between **Icons** and **Details**. Select **Visible details** to choose tags, creation time, file size and type. The help icon beside file size explains how it is calculated. Changes apply to the open project. On the start page, they set local defaults.

In **Shortcuts**, search for a command and select it. Use the inspector to record, remove or reset a binding. Bindings are stored on this device. In ordinary lists, hold Ctrl and turn the wheel to scroll sideways. Once a range or several records are selected, Ctrl+wheel scrolls vertically so you can find more records to add.

On macOS, place the caret in a text field or document editor to use ⌘A to select all text, ⌘C to copy, ⌘X to cut, ⌘V to paste, ⌘Z to undo and ⇧⌘Z to redo. Click an entry in the lexicon to use the list’s record shortcuts for copying, cutting and pasting entries.

Filter by Assigned, Assigned by me or Unassigned, and narrow the results by context. For example, assigning F9 to Zoom out also updates the desktop menu. The document editor has separate commands for inserting a web link, inserting a project link and opening the link at the caret.

**Interface**

| Item | Description |
|---|---|
| Interface language | Nine: 中文 / 繁體中文 / English / 日本語 / 한국어 / Français / Español / Русский / العربية. Traditional Chinese is converted from Simplified automatically (Taiwan wording) and follows it; the rest are translated entry by entry. Anything not covered falls back (Traditional → Simplified, the rest → English) rather than showing a key name. With Arabic only the **text itself** runs right to left (each paragraph follows its first strong character, so Latin letters and numbers inside it stay as they are); the navigation and inspector stay where they are. Either Chinese opens the Chinese guide from the **User guide** buttons; the others open this English guide. The same goes for the changelog on the start page and the documents of the example projects, which are shown in English when the interface isn't Chinese. On first launch the interface language follows the system: one of these nine if the system language is among them, otherwise English |
| Light or dark | Follow system / Light / Dark; the theme's palette switches according to this (this item was called **Theme** before 0.12.1, renamed so it no longer clashes with the [Theme](/cerf/qonlang/en/skin/) module) |
| Default format for new documents | Choose Markdown, HTML or LaTeX for new [documents](/cerf/qonlang/en/docs/) on this device. Existing pages, imported documents and examples keep their format. |
| Show a word card when selecting text in documents | On by default. Select text with the mouse or keyboard in the editor, preview or either split pane. Turning it off closes the document card. Corpus hover cards remain available. |
| When a sentence of the day is too long | What the start page's sentence of the day does with a sentence that doesn't fit on one line: **Only pick ones that fit** (default; if none fit, they are cut short instead) / **Cut it short (between words)** (split by the project's word splitting, never in the middle of a word, followed by "…") / **Wrap onto more lines** (the card grows taller). Whether a sentence fits is measured with the real font |
| Show the "?" usage hints next to panels | The small round question marks next to modules and inspector panels, each giving a one-line explanation on hover |
| Show the guided tour every time **User guide** is clicked | Off by default: each module's tour runs automatically only once, and after that **User guide** opens this site directly; turned on, the tour runs every time. The checkbox in the dialog at the end of a tour is the same switch |

**Saving & startup**

| Item | Description |
|---|---|
| Autosave interval | In seconds; 0 turns it off. The crash-recovery snapshot every 5 seconds is independent of this |
| Backups to keep | Before each save, the previous file is copied to that project's folder under `Backups/`. The oldest backups are trimmed per project, so projects with the same name in different folders each keep their own backups |
| Reopen last project on launch | Reopen the last module and working position in that project. |
| Default project save folder | Choose the folder under General settings → Saving & startup. The first save of a new project starts there. Save As for an existing project opens its current folder first. With no preference, a new project starts in the system Documents folder. |

### Undo and redo {#undo-redo}

The top-bar **Undo** and **Redo** buttons, or their global shortcuts, restore the data and return to the module, language and object where the operation occurred. The edited field is scrolled into view and briefly highlighted, including a specific sense of an entry. Creation and deletion return to a valid selection for the restored state rather than selecting a record that no longer exists.

Continuous editing at the same location still merges over about 400 milliseconds. Changes made after switching modules, languages or objects form separate steps, with up to 60 steps retained. Editing after undo starts a new branch and removes the old redo branch. Saving keeps the history; closing, reopening or switching projects, or loading a recovery snapshot, clears it. History is not stored in the project file.

These are the application’s global commands. Native text undo inside an input or document editor still affects only that editor and does not navigate. Automatic location scrolls and highlights without forcing keyboard focus into a text field, so global undo and redo can continue normally.

**Updates**

| Item | Description |
|---|---|
| Check for new versions automatically | A few seconds after launch the app asks GitHub whether there is an update, then keeps asking every few minutes while it is open, and shows a notice at the bottom right as soon as a new version is out. After **Later**, the same version isn't shown again during this session; **Skip this version** never shows it again; the whole check can be turned off here. A regular release is only offered regular releases; a test build (a version with `-beta` in it) is offered later test builds and regular releases. For downloading and installing, see **Updates** below; to check right away, use **Check for updates now** under **About** |
| Check for new versions every … minutes | 20 minutes by default (it used to be 5; unchanged settings are moved to 20 on upgrade), 1–1440 allowed; has no effect while automatic checks are off |

**Display**

| Item | Description |
|---|---|
| Register labels on entry cards | Default: a boxed short form — the first character in Chinese (`文`, `古`), abbreviations in English (`lit.`, `arch.`); choose **Boxed full name** to write them out in full |
| Pronunciation brackets | Phonemic `/…/` (default), Phonetic `[…]`, or none; both entry cards and the lexicon's pronunciation column follow it |
| Examples shown under an entry | 3 by default; an entry lists this many, and the rest are under **See all examples** |
| Examples under an entry also show the script line and where they come from (like the corpus page) | Off by default. With it on, each example gains a line above it with the language's scripts, and its source after it (see [Lexicon · Example sentences](/cerf/qonlang/en/lexicon/#6-example-sentences)) |
| Highlight duplicate entries | Rows with identical headwords in the lexicon are shaded pale yellow; turned off, only the warning icon remains |
| Show the history row on entry cards | On by default: when the etymology can be run through the sound changes down to this entry, the card lists the form at every stage (see [Lexicon · History](/cerf/qonlang/en/lexicon/#history)); turn it off to hide that block |
| Mark paradigm-derived forms with a gear ⚙ | Distinguishes derived values from hand-entered ones on the entry card; turn it off if you don't want the mark |

Window and panel sizes (inspector width, lexicon column widths, the chosen theme) are also kept in your local preferences and restored next time. By default the inspector width **follows the window**: the main area keeps enough width for pages such as Languages and Settings (960), and the rest goes to the inspector (between 360 and 900), so the two line up exactly unless the window is very wide. Once you drag the divider, your width is used; double-click the divider to follow the window again. Widths saved by older versions switch back to following the window once when upgrading. The side panel on the start page does not change. On a first start the window size follows the screen: 1853 × 920 on a 2K screen (2560 × 1440), and the same proportions of any other screen (on a high-DPI screen it is computed in logical pixels, so it takes up the same amount of the screen), never below 900 × 600, and the whole work area if the screen is smaller. Windows saved by older versions that are smaller than the default are enlarged once.

### Updates

The notice shows this version's release notes (in Chinese when the interface is Chinese, otherwise in English), with a line below reminding you that the installer comes from GitHub, which can be slow or unreachable on some networks. Click **Download & install**:

1. The installer is downloaded inside the app; nothing happens until you click. Before the actual download starts (an incremental update first works out what to fetch), and while the downloaded file is being checked, the notice says **Verifying…**; the progress bar only appears once downloading really starts. **An installed Windows version only downloads the parts that differ from the previous version** (usually just a megabyte or two for small changes), and checks the reassembled file against the checksum on the Release. If it doesn't match, the Release lacks update information, or anything goes wrong along the way, it switches to downloading the full installer automatically — so what gets installed is always identical to the installer on the Release. This applies from the update after an installed 0.8.1 release onwards; older versions and locally built packages still download the full installer. **macOS** downloads the full zip for your chip (the native build if you are running the Intel build on Apple silicon) and checks it against the sha256 that GitHub computes for the file. How each download went is recorded in `update.log` in the data folder; Select **Cancel** during verification or download to stop. You can restart the download later.
2. Once downloaded, the current project is saved first (installing closes the app; your project files are never touched): a project that has been saved before is saved in place; a project that has never been saved asks for a location with **Save as**, and cancelling asks "This resets the update progress. Continue?" — continue to skip the install this time, or cancel to get the **Save as** dialog again;
3. Windows **installs silently and reopens automatically**, using your previous install folder and options. **macOS** unpacks the zip, checks that it is a complete new version, and after quitting replaces Qonlang in its original location with the new one and **reopens automatically** (if the replacement fails, the old app is put back; this applies from the update after 0.8.3 is installed). If Qonlang sits somewhere it can't be replaced — opened directly from the dmg or from the Downloads folder (macOS moves such apps to a read-only temporary location), or in a folder without write permission — it downloads the dmg instead and opens it, and the notice tells you to drag Qonlang into Applications to replace the old one; after that it is the same as [Getting started · Installing and launching](/cerf/qonlang/en/getting-started/#1-installing-and-launching) (including the Gatekeeper workaround). On Linux, the folder containing the downloaded package is opened.

An update check first looks at where GitHub's "latest release" page redirects to, which doesn't count against GitHub's API limit (without signing in, the API allows only 60 requests per hour per network address, which several people sharing a proxy or campus network use up quickly). Only when that version is newer does it ask the API once for the installer checksums and release notes; if the API is rate-limited or unreachable, it finds this computer's installer directly by the release's file naming (the Windows installer is then verified against the sha512 in `latest.yml`, and the notice has no release notes), and waits until the reset time GitHub gives before asking the API again. If the notice appeared before your platform's installer had been uploaded to the Release (the packages for each platform are uploaded one after the other), a later check replaces it with one you can download and install directly. A test build looks at the Release feed (`releases.atom`, which doesn't count against the API limit either) to find the newest version, so it can find test builds too.

## 2. Project (stored in the project file)

Set the prefix marks for primary and secondary stress and save additional symbols for later selection. Languages can inherit the project setting or override it.

Project settings groups basics, languages and fonts, segmentation and gloss, stress symbols, paradigms, export and clearing content.

**Basics**

| Item | Description |
|---|---|
| Project name, author, description | |
| Mark symbol | The symbol shown in front of entries marked in the [Lexicon](/cerf/qonlang/en/lexicon/); empty means `*` |

**Languages & fonts**

| Item | Description |
|---|---|
| Default language | The current language when the project is opened |
| Definition languages | Comma-separated language codes such as `zh, en`. Multilingual text — senses, dimension names, morpheme meanings and so on — is shown and falls back in this order |
| Languages to write definitions in | Which languages get an input box in multilingual fields such as definitions, translations and names, comma-separated (`zh, en`). Empty means only the current interface language; languages that already have text are always shown |
| Font for language data | A project-level font (headwords, IPA, etc.), also used by dictionary exports; empty means the default |
| Sense number suffix | In the project’s **Languages & fonts** settings, enter the text to append to each number. For example, `) ` gives `1) ` and `2) `. Leave it blank for bare numbers, or choose **Reset to default** to restore the usual numbering. |
| Text line height (multiplier) | Enter a multiple of the font size in Project settings. For example, `1.5` gives a line height of 1.5 em. Clear the field to restore the default. It applies to custom-script text, corpus and phrase text, and document reading and editing. Dictionary HTML, interlinear HTML, and single-document HTML and print/PDF also use it. |
| Entry image size | Every image is cropped to this pixel size (default 320×240); after changing it, newly imported images use the new size and existing ones are unchanged |

**Word splitting & gloss**

| Item | Description |
|---|---|
| Morpheme boundary symbols | Space-separated, `-` and `=` by default; treated as explicit boundaries when the corpus is tokenised. Adding `'` makes the apostrophe a boundary too, restoring the vowel dropped in a contraction (`t'am` = `ta` + `am`) |
| Tokenization | How corpus text is split into words: **By whitespace** (default) / **By character** (for writing without spaces, as in Chinese or Japanese) / **Custom separator** (a JS regular expression; an invalid one falls back to whitespace) |
| Symbols that count as letters | Symbols listed here are never stripped from the edges of a word as punctuation (the `'` of Arabic transliteration, for instance). Apostrophes that start or end a word in the lexicon are picked up automatically, so you rarely need to fill this in |

**Stress symbols**

Below Word splitting & gloss, choose the project’s primary, secondary and additional stress symbols. Each language can override the project symbols.

**Paradigms**

| Setting | Description |
|---|---|
| Complex mode: slots with more dimensions stand on their own | Off by default (simple mode): a slot with more dimensions (`polarity.tense.person`) that has no setup continues from the one with fewer (`polarity.tense`). Ticked, each slot stands alone and an empty one produces no form. See [Paradigms · Simple and complex mode](/cerf/qonlang/en/paradigms/#simple-mode) |
| Filter the paradigms page by the current language | Off by default. Turn it on to see language-specific and shared paradigms for the top-bar selection. With it off, set the applicable language in the paradigm inspector. |

## 3. Exporting as a folder or as one CSV

Open **Settings → Project settings → Export** to choose a folder, a single CSV, a [fieldwork reference sheet](#field-sheet), a read-only copy or a study pack. **Clear data** is a separate action.

**Export as folder** splits the project into a folder: `project.json` (metadata and settings), `languages.json`, `lexemes.json`, `morphemes.json`, `paradigms.json`, `sentences.json`, `phrasebook.json`… plus a `.txt` for each rule set and documents as `docs/*.md`, `docs/*.html` or `docs/*.tex` according to their format. The `docs.json` file retains page metadata and embedded images. Good for keeping in git and reading diffs. A folder can also be imported back into a single file.

**Export as one CSV** puts the whole project into one spreadsheet file: the first line is a format marker, followed by one table after another (each starting with a `#table,table name,Chinese name` line, followed by a line of column names). Project information, languages and phonemes, orthographies, scripts and glyphs, rule sets, parts of speech and dimensions, morphemes, entries and senses, paradigms, sentences, phrases, abbreviations and docs are all in it. Nested content is split into sub-tables whose `@parent` column points back to the `id` of the level above; column-name suffixes indicate types (`:opt` may be absent, `?` may be empty, `:num` number, `:bool` true/false, `:json` complex content), and multilingual text such as names and definitions is split into columns like `name.zh` and `name.en`; columns starting with `~` (language names, part-of-speech names) are only there for readability. Content longer than 30,000 characters (embedded fonts, images) is split into chunks in a `chunks` table at the end, so Excel doesn't truncate it.

After editing it in a spreadsheet program (changing text and adding rows both work; leave `id` empty on new rows and it is filled in automatically), pick the `.csv` in **Open project** to read it back. What you get is an unsaved project, and saving asks where to save it.

### Fieldwork reference sheet {#field-sheet}

Choose **Settings → Project settings → Export → Fieldwork reference sheet**. Click **Export Excel** in the inspector to save all languages in one `.xlsx` workbook. Both sheets have a frozen header row and filters.

- **Lexicon** has one row per entry with the language, spelling, IPA, short definition, one sentence, translation and source. The primary orthography takes precedence for IPA. The definition is a short excerpt from the first nonempty sense. Missing values are left blank.
- **Corpus** includes every sentence, translation and source, even sentences that were not selected for the lexicon.

The inspector prioritizes linked examples and confirmed analyses. It also matches whole headwords and inflected forms. Spelling alone cannot select an example for ambiguous homographs. Select **Only entries without an example** to review gaps.

Find an entry by spelling, meaning or IPA. Search the sentences, translations or sources in the same language and click a sentence to replace the example. **Leave blank** and **Restore automatic selection** are also available. Filters affect only the preview. The export includes all rows. Choices last until the project closes and do not change the lexicon or corpus.

## 4. Clear data

Clear one module in one go, ready for a fresh import or a fresh start: lexicon, morphemes, corpus, phrasebook, documents, sound-change rule sets, paradigms, parts of speech, grammatical dimensions, inspector modules, abbreviations, scripts (all languages) and entry images. The drop-down shows the current number of items; clicking the red **Clear** asks for confirmation first, and `Ctrl+Z` undoes it afterwards.

## 5. Read-only mode

**Export a read-only copy** saves an **encrypted** read-only copy of the project (the whole file is compressed and encrypted; opened in a text editor it is gibberish, and a modified file can't be opened). When someone opens that file in Qonlang, the top bar shows a **Read-only** badge, editing controls are hidden and changes are never saved. In addition:

- saving text files, exporting (lexicon / morpheme CSV, dictionaries, corpus and phrase tables, rule sets, docs, folder export, PDF) and copying results are refused, with a toast saying the content can only be viewed in the app;
- in release builds, developer tools can't be opened while a read-only project is open;
- **Save as** still works, and saves another encrypted read-only copy.

It is good for sharing your work without worrying that it gets messed up or taken wholesale. The original file is unaffected. Unencrypted read-only copies exported by older versions still open, and can't be exported either.

## 6. About

The full Qonlang logo at the top; below it a line with the current version, the latest version on the Release page (known once a background or manual check has asked; until then it says it hasn't been checked yet) and the licence (MIT); then the data folder path.

**Check for updates now** checks right away and shows the result next to the button: you have the latest version, a new version is available (the notice at the bottom right also appears, even for a skipped version), or why the check failed — GitHub can't be reached (check your network or proxy), or GitHub's request limit is used up for now (try again in a while).

**Report a problem** opens a new issue on GitHub (you need to be signed in to GitHub) with diagnostics already filled in: the version, system, interface language, data folder, the size of the open project (how many items of each kind, and the file size) and the last few errors. The diagnostics contain no project content, and your home folder in paths is replaced with `~`; you can see everything on the GitHub page before submitting, and edit or remove any of it. Please describe what went wrong and how to reproduce it, then submit. **Report a problem** is also at the top of the **Developer** panel at the bottom of the start page, and under **Help** in the menu bar.

**Copy diagnostics** copies the same diagnostics so you can paste them elsewhere.

## 7. Connection hints

Closing the blue connection hints at the top of each page is remembered in the application preferences; to show them all again, delete `dismissedHints` from `prefs.json` in the data folder (a button will come in a later version).

## 8. Exporting a study pack (for Qonsona) {#study-pack}

**Export a study pack** on the **Export** card opens a page of its own that prepares a study pack for [Qonsona](https://github.com/Kinnuch/Qonsona) (formerly Qonlang Study), the companion language-learning app: first decide how each language is taught, then export the project together with those settings as one `.qstudy.json` file.

These settings are **not written into the project file**. They are kept per project in `study-export/` in the data folder on this computer (in the browser for the web version), and changing them never marks the project as unsaved. On a new computer or after reinstalling, click **Load settings from a study pack** and pick a study pack you exported earlier; the parts that match the current project are restored.

At the top, fill in the author credit and tick the languages to export (languages that have entries are ticked by default); click **Edit** on a language to set it up in six tabs below:

| Tab | What it does |
|---|---|
| Cover | Course name (the language name when left empty) and an introduction (Markdown, previewed live), shown on this language's home page in the study app |
| Lessons | Each lesson can use a document as its text and list its new words, sentences and phrases (type to search, click a result to add it, click × to remove it); drag the handle on the left to reorder. **One lesson per document** creates a lesson for each document of this language (and each document not tied to a language), skipping documents that are already in a lesson or hidden |
| Hidden | Ticked entries, sentences, phrases and documents never appear in the study app — drafts, placeholders, words you would rather keep private. **Tick placeholder entries** ticks every entry that contains no letters (already ticked the first time the page opens) |
| Levels | The study app sorts words into 5 levels by frequency; to pin a word to a level, add it here and pick the level |
| Display | The orthography and script learners see by default, and whether IPA is shown; learners can still switch these themselves |
| Recordings | Entries, phrases and sentences are listed separately; each row can be recorded with the microphone or given an audio file (webm, ogg, mp3, wav, m4a, flac). **Import recordings in bulk** takes many files at once: a file matches when its name (without the extension) equals a headword, a phrase or a sentence. The study app plays your recording first and reads the IPA aloud when there is none |

Items that are not in any lesson still show up in the study app's word list and reviews. Entries, sentences and documents deleted from the project are dropped from lessons, hidden items, levels and recordings the next time this page opens.

A study pack is a JSON file: it starts with `"format": "qonlang-study-pack"`, `version`, the export time and the Qonlang version; `study` holds the settings above (recordings embedded as data URLs) and `project` is the complete project, the same as in a project file. **Open project** in Qonlang does not accept study packs; keep editing the original project file. Study packs cannot be exported from a read-only copy.

</div>
