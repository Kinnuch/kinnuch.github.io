---
layout: qonlang-guide
permalink: /cerf/qonlang/en/extending/index.html
title: Qonlang · Plugins and MCP
description: The ways Qonlang opens up — plugins (inspector panels, pages, commands, import/export, paradigm generators), the built-in Interface translation plugin, and the MCP server that lets Claude, Cursor and other LLM clients search your lexicon, run sound changes and, once you confirm, change the project.
lang: en
section: extending
slug: extending
---

<div class="q-mod-head">
  <div class="q-mod-top">
    <h1 class="q-mod-title">Plugins &amp; MCP <span class="q-badge q-badge-accent">128 MCP Tools</span></h1>
    <div class="q-mod-actions">
      <button type="button" class="q-btn q-sm" data-hotspot="ex-plug">UI Translate &amp; 1.4.0 Voice Support</button>
      <button type="button" class="q-btn q-primary q-sm" data-hotspot="ex-mcp">Connect Claude / Cursor (MCP)</button>
    </div>
  </div>
  <div class="q-mod-hint"><strong>Extensions &amp; AI Hub:</strong> Toggle built-in Interface Translation and Voice Support, install custom ES-module JS plugins, or connect Claude/Cursor via 128 audited local MCP tools!</div>
</div>

<section class="q-stage" id="stage-extending-plugins" data-stage-title="Settings → MCP & Plugins: Local 128-Tool MCP Server & Built-In Plugins">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Settings → MCP & Plugins: Local 128-Tool MCP Server & Built-In Plugins</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="extending-plugins" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/extending-plugins.webp" alt="Settings → MCP & Plugins: Local 128-Tool MCP Server & Built-In Plugins" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>

<div class="q-doc-body" markdown="1">

# Plugins and MCP

Qonlang includes **Interface translation** and **Pronunciation audio**. Both start off. Enable them in **Settings → MCP and plugins**. The desktop app also supports external JavaScript plugins and MCP clients.

## 1. Plugins {#plugins}

### Installing one {#install}

Plugins live in one fixed folder, one folder each:

```
<plugins folder>/
  my-plugin/
    plugin.json     ← what the plugin is
    index.js        ← the entry point, an ES module
```

Go to **Settings → MCP and plugins**, choose **Installed plugins** and click **Open plugins folder** in the inspector. On Windows the folder is usually `%APPDATA%\Qonlang\plugins`. Add the plugin folder, return here and click **Reload**. Select a plugin in the list to enable or disable it in the inspector. Disabling it also removes its panels, commands, import and export options, and generators.

> **Plugins run with the same privileges as Qonlang.** A plugin can read and write your project and do anything the app itself can. Read the code before installing someone else's — the same care you'd take with a browser extension.

`plugin.json`:

| Field | Meaning |
|---|---|
| `id` | Unique id (lowercase letters, digits, hyphens); the folder name is used if it's missing |
| `name` | The name shown in Settings |
| `version` `description` `author` | Optional, all shown in Settings |
| `main` | Entry file, `index.js` by default |

`index.js` can be written either way: default-export an object with `activate(qonlang)`, or just use the global `window.qonlang`.

```js
export default {
  activate(qonlang) {
    qonlang.ui.toast('plugin loaded')
  },
  deactivate() {
    // called when the plugin is turned off; usually not needed
  }
}
```

### The five extension points {#extension-points}

**① Inspector panel**: adds a block to the inspector on the right. `sections` limits it to certain modules (leave it out for everywhere); `render` hands you a DOM element to draw into and re-runs when the context (project, current language, current module, selected entry) changes. Return a function to clean up.

```js
qonlang.ui.addView({
  id: 'stats',
  title: 'Word length',
  sections: ['lexicon'],
  render(el, ctx) {
    const words = ctx.project.lexemes.filter((l) => l.languageId === ctx.languageId)
    el.textContent = `${words.length} entries`
  }
})
```

