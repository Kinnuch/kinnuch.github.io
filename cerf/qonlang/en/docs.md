---
layout: qonlang-guide
permalink: /cerf/qonlang/en/docs/index.html
title: Qonlang · Docs
description: Markdown, HTML and LaTeX documents in Qonlang, with inline creation, embedded records, split preview and export.
lang: en
section: docs
slug: docs
---

<div class="q-mod-head">
  <div class="q-mod-top">
    <h1 class="q-mod-title">Docs <span class="q-badge q-badge-accent">Markdown · HTML · LaTeX</span></h1>
    <div class="q-seg">
      <button type="button" class="active" data-stage-jump="stage-docs-split">Visual / Split &amp; Templates</button>
      <button type="button" data-stage-jump="stage-docs-latex">1.4.0 LaTeX &amp; ZIP</button>
    </div>
    <div class="q-mod-actions">
      <button type="button" class="q-btn q-sm" data-hotspot="dc-tools">17 Tools &amp; Inline Create</button>
      <button type="button" class="q-btn q-primary q-sm" data-hotspot="dc-insp">6 Templates &amp; Export</button>
    </div>
  </div>
  <div class="q-mod-hint"><strong>Grammar &amp; Paper Studio:</strong> New in 1.4.0—inline Create &amp; Embed for all 11 record types plus native LaTeX editing, safe split preview, and Overleaf ZIP export!</div>
</div>

<section class="q-stage" id="stage-docs-split" data-stage-title="View 1 · Visual Split Editing, 17-Tool Bar, Folders & Classic Book Template">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> View 1 · Visual Split Editing, 17-Tool Bar, Folders & Classic Book Template</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="docs-split" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/docs-split.webp" alt="View 1 · Visual Split Editing, 17-Tool Bar, Folders & Classic Book Template" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>

<div class="q-doc-body" markdown="1">

# Docs

The Docs page holds **Markdown, HTML or LaTeX pages inside the project**: grammar notes, cultural background, translation notes, a coining log. Lexicanter's Docs and Inflections tables become Markdown pages here after import.

### Project-wide folders {#shared-folders}

**Project-wide folders**: Corpus, Phrasebook and Docs now share one nested folder tree. Creating, renaming or moving a folder on one page updates the same directory on the other two. Existing corpus and document folders retain their contents and hierarchy; unassigned records appear in `Default`. Conflicting legacy folder names receive a number rather than being merged. Moving a record does not change its language.

In Corpus, Phrasebook or Docs, click **Root directory** in the path to browse folders in the right inspector. The small triangle immediately to its left opens or closes the entire sidebar. The sidebar starts closed. Select a folder to see its contents. Open a sentence, phrase or document to go to its page. Switch between **Icons** and **Details**, then go to **Settings → General settings → Folder view** and choose **Visible details** to select tags, creation date, file size and type in the inspector. Size estimates the UTF-8 record data, excluding separate attachments and disk allocation. Older records without a creation date show “—”. The batch toolbar stays directly below the inspector title as you scroll.

**Drag to open.** In **Docs**, drag a single document from the folder view in the right inspector to the main area on its left. Release when **Drop to open** appears. This works with the sidebar closed and preserves the record’s folder and order. Drop on a folder in the tree to move the record instead. Dragging several selected records still moves them together.

The four filter buttons beside **Icons** and **Details** show **All**, **Corpus**, **Phrasebook** or **Docs**. The default is **All**. Folder counts and sizes in this view follow the filter. All folders remain available, including empty ones.

Open **Folders** in the inspector to browse while keeping the current page in the center. Choose **Page** to edit its details. In the left sidebar, **Recently opened** lists the last 32 pages you visited on this device. Expand **Tags** to find pages across folders. Each page appears under all its tags, or under **Untagged** if it has none. The sidebar shows each page’s tags beside its title.

**Root directory** and `Default` are distinct. The root view lists `Default` alongside top-level folders; open `Default` to see unassigned records. `Default` is not the parent of other top-level folders. Folder counts include sentences, phrases and documents in that folder and every descendant; the root count covers the whole project. Tree arrows expand or collapse a branch without changing its count. Breadcrumbs start at Root directory and let you return through the hierarchy.

