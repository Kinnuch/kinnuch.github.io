---
layout: qonlang-guide
permalink: /cerf/qonlang/en/morphemes/index.html
title: Qonlang · Morphemes
description: The Morphemes page in Qonlang — one table for roots, affixes, clitics and particles, allomorphs chosen by environment or by grammatical values, and how morphemes are used by paradigm generators and corpus segmentation.
lang: en
section: morphemes
slug: morphemes
---

<div class="q-mod-head">
  <div class="q-mod-top">
    <h1 class="q-mod-title">Morphemes <span class="q-badge">17 items</span></h1>
    <div class="q-seg">
      <button type="button" class="active" data-hotspot="mo-table">Entries</button>
      <button type="button" data-hotspot="mo-head">Statistics</button>
    </div>
    <div class="q-mod-actions">
      <button type="button" class="q-btn q-sm" data-hotspot="mo-head">View / Edit</button>
      <button type="button" class="q-btn q-sm" data-hotspot="mo-head">CSV Import / Export</button>
      <button type="button" class="q-btn q-primary q-sm" data-hotspot="mo-allo">Allomorphs &amp; Values</button>
    </div>
  </div>
  <div class="q-mod-hint"><strong>Core Linkage:</strong> Paradigms invoke morphemes via <code>@morpheme</code>, Corpus strips affixes using their glosses, and Sound Changes can match all allomorphs at once.</div>
</div>

<section class="q-stage" id="stage-morphemes-list" data-stage-title="Morpheme Table & Edit Inspector (Allomorph Environments & Dimension Values)">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Morpheme Table & Edit Inspector (Allomorph Environments & Dimension Values)</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="morphemes-list" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/morphemes-list.webp" alt="Morpheme Table & Edit Inspector (Allomorph Environments & Dimension Values)" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>

<div class="q-doc-body" markdown="1">

# Morphemes

The Morphemes page is **one table for roots, affixes, clitics and particles**. The division of labour with the lexicon: the lexicon stores **lexemes** (finished words with a part of speech, senses and inflected forms), while the Morphemes page stores the **parts**. A proto-language's list of roots usually lives here.