**② Page**: with `where: 'page'` it becomes a page of its own in the left-hand nav; `icon` is the single character shown there.

**③ Command**: registered into the `Ctrl+K` palette, found by searching its title.

```js
qonlang.commands.register({ id: 'count', title: 'Count entries', run() { … } })
```

**④ Import / export format**: appears in the Import and Export menus on the Lexicon page. An import asks the user for a file (filtered by `extensions`) and hands you the text; an export takes the string you return to the save dialog.

```js
qonlang.io.registerExporter({ id: 'tsv', name: 'Export TSV', extension: '.tsv', run: (ctx) => '…' })
qonlang.io.registerImporter({ id: 'tsv', name: 'Import TSV', extensions: ['.tsv'], run(text, ctx) { … } })
```

**⑤ Paradigm generator**: the slot generators in [Paradigms](/cerf/qonlang/en/paradigms/) gain a **Plugin** option, and your function produces the form for that cell. You get the project, the entry, the cell's values and the stem.

```js
qonlang.rules.registerGenerator({ id: 'reverse', name: 'Backwards', run: (ctx) => [...ctx.stem].reverse().join('') })
```

### The API {#api}

| Call | What it does |
|---|---|
| `qonlang.apiVersion` | Version of this API; it goes up when things are added |
| `qonlang.project` | The open project (`null` when none is open) |
| `qonlang.languageId` | The current language from the top bar |
| `qonlang.edit(fn)` | Change the project inside the callback; the change lands on the undo stack and marks the project unsaved |
| `qonlang.save()` | Save the project |
| `qonlang.lexicon.search(query, {languageId, limit})` | Find entries with the [search syntax](/cerf/qonlang/en/#common-conventions) from the top bar |
| `qonlang.lexicon.get(id)` / `.add({lemma, definition})` | Read one / add one |
| `qonlang.lexicon.forms(lexeme)` | Every form this entry's paradigms produce (computed, not written back) |
| `qonlang.sounds.run(words, {ruleSetName, from, to})` | Run a [sound-change](/cerf/qonlang/en/sound-changes/) set and get the form at each stage |
| `qonlang.corpus.analyze(text)` / `.add(text, {translation})` | Analyse a sentence / add one to the corpus |
| `qonlang.ui.toast(msg)` `.error(msg)` `.go(section)` | Notify, report an error, switch module |
| `qonlang.util.newId()` | Make an id |

`docs/plugin-example/` in the repository is a complete example using all five extension points; copy it into the plugins folder and it runs.

### Pronunciation audio {#pronunciation-audio}

Under **Installed plugins**, choose **Pronunciation audio** and enable it in the inspector. Attach your own recordings in the lexicon editor and click the speaker next to the pronunciation to listen. The plugin plays attached files and does not synthesize speech from IPA. See [Entry recordings](/cerf/qonlang/en/lexicon/#entry-audio) for formats and sharing details.

## 2. Interface translation (built in) {#ui-translate}

The built-in **Interface translation** plugin lists every string in the interface so you can translate it into your own language — the result becomes an interface language of its own, alongside the nine that come with the app.

This plugin is off by default. Go to **Settings → MCP and plugins**, select **Interface translation** under **Installed plugins** and enable it in the inspector. **Interface translation** appears in the navigation bar. Clear the checkbox to hide it.

### Starting a translation {#ui-new}

The inspector shows the creation form when you first open the page. To add another language, click **New translation**. Fill in the fields below, check the wordmark preview and click **New**.

| Item | Description |
|---|---|
| Language name | The name shown in the language menu |
| Base language | Untranslated strings show in this language (a key name is never shown), and it is the default source text while you translate |
| Written in | **Latin letters** use the app's own font; **my own script** needs a font installed in the [font library](/cerf/qonlang/en/skin/#6-font-library), and the whole interface is then shown in it |
| Written right to left | Like Arabic: only the text runs right to left, the navigation and inspector stay where they are |
| App name wordmark | What replaces the "Qonlang / 千语集" lettering at the top left of the start page and in Settings → Other settings → About: some text (shown in this translation's font), or click **Use an image…** for a picture (under 300 KB). The QL icon on the left stays; leave it empty for the built-in wordmark |

Select a language at the top and click **Settings** beside it. In the inspector you can change the name, font, writing direction and wordmark, then compare the result with the original appearance.

### Translating {#ui-edit}

Choose a module on the left, then select a string. Each group shows your progress. Use the arrows below the list to browse up to 100 strings per page. In the inspector, read the source and enter your translation. **Before** shows the previous translation or the base-language text if none existed. **After** updates as you type. The arrows at the top of the inspector move between strings.

- Choose a reference language in **Source text in**. This leaves the base language unchanged.
- Select **Only untranslated** to focus on the remaining strings. The current string stays visible while you type, until you select another string or change the filter.
- The search box covers **keys, source text and translations** at once.
- Placeholders such as `{n}` and `{name}` **must stay in the translation** — a yellow note appears when one goes missing, because the app replaces them with real numbers and names.
- Translations save as you type; if you are using this language at the moment, the interface changes straight away.
- After an update, select **Only changed source text** to review strings marked **Source changed**. Select a string to see the previous source in the inspector. Editing the translation clears the mark. If it is still correct, click **Still fine**. Translations made before 0.12.3 have no recorded source and are never marked.

### Using it and sharing it {#ui-use}

- Select your language and click **Settings** beside it. Click **Use it** in the inspector to switch languages. You can switch back from the language menu.
- **Export**: writes a `.qonlang-ui.json` you can send to somebody else, who imports it with **Import**.
- Translations live in your **local preferences**, not in a project file — export a copy before reinstalling.

## 3. MCP {#mcp}

MCP (Model Context Protocol) is the common protocol LLM clients use to reach outside tools. Qonlang has an MCP server built in: **turn it on and clients such as Claude or Cursor can search your lexicon, run your sound changes, read paradigm derivations, and — once you say yes — change the project**.

### Turning it on {#mcp-setup}

In the desktop app, go to **Settings → MCP and plugins**. Under **MCP server**, select **Allow LLM access** and tick the checkbox in the inspector.

- The server listens only on **127.0.0.1**. Select **Port** to change the default of 7421. Use 0 to pick a free port automatically.
- Qonlang generates a token. Requests without it receive a 401 response. Share it only with trusted clients.
- Once the server starts, select **In your client, use** under **MCP server**, then click **Copy address and token** in the inspector to copy the client configuration.

On the client side it looks like this (Claude Desktop, Claude Code and Cursor all take this HTTP form):

```json
{
  "mcpServers": {
    "qonlang": {
      "type": "http",
      "url": "http://127.0.0.1:7421/mcp",
      "headers": { "Authorization": "Bearer <your token>" }
    }
  }
}
```

Tools work with the open project. Switching projects requires no configuration changes. When calls have been recorded, select **Recent calls** under **MCP server** to see them in the inspector.

### 128 built-in tools {#mcp-tools}

Qonlang 1.3.4 for desktop offers **128 built-in MCP tools**. There are 68 read or preview tools and 60 tools for changes, actions or access requiring approval. The original nine tools keep their names and arguments. If your client still lists the older tools after updating, restart Qonlang and reconnect the client or refresh its tool list.

Go to **Settings → MCP and plugins** and select **Tool directory** under **MCP server**. Expand the directory in the inspector to search by tool name or purpose and filter by access level. You can describe the task to your assistant in ordinary language.

> Find entries without definitions in this project. Show me the results without changing anything.
>
> Find passages that use this word and suggest a sidenote.
>
> Preview copying two documents into a folder. Show me what would be copied and wait for my approval.

| Module | What you can do | Tools |
|---|---|---|
| Projects and windows | Inspect the workspace, open or create a project, save, close, take a recovery snapshot, undo, redo or navigate to a record. | `workspace_status`, `list_recent_projects`, `open_project`, `create_project`, `save_project`, `close_project`, `snapshot_project`, `undo`, `redo`, `navigate` |
| Preferences and study packs | Set appearance, saved characters, toolbar order, lessons, levels and display choices. Use a system dialog to save an export. | `get_preferences`, `update_preferences`, `get_study_settings`, `update_study_settings`, `export_project` |
| Discovery and batches | Discover fields and references. Read, add, update, delete or reorder by ID. Preview a batch before committing it. | `list_collections`, `describe_collection`, `record_references`, `get_project_settings`, `update_project_settings`, `preview_changes`, `apply_changes`, `list_records`, `get_record`, `create_record`, `update_record`, `delete_record`, `reorder_record` |
| Lexicon and etymology | Search and manage entries, origins, relationships and sense examples. Use update_record for advanced fields. | `project_info`, `search_lexicon`, `get_entry`, `add_entry`, `update_entry`, `delete_entry`, `find_entry_examples`, `get_entry_graph`, `compare_related_entries`, `get_entry_etymology`, `set_entry_sources`, `set_entry_relation`, `set_sense_example` |
| Languages and phonology | Edit languages, convert spelling and IPA, inspect syllables, stress and tones, check phonotactics, generate candidates and calculate pronunciations. | `list_languages`, `get_language`, `add_language`, `update_language`, `delete_language`, `convert_orthography`, `analyze_phonology`, `analyze_tones`, `check_phonotactics`, `generate_words`, `preview_pronunciations`, `apply_pronunciations` |
| Sound changes and evolution | Manage rule sets, check or convert rules, compare results, inspect correspondences and generate entries in a target language. | `list_rule_sets`, `get_rule_set`, `add_rule_set`, `update_rule_set`, `delete_rule_set`, `validate_sound_rules`, `convert_sound_rules`, `run_sound_changes`, `preview_sound_changes`, `sound_chain`, `preview_evolution`, `apply_evolution` |
| Morphemes and paradigms | Edit allomorphs, paradigms and generation steps. Preview, compare with manual forms, reverse a derivation or apply a batch. | `list_morphemes`, `get_morpheme`, `add_morpheme`, `update_morpheme`, `delete_morpheme`, `list_paradigms`, `get_paradigm`, `add_paradigm`, `update_paradigm`, `delete_paradigm`, `derive_forms`, `preview_paradigm`, `apply_paradigm`, `reconcile_paradigm`, `reverse_derive` |
| Scripts and glyphs | Manage scripts, transcribe and inspect mapping order. Edit marks, strokes, kerning or components through record tools. Fonts are returned in chunks. | `list_scripts`, `get_script`, `add_script`, `update_script`, `delete_script`, `transcribe_script`, `glyph_mapping`, `export_script_font` |
| Corpus, phrases and translation | Search and edit texts, translations and tokens. Choose, segment and confirm analyses. The workbench supplies candidates and a draft for you to review. | `list_sentences`, `get_sentence`, `add_sentence`, `update_sentence`, `delete_sentence`, `list_phrases`, `get_phrase`, `add_phrase`, `update_phrase`, `delete_phrase`, `search_corpus`, `search_phrases`, `gloss_sentence`, `get_text_analysis`, `preview_reanalysis`, `reanalyze_texts`, `set_token_analysis`, `confirm_text_analysis`, `compare_sentences`, `translation_workbench` |
| Documents | Manage and preview Markdown, HTML and LaTeX, find passages and references, and insert links, embeds, bookmarks, footnotes and sidenotes in the document’s format. | `list_documents`, `get_document`, `add_document`, `update_document`, `delete_document`, `inspect_document`, `preview_document`, `list_document_targets`, `edit_document_range`, `insert_document_reference`, `insert_document_anchor`, `edit_document_note` |
| Folders, imports and statistics | Browse, copy or move folders and records. Preview imports, export data, check consistency, inspect statistics and compare cognates. | `browse_directory`, `manage_directory`, `preview_import`, `import_data`, `export_data`, `language_stats`, `check_data`, `compare_cognates` |

### Reading and editing project data {#mcp-records}

Start with `workspace_status`, then use `project_info` and `list_collections` to discover project data. Pass a collection name to `describe_collection` for required inputs, defaults and nested field definitions. Use `meta` and `settings` for project details and settings.

The 34 editable collections are grouped by purpose.

- Languages and phonology — `languages`, `languageGroups`, `stages`, `dialects`, `phonemes`, `classes`, `features`, `digraphs`, `orthographies`, `tones`, `pitchPatterns`, `clusterSplits`.
- Scripts — `scripts`, `glyphs`, `components`, `glyphPresets`.
- Lexicon, morphemes, sound changes and paradigms — `lexemes`, `senses`, `images`, `posList`, `categories`, `categoryValues`, `customFields`, `morphemes`, `morphemeSlots`, `ruleSets`, `paradigms`, `variants`.
- Content and export — `sentences`, `phrasebook`, `docs`, `folders`, `abbreviations`, `exportTemplates`.

Use `collection` with the generic tools. Supply `ownerId` when creating a child, for example the script ID for a glyph. Select records by `id`. Abbreviations use `abbr` and digraphs use `from`. Page through lists with `offset`, `limit` and the returned `nextOffset`. If a large record returns `chunk`, concatenate the fragments in order and use `encoding` to decide whether to parse JSON or read text.

For new or changed records, supply fields in `data`. Localized fields use language keys, for example `{"zh":"说明","en":"Description"}`. Objects merge recursively, while arrays are replaced as a whole. Use `replaceFields` to replace whole objects and `unset` to clear optional fields. Use `update_record` for advanced entry fields. Offsets refer to UTF-16 code units.

### Previewing and applying batches {#mcp-batch}

This example creates a folder and puts a new document inside it. Pass the arguments to `preview_changes` to inspect the result without changing the project.

```json
{
  "operations": [
    {
      "action": "create",
      "collection": "folders",
      "as": "folder",
      "data": {
        "name": "Grammar notes"
      }
    },
    {
      "action": "create",
      "collection": "docs",
      "data": {
        "title": "Introduction to phonology",
        "format": "markdown",
        "markdown": "## Phoneme inventory",
        "folderId": {
          "$ref": "folder"
        }
      }
    }
  ]
}
```

After checking the result, pass the same `operations` and the returned `projectId` and `revision` to `apply_changes`. Use `as` and `$ref` within the batch. Preview IDs are temporary. A batch supports up to 100 changes. A failed operation prevents the entire batch from being written. A successful batch takes one undo.

Check `record_references` before deleting. Deletion rejects referenced records by default. Explicitly requesting `onReferences: "detach"` removes supported associations. Remaining structural dependencies can still block deletion. Document links may remain unresolved. Removing a folder moves its surviving contents up one level.

To preview a copy or move, call `browse_directory` with `action`, `items` and `targetFolderId`. Pass the same inputs and the returned project ID and revision to `manage_directory`. See [MCP document editing](/cerf/qonlang/en/docs/#mcp-document-tools).

### Batch imports, exports and data checks {#mcp-exchange}

**Preview the import first.** Pass the content directly to `preview_import`. It runs the import on a temporary copy and returns the column mapping, up to eight sample records and counts of records to create, update or skip. It cannot read local file paths or download URLs. Omit `languageId` to use the current language. Split multilingual tables into one batch per language.

To add a test row to the lexicon, call `preview_import` with these arguments.

```json
{"target":"lexemes","format":"csv","text":"lemma,notes\nTEST_01,import check"}
```

Check `sample`, `created`, `updated` and `skipped`. To apply the import, pass three fields from the response to `import_data` ✎, replacing the placeholders below with the returned values.

```json
{"target":"lexemes","languageId":"<languageId>","previewId":"<previewId>"}
```

If there is nothing to write, `previewId` is null. Each project keeps the last four valid previews for up to ten minutes. Preview again after a successful import, a change to the project or a switch to another project.

| Data | Import behaviour | Formats for `export_data` |
|---|---|---|
| Lexicon entries `lexemes` | Appends by default. Set `overwriteExisting: true` to merge non-empty fields when the headword and any supplied part of speech identify one entry. Ambiguous matches create new entries and are reported | `csv`, `tsv`, `lines`, `markdown`, `html` |
| Morphemes `morphemes` | Use `form` as the column heading or `lemma` in an explicit column mapping | `csv`, `tsv`, `lines` |
| Sentences `sentences` and phrases `phrasebook` | Skips empty or duplicate source texts. Also accepts the corresponding JSON export from Qonlang | `csv`, `tsv`, `lines`, `json`. Sentences also support `leipzig`, `markdown`, `html` and `latex` |
| Documents `docs` | Pass objects such as `{"name":"intro.md","content":"# Intro"}` in `documents`, or a JSON array of them in `text`. You can also import `.tex` source. HTML imports keep only safe, static body content | `json` with filenames and content |

The first three rows accept CSV, TSV and plain text with one record per line (`lines`). Tables default to a header row and plain text defaults to no header. To override detection, set `hasHeader` and pass `columns` in column order, such as `["lemma","definition:en","","tags"]`. An empty string skips that column. A batch can contain up to 500 records and 80 columns or 40 documents, with a combined input limit of 256,000 UTF-16 code units.

**Export text.** Call `export_data` with `{"target":"sentences","format":"markdown","limit":20}` to export the first 20 interlinear examples. Use `ids` to select specific records. Each batch contains up to 500 records and each response returns up to 64,000 UTF-16 code units. If `nextStart` is non-null, pass it as `start` with the other arguments unchanged and concatenate the returned `text` chunks in order. Once the batch is complete, use `nextOffset` as `offset` and omit `start` to get the next batch. Each batch is a separate file.

Use `format: "latex"` for LaTeX documents. The `preview_document` tool previews the source. Links, references and notes use LaTeX syntax. When an entry has an attached recording, MCP reads return only its filename and omit the audio data.

**Check the data.** These queries leave the project unchanged.

- Call `language_stats` with `{"target":"sentences"}` for corpus statistics. Add `"breakdown":"unresolved"` for unrecognised forms. The response also lists available groupings in `breakdowns` when you query lexicon entries or morphemes.
- Call `check_data` with `{"target":"lexemes","kind":"noDefinition"}` to find entries without definitions. Other checks cover duplicates, missing translations, unanalysed sentences and some broken references. Each result includes a record id for review.
- Call `compare_cognates` with `{"lexemeId":"<id>"}` to find groups based on recorded etymologies. Pass a group's `root.key` as `rootKey` in the next call to see members, etymological paths, components and spelling correspondences. Results cover up to 12 groups of up to 40 words each.

Use `offset` and `limit` to page through records. The default is 20 per page and the maximum is 100.

### Writes and safety {#mcp-safety}

- Routine writes ask for confirmation by default. The dialog identifies the project and affected records, shows changes and highlights deletions. Imports show counts and sample data. Expand **Technical details** only when you need the original arguments.
- Even if routine confirmations are off, deletion, recent project access, opening and saving projects, undo, redo and local preference changes still need approval. A pending write is rejected if the project, language or connection changes. Only one write may wait for approval at a time.
- Undo applies to project edits. Saving and exporting are separate operations. The application uses native dialogs for file destinations. Closing a project will not discard unsaved edits. Read-only projects block project writes and protected data exports.
- The server listens locally. Share the token only with trusted clients. Keep it out of public conversations and examples. Preference tools cannot read the token, switch off confirmation, set external model credentials or install plugins. Check what project information you are willing to share before using a remote model.

</div>