`Default` cannot contain folders. Create, move or paste folders in Root directory, or drag them onto its root icon. Records can still be dropped into `Default`. Pasting records without folders at the root opens `Default` to show where they landed.

**Select several items in the inspector.** Click checkboxes, Ctrl-click (⌘-click on macOS) to toggle individual items, or Shift-click to select a range. Drag from empty space with the left mouse button to draw a selection rectangle. Drag toward an edge to scroll. Ctrl/⌘+A selects all items at this level under the current filter, including those below the viewport. Esc clears the selection. The built-in `Default` folder cannot be selected.

Right-click the selection or use the toolbar above it to copy, cut, paste, move, export or delete. You can select folders, sentences, phrases and documents together. Moving or deleting a batch can be undone in one step. Deleting a folder moves unselected contents up one level. Only records you explicitly select are deleted.

Choose **Export selected** to save one JSON file or **Separate files**. Folder exports include the full subtree, regardless of the current filter. Separate files go into a new directory with an `index.json` listing. Sentences and phrases use CSV and JSON. Each page has an HTML file. Markdown pages also include their source and any associated CSS. LaTeX pages include the .tex source. For separate interlinear exports, see [Corpus](/cerf/qonlang/en/corpus/). A mixed JSON export is a directory snapshot. JSON containing only sentences or only phrases uses the corresponding module’s import format.

Copy, cut and paste follow the focused area. Record clipboard operations stay within the open project session. To paste after reopening a project or restarting the app, copy the items again. Text selection and editing work as usual. Read-only projects cannot change records.

## 1. Layout