The list works like the lexicon (see [Common conventions](/cerf/qonlang/en/#common-conventions)); filterable columns are initial letter, type and tags (plus language when **All languages** is selected). Next to the title there is also a **Statistics** sub-page (click a distribution item to filter the list, or a ranking item to jump to it). It shows the number of morphemes; the share with a gloss / meaning / allomorphs / etymology; how many are used in corpus analyses, etymologies and paradigms; a list of unused morphemes; and duplicates with the same form and type. Distributions are by type, tag and initial letter.

Next to the title are two modes, **View / Edit**: View shows a read-only card (form, type, gloss, meaning, allomorphs, etymology, the entries that use it); Edit is the field-by-field form, just like in the lexicon. Double-click a row in the table to open it in the inspector directly in Edit mode.

In narrow windows, **Add morpheme** stays on the toolbar, while Import and Export may appear as icons. When editing a morpheme, find **Allomorphs** in the inspector and click the question mark for help or choose **Add allomorph**.

When a search returns no morphemes, or only a few without an exact form match, use the create button beneath the results. A plain-text query prefills the new form. With other filters, enter the form in the new record.

`Ctrl`-click (`⌘` on macOS) to select individual rows, or `Shift`-click to select a range. With several selected, use the red **Delete** button, press `Delete`, or right-click a selected row to delete the group. Right-clicking outside the group selects and deletes only that row. Filtering or switching languages removes selections no longer in the current list. In text boxes, `Delete` still edits text; read-only projects cannot delete items. Batch deletion follows the single-morpheme behaviour: it does not delete entries, corpus analyses or paradigms that refer to the morphemes. Those references remain unchanged, and Undo restores the original morpheme IDs and order.

After selecting several morphemes, right-click a selected row to delete the selection or clear it.

Single morphemes and multiple selections can be copied, cut and pasted from the toolbar, context menu or keyboard. A cut moves records when the paste succeeds. Use record clipboard actions within the currently open project; text fields keep their normal text clipboard.

## 1. Fields

Use the palette beside Type in the morpheme inspector to color each category, such as prefixes or suffixes. All badges of that type in the project use the chosen color. Reset restores the theme color.

Choose a color when adding a morpheme tag, or edit the color of an existing tag. The list and card share the same badge colors, including tags of the same name in the lexicon.

Press the up or down arrow in the list to select the previous or next morpheme and update the inspector.

| Field | Description |
|---|---|
| Form | The morpheme itself. Mark an affix's position with hyphens: `-lar` (suffix), `ka-` (prefix), `-in-` (infix); clitics use `=` |
| Second part / position | The second half of a circumfix, an infix's insertion point, or a `C₁aC₂aC₃`-style pattern |
| Type | The available types are root, prefix, suffix, infix, circumfix, clitic, pattern and particle. Choose **Other** when none fits. Types are also available in list filters and badge colours. |
| Gloss | The abbreviation shown in interlinear glosses, e.g. `PL`, `LOC`, `1SG` |
| Meaning | Definitions in several languages (in the project's gloss-language order) |
| Allomorphs | Any number of "form + environment" pairs, with environments written in the rule language's environment notation (e.g. `_#`, `V_`, `Back?_`); each row can also say **Only with these values** and be chosen by grammatical values (see [Choosing by grammatical values](#allo-values)). Paradigm generators referring to the morpheme pick a row automatically |
| Features | Custom key–value pairs |
| Tags, Notes | |
| Affects stress | Off by default. When ticked, **Pass part of speech** and **Pass special stress** work as in the [lexicon](/cerf/qonlang/en/lexicon/), except that morphemes have no part of speech: their type (root, suffix…) is passed instead, and **Counts as** can pick a part of speech. Lexicon evolution treats the morpheme as a word; when a paradigm adds it to a word, its special stress (counted within the affix) puts the stress on the affix, and **Counts as** makes the whole word count as that part of speech. For the notation, see [stress rules](/cerf/qonlang/en/sound-changes/#stress-rules) |

The list only shows morphemes of the current language (with an extra Language column for **All languages**). By default it is sorted by the language's custom alphabet.

## 2. Writing allomorphs

The environment is exactly the environment part of the [rule syntax](/cerf/qonlang/en/sound-changes/#rule-language), where `_` is the morpheme itself: a suffix looks at the end of the stem before it (`V_` after a vowel), a prefix at the start of the stem after it (`_d` before d, `_Vr` before "vowel + r"). `_CC` is **any two** consonants, while `_C1C1` is **the same consonant doubled** (the same number means the same sound). The **?** next to Allomorphs and **Syntax help** next to the title are always there to look up the notation.

Choose the matching basis separately for each allomorph. **Spelling only** tests the written stem, including when the pronunciation pipeline references the same affix. **IPA only** uses the stored lemma pronunciation or a reading derived from the primary orthography. The pronunciation pipeline tests the current IPA directly. **Either** keeps the previous behavior and is the default for old entries. Grammatical conditions and priority still apply.

For example, if written `y` represents /j/ and `ü` represents /y/, set the suffix `di` with environment `[iyuɛɔa]_` to IPA only and use `id` as its default. The two results are `bapiyid` /bapijid/ and `dubüdi` /dubydi/.

When a suffix has different forms in different environments (vowel harmony, consonant assimilation), don't create several morphemes — write allomorphs under one morpheme:

```
Form: -lar
Allomorphs:
  -ler   / Front?_      ; when the preceding vowel is a front vowel
  -lar   / _            ; default
```

The first environment from the top that matches wins; write the default as `_` and put it last.

### Choosing by grammatical values {#allo-values}

Allomorphs can also be chosen by **grammatical values**, not only by environment: each row has **Only with these values**, and **Add value** opens a picker grouped by category, with the values you pick shown as chips (the × on a chip removes it).

- It means "use this form **in the slots that have these values**": pick "dative" and the form is used in every dative slot — what you would normally call "this form before the dative". The values looked at are those of the slot being derived plus the entry's own grammatical features, the same set that letters changing by condition (`{F:g|k}`) look at.
- Empty means unrestricted. **Match all** is the default and preserves the behaviour of older projects. **Match any** requires at least one selected value to match: for example, selecting accusative and dative with Match any uses the same form in either case.
- If an environment is set as well, both have to match.
- When several rows match, the row with **more actually matched grammatical values** wins (`accusative + plural` before `accusative` alone; unmatched alternatives in Match any do not increase priority). On a tie, a row whose **environment** is set and matches beats one without an environment; still tied, the order they are written decides. If no row matches, the row with neither values nor an environment is used; without even that, the morpheme's own form.
- Paradigms do all of this automatically — nothing extra to write in the pipeline.

**One subtlety**: when a slot's start point is [based on another slot](/cerf/qonlang/en/paradigms/#slot-base), that base slot is derived with **its own** values, so an affix added inside the base slot picks its allomorph by the **base slot's** values. If you want this slot's values to choose the allomorph, put the affix step in the inheriting slot instead.

## 3. A morpheme's etymology

In a morpheme’s etymology, both the morpheme and lexeme fields search in place. Use the add button below the results to create and reference a missing record. You can enter its form and meaning, and choose a type when creating a morpheme.

Search results and the creation form open in a floating panel. Press Escape or click outside to close it.

Morphemes have the same **etymology chain** as entries: type (root / compound / derivation / sound change / loanword / unknown or a custom type), sources, stages and notes. Once filled in, the morpheme is joined into the same relation graph as the entries that use it, so you can follow a word all the way back to earlier morpheme sources. For how the relation graph works (including splitting concatenated sources into nodes and jumping across languages), see [Lexicon · Relation graph](/cerf/qonlang/en/lexicon/#graph).

## 4. Referring to morphemes in paradigms

Generators on the Paradigms page can write `@morpheme name` (or `@` followed by the morpheme's form); the software picks an allomorph by the environments and grammatical values above and attaches it to the stem. That is better than hard-coding a literal suffix in the generator: change the morpheme and every paradigm follows, and the gloss abbreviations stay consistent.

## 5. Role in the corpus

When the Corpus page analyses sentences automatically, it not only looks words up in the lexicon but also **strips affixes** listed here, up to two layers deep: `kasolarda` → `kaso-lar-da`, each piece taking the morpheme's gloss. Clitics are joined with `=`.

## 6. Referring to morphemes in sound-change rules

Sound-change, orthography and script mapping rules can all write `@name`, where the name is the morpheme's gloss or its form without hyphens (`@lar`, `@PL`). It acts like a class whose members are all of the morpheme's allomorphs, so alternations such as `@lar > @ler / Front?_` can be written directly as rules; `@name` in the replacement corresponds by position to the class in the target.

## 7. Connections to the lexicon

- An entry's **etymology source** can point to a morpheme (root derivation); the entry card then shows `← root ‘meaning’`.
- **Import → Import from CSV** in the title bar opens the column-mapping wizard with **Morphemes** already selected as the target, and the inspector shows a live import preview (form, type, gloss, meaning, tags); switching the target to Morphemes in the Lexicon page's CSV wizard does the same.
- The **Input field** of lexicon evolution can use the source language's morpheme list, deriving a proto-language's roots into a daughter language's lexicon in one go.

## 8. Tips

- Two morphemes with the same form but different meanings (homonyms) can coexist in one language, as long as their glosses differ.
- **Export** in the title bar exports a morpheme CSV (for the current language); the Lexicon page's export menu has it too.

</div>