The left column lists pages in nested folders (the current language's pages plus pages for the whole project), and the middle is the editor, with three views: **Edit**, **Split** (editor on the left, preview on the right) and **Preview**. Doc pages open in Preview by default, and a new page opens straight in Edit. The top-bar search finds titles or content across folders and shows each result's directory. The inspector sets the title, language, folder, tags and export. Enter document tags here to show them in the shared directory’s Details view.

When space is tight, the import button may show only its icon. Hover over it to see its name. The button for creating a page stays on the toolbar.

### Visual and Source modes {#editing-modes}

For Markdown and HTML, in **Visual**, select text and use the toolbar to see the result in place. Choose **Source** to edit the markup. Both modes use the same document and preserve its Markdown or HTML format. The editor starts in Visual mode and remembers your choice.

- **Headings and paragraphs**. Choose one of six heading levels, bulleted or numbered lists, or a code block. Select text to change its weight, style, font, size, color or highlight.
- **Tables**. Move over the grid and click to choose a size, or type the dimensions. The row count includes the header. Headers and borders start enabled. A table can have up to 500 rows, 100 columns and 10,000 cells in total. Place the caret in a cell or select a rectangle, then choose the table icon to align text, toggle borders, insert or remove rows and columns, or merge and split cells. Merging cannot cross the header boundary or cut through an existing merged cell.
- **Images and formulas**. Choose a PNG, JPEG, GIF or WebP file up to 8 MB. The image is stored in the project. For math, enter a TeX expression such as `x^2 + y^2`, check the preview and confirm. Formulas render offline.
- **Links and embeds**. Use the chain icon for project or web links. Embed can display an entire sentence in the document. Hover over an embedded lexeme or morpheme to see its card. After opening a record from the preview, use **Back** to return to the same reading position.

Use [Theme → Document toolbar](/cerf/qonlang/en/skin/#document-toolbar) to reorder or hide buttons. The inspector button in the top right keeps the same open or closed state across modules.

In split view, scroll the preview to the passage you want to consult. It keeps its position as you edit the source on the left. Links in the preview inherit the surrounding heading or paragraph’s font, size and weight.


In Edit, Preview or either side of Split view, drag across a word or extend the selection with Shift and the arrow keys to open its word card. The text stays selected for copying. When a word occurs more than once in a sentence, lookup uses the confirmed analysis at the selected position. Select an entire multiword dictionary entry to look it up. Selecting unrelated words or a passage across paragraphs leaves an ordinary copy selection. Select the full label of a project link to an entry or morpheme to see its target, or click once to follow it. Lookup is on by default. Turn off **Show a word card when selecting text in documents** in **Settings → General settings** to disable it. Corpus keeps its hover cards.

**Add a missing word from its card.** Select `zùrava` in the text or hover over an unresolved `[[zùrava]]` link. On the missing-word card, click **Add “zùrava” to the lexicon**. Check the prefilled headword and language, add a part of speech, IPA or definition as needed, then click **Add entry**. The new card opens in place and your text and selection stay intact. Cancel to discard the draft, or undo after adding it. Read-only projects hide the add button.

Legacy pages and pages without a directory appear in **Default**. **New folder** creates a subfolder in the current directory. A folder's menu creates children, renames, moves or deletes it. Drag documents into a folder or choose their destination in the inspector; drag folders into another folder or use their Move command. A folder cannot move into itself or its descendants. The tree is shared by the project: language filtering changes which documents are shown, without changing their folder membership. Deleting a folder promotes its immediate documents and subfolders to its parent (top-level documents return to Default), preserving every document ID and body. Conflicting promoted folder names receive a number; **Undo** in the notification restores the original names and locations.

Project links, command-palette results and corpus backlinks reveal a document's actual folder and show its actual path. **Back** restores the previous folder, document and reading view.

Choose **Import documents** immediately to the left of **New page**. Select one or more UTF-8 Markdown, HTML or LaTeX (`.tex` or `.latex`) files. You can select linked CSS files in the same batch. Review the pages in the inspector, uncheck any to skip and confirm. Imported pages use the current directory and language. Links between files in the same import can point to another page or an anchor. When you select multiple files, a progress bar shows the number processed, including CSS files and unreadable files. Canceling discards the entire preview batch. The project changes only when you confirm.

To reopen HTML exported by Qonlang 1.3.0 or later, select the original exported file. The importer restores page CSS, classes, anchors, relative links and supported embedded fonts. Links to project records work when their targets exist in the destination project. If you already imported a file with incorrect formatting in 1.3.0, import the original HTML again and compare the two pages before removing the old copy.

In **Edit** or **Split**, choose **Embed** and search the project. Lexemes and morphemes link to their records. Sentences and phrases show their content in place. A sound change can show a particular rule, or the forms before and after a test word passes through it. Other targets include languages, phonemes, orthographies, scripts, paradigms and documents. Select a reference in the preview to open its source.

**If a search has no matches**, select the create action below the results. The form starts with your search term. For an entry, choose the language and part of speech and enter the pronunciation and definition. Creating and embedding places a reference at the original cursor or selection. Cancel leaves the project unchanged. One undo removes both the new record and its reference. This works with entries, morphemes, languages, phonemes, orthographies, rule sets, paradigms, scripts, sentences, phrases and documents.

Choose **Superscript** or **Subscript** to change the selected text or to keep typing in that mode. Choose the active button again to return to the baseline. Switching between them changes the mode directly. The toolbar writes `x^2^` and `H~2~O` in Markdown, and `x<sup>2</sup>` and `H<sub>2</sub>O` in HTML.

Set each page's **Body format** in the inspector. Markdown remains the default. **Settings → General settings → Interface → Default format for new documents** can select HTML or LaTeX for future pages created in Documents on this device; existing, imported and example documents are unaffected. Changing a page's format changes its interpretation without rewriting its source; changing back restores the original interpretation.

## 2. Supported syntax

### LaTeX source and split preview {#latex}

<section class="q-stage" id="stage-docs-latex" data-stage-title="View 2 · 1.4.0 LaTeX Source, KaTeX Split Preview & Overleaf ZIP Export">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> View 2 · 1.4.0 LaTeX Source, KaTeX Split Preview & Overleaf ZIP Export</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="docs-latex" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/docs-latex.webp" alt="View 2 · 1.4.0 LaTeX Source, KaTeX Split Preview & Overleaf ZIP Export" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>


Set **Body format** to **LaTeX**. Edit the source on the left and check the preview on the right. Paste a full document or enter a fragment and choose **Document template** to add a preamble and document environment. The visual editor remains available for Markdown and HTML. Changing formats preserves the source.

The toolbar inserts native commands such as `\textbf{…}`, `\section`, `itemize`, `enumerate` and `tabular`. For simple rectangular tables, change column alignment, toggle borders and add or remove rows and columns. Edit complex tables with merged cells in source.

```tex
\section{Word list}\label{words}
\textbf{Spelling} and meaning. Try $x_1+x_2=y$.
\footnote{This note appears at the end.}
```

The local preview supports common formatting commands, math, lists, tables, links, images, footnotes and margin notes. It does not execute arbitrary packages or external commands. Unrecognized commands stay in the source. Page CSS applies to the local preview, HTML and printing. Check pagination and advanced typesetting with XeLaTeX.

When importing, select the main `.tex` file together with its PNG or JPEG images. Qonlang only reads files you select. **Export LaTeX project (ZIP)** includes `main.tex` and its images. Upload the ZIP to Overleaf, choose XeLaTeX and ensure that all required fonts and packages are available.

In both **Visual** and **Source**, the toolbar follows the page’s **Body format**. A new Markdown table uses pipes (`|`). An HTML table uses `<table>`, `<tr>` and cells. Opening an older page does not rewrite its source. Existing HTML tables in Markdown pages can still be previewed.

The following examples apply to Markdown pages.

| Syntax | How to write it |
|---|---|
| Headings | `#` to `######` |
| Lists | `- item`, `1. item` |
| Quotes | `> text` |
| Code blocks | Surrounded by three backticks |
| Tables | `\| a \| b \|`, with `\| --- \| --- \|` on the second line |
| Bold / italic / strikethrough / inline code | `**x**`, `*x*`, `~~x~~`, `` `x` `` |
| Links | `[text](https://…)`, opened in the external browser |
| Horizontal rule | `---` |
| **Project links** | `[[name]]`, `[[prefix:name]]`, `[[prefix:name#sub]]`, each of which can end with `\|displayed text`. See below |

### Markdown tables {#markdown-tables}

If a table disappeared in Preview in version 1.3.1, check **Source** first. If its rows are still there, open the page in 1.3.2 or later and switch to **Preview**. You can scroll through the full table without retyping it.

For a two-column table, paste the following into **Source** and choose **Split** or **Preview**. The first and last pipes on each line are optional when a separator row follows the header.

```text
Column | Example
:--- | ---:
A | 1
B | 2
```

In Markdown, alignment applies to the whole column. Use `:---` for left, `:---:` for center and `---:` for right. To show a literal pipe inside a cell, type `\|`. Leave a blank line between a table and the next paragraph or table. HTML lets you align individual cells.

**Qonlang extensions.** The toolbar uses `[text]{style="color:#087d74"}` for text styling and `$x^2$` for math. It stores images as `![description](data:…)` and uses double brackets for project links and embeds. Turning off the header or borders adds an attribute line such as `{: .no-header .no-border }` below the table. A merged cell can look like `[A]{colspan=2}`, with the covered cell left empty.

Other Markdown readers may display some extensions as plain text. Export HTML or PDF when you want to share the formatted page.

### Page style {#page-style}

In the page inspector, choose **Page style** to preview Classic book, Research paper, Ruled notebook, Technical manual, Modern magazine or Night reading on the current page. Select **Apply** to save it. The original CSS remains available. Choose **No template** to restore it, or use the code button to convert the template to editable CSS. Once converted, the CSS is part of your custom styles.

Enter styles in the **Custom CSS** field in the inspector. Use `body`, element names, classes and IDs, for example `body { font-size: 18px; line-height: 1.7 }`. Visual mode, the preview, HTML and PDF use the page styles. On HTML pages the toolbar uses HTML tags, including `<span style="…">`, `<img>`, `<a href="…">`, `<span data-qon-formula="…">` and `<a data-qon-inline="…">` for project links and embeds. Scripts, forms, embedded pages and remote assets are excluded. Ordinary web links open only on a click.

### Headings and bookmarks {#document-targets}

Select the text readers should click and choose **Link to a heading or bookmark**. Keep **This document** as the destination or choose another document. Search for a heading, select it and confirm. Folder and language help distinguish documents with the same title. Repeated headings show their individual addresses. If you leave the link text blank, Qonlang uses the destination name.

To point inside a paragraph, place the caret there and choose **Insert bookmark**. Give it a unique name such as `document-targets`. Go back to the starting passage and link to that bookmark. A named bookmark also gives you a fixed address if you plan to rename a heading.

Click link text in Preview, Visual or Source mode to follow it. To edit the label, hold Alt (Option on Mac) and click, or drag to select text. Clicking an address or tag attribute in Source mode just positions the caret. You can also place the caret inside a link and press Alt + Enter to open it. **Back** returns to the passage you were reading. When switching between Edit, Split and Preview, Qonlang tries to keep the same passage in view.

In Markdown, `[]{#document-targets}` creates a bookmark and `[See example](#document-targets)` links to it. A heading can also end in `{#document-targets}`. HTML supports `<h2 id="document-targets">Example</h2>` and `<a href="#document-targets">See example</a>`. Cross-document links store a document ID and require a project that contains the destination.

### Footnotes and sidenotes {#document-notes}

Place the caret after the passage, choose **Footnote** or **Sidenote**, enter your explanation and confirm. In Preview, click a footnote number to go to the end of the document, then click the return arrow to go back to the passage. Sidenotes appear beside the text and flow with it in narrow windows. In Visual mode, raised footnote labels and sidenote labels with a colored edge identify the note type even when their numbers match. Hover over a marker or use Tab to focus it and read the note. Press Escape to close the preview. Click the marker or press Enter to edit or delete the note.

In Markdown, use `[^1]` in the text and put `[^1]: Further explanation` on its own line. For a sidenote, use `[^side-1]` and `[^side-1]: Note in the margin`. Match each reference to its definition. On HTML pages, the toolbar writes inline elements with `data-qon-note` and `data-note-id` attributes.

### Project scripts in documents {#document-scripts}

Select a passage and choose **Font**. The top of the list shows the project's scripts and their languages. Select a script to apply the same mapping rules as the lexicon, including extra rules before automatic glyph mapping. When several scripts share a font, select the script by name. For older documents that specify only a typeface, Qonlang prefers a unique match in the current language.

Source mode keeps the original spelling. You can edit that spelling directly in Visual mode. The mapped text returns when you leave the editing area. Code and formulas stay unchanged. Copying text gives you the original spelling. An HTML export keeps both the displayed glyphs and the original spelling for re-import.

### Project links {#links}

The **Insert link** picker stores the record ID, so the link survives a rename. Older and handwritten links use names and prefer the document language. If several records match, choose the intended record again with **Insert link**.

Without a prefix a name is looked up as a **lexeme** first, as before (so existing pages keep working), then as a morpheme, doc page, phrase, sentence, language, paradigm, rule set and script. With a prefix only that kind is searched:

| Written as | Links to |
|---|---|
| `[[kaso]]` | a lexicon entry |
| `[[morpheme:-lAr]]` | a morpheme (the affix hyphens are optional) |
| `[[language:Merun]]` | a language (name or abbreviation) |
| `[[soundchange:Proto → Aelith]]`, `[[soundchange:Proto → Aelith#Modern]]` | a rule set; after `#`, one of its stages |
| `[[paradigm:Noun]]`, `[[paradigm:Noun#singular.locative]]` | a paradigm; after `#`, one of its slots (the slot name, its gloss abbreviation, or the values in the other interface language) |
| `[[script:Aelith runes]]` | one writing system |
| `[[sentence:…]]`, `[[phrase:…]]` | a corpus sentence, a phrasebook entry |
| `[[doc:Grammar sketch]]` | another doc page |

Prefixes are accepted **in both languages** (`[[语素:-lAr]]` is the same as `[[morpheme:-lAr]]`), case, spaces and hyphens don't matter, and a full-width colon works too — so a page written in the Chinese interface still works in the English one.

Clicking jumps to that module and highlights the entry. A link that resolves to nothing is drawn with a dashed underline, and hovering it says which kind was not found (when the name matches but the part after `#` doesn't, it still links to the parent).

Click the chain icon, choose **Project link**, select a kind, search for the name and press Enter. Rule sets list their stages and paradigms list their slots alongside.

Sentence links prefer the document's language. When multiple identical sentences remain at the same level, no arbitrary target is chosen; set the document's language correctly. **Documents mentioning this sentence** in the corpus inspector links back to the document and scrolls to and highlights the mention in Preview. Multiple documents have separate titles and language labels. Plain text is listed as **Complete sentence** when a full paragraph, paired quotation marks or an HTML `<q>` element contains the exact original: at least eight characters, with word spacing, final sentence punctuation or a sufficiently long Han-script sentence. For example, `We use “ilenler kasoda jatdu.” here` and HTML `<p>We use <q>ilenler kasoda jatdu.</q> here</p>` both match the complete quoted sentence. Curly or straight quotation marks, Japanese corner quotation marks and `«…»` are supported. Short words, code, HTML attributes and merely similar substrings are excluded. Use `[[sentence:original text]]` for a reliable explicit link, including short sentences.

## 3. Export

- **Markdown**: the title as a level-one heading; Markdown content is kept as written and HTML content is converted by its basic structure.
- **HTML** exports the formatted body, embedded content and scoped CSS. Scripts and automatically loaded remote resources are excluded.
- **PDF**: A4; the desktop app writes the file directly, the web version goes through the print dialog.
- **LaTeX** preserves complete documents or adds a preamble and document environment to fragments. Referenced images are included in a ZIP. Markdown and HTML can also be exported with basic LaTeX formatting.

Single-document HTML and print/PDF use the project’s **Text line height (multiplier)**. Markdown and source-file exports retain the document text.

**Settings → Project settings → Export → Export as folder** writes document source as `docs/<title>.md`, `.html` or `.tex`. `docs.json` preserves IDs, languages, formats and folder memberships; `project.json` preserves the folder tree. Logical folders are stored in this metadata while source files retain their existing naming under `docs/`. Older folders containing only `docs/*.md` are restored as project-wide documents in Default. Folder HTML files contain editable original source; safe filtering is applied when previewing or exporting HTML/PDF in the app.

## 4. Connections to other modules

- `[[…]]` jumps to the lexicon, morphemes, languages, sound changes, paradigms, scripts, the corpus, the phrasebook or another doc page.
- Sentence backlinks also work from the translation workbench; **Back** restores its draft. A document link to a sentence reveals that sentence instead of leaving a previous workbench or import panel in front of it.
- The command palette finds pages by title or content.
- The Theme's "corpus translation" font slot is also used for the body text of the preview.

### Finding and editing documents with MCP {#mcp-document-tools}

See [MCP tools](/cerf/qonlang/en/extending/#mcp-tools) for setup and write confirmations. Search titles or body text with `list_documents`, then pass the selected record’s `id` to `get_document`. Check the language and folder if titles repeat. Use `add_document` to create a page and `update_document` to change its title, tags or other fields. Both take the fields in `data`. Updates and deletions (`delete_document`) also require `id`. The `markdown` field holds the source for all three formats. Set `format` to `markdown`, `html` or `latex`.

**To change one passage**, first use `inspect_document` to read the source or find the exact text. This example creates a page and changes “Draft” to “Final” on the first line. Each object supplies the `params` for a separate MCP `tools/call` request. Run them in order. Replace `doc-1` with the ID returned on creation and use the actual `revision`, `start` and `end` from the search result.

```json
[
  {"name":"add_document","arguments":{"data":{"title":"Grammar notes","format":"markdown","markdown":"# Draft\n\nText."}}},
  {"name":"inspect_document","arguments":{"docId":"doc-1","section":"matches","query":"Draft"}},
  {"name":"edit_document_range","arguments":{"docId":"doc-1","revision":"markdown-14-782344688","start":2,"end":7,"expectedText":"Draft","replacement":"Final"}}
]
```

Positions count UTF-16 code units in the source, starting at zero. The range includes `start` and excludes `end`. Use equal positions to insert text or an empty `replacement` to delete the range. If several passages match, check the surrounding text before editing. Each local edit requires the **document revision** returned by `inspect_document` or the last local edit. If the body has changed, look up the positions and revision again.

- **Check formatting.** Set `section` to `paragraphs` in `inspect_document` to read visible paragraphs. Pass `docId` and temporary `source` to `preview_document` to see sanitized HTML without changing the project. For long pages, continue reading the source or preview at `nextStart`.
- **Insert a reference.** Find the target by kind with `list_document_targets` and pass its ID as `targetId` to `insert_document_reference`. Inspect `section: "references"` to check links and missing targets.
- **Add bookmarks and notes.** Inspect `section: "anchors"` for headings and bookmarks or `section: "notes"` for notes. Use `insert_document_anchor` to add a bookmark or link and `edit_document_note` to add, change or remove a footnote or sidenote. Insertions take `docId`, `revision` and a source `position`. When editing or removing a note, use `noteId` in place of the position.

</div>
