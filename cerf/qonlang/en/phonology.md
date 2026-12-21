---
layout: qonlang-guide
permalink: /cerf/qonlang/en/phonology/index.html
title: Qonlang · Phonology
description: The Phonology page in Qonlang — phoneme inventory and features, classes, spelling-to-IPA rules with case equivalence, syllabification, stress and tone, phonotactic checks, and a word generator that learns from the lexicon.
lang: en
section: phonology
slug: phonology
---

<div class="q-mod-head">
  <div class="q-mod-top">
    <h1 class="q-mod-title">Phonology <span class="q-badge q-badge-accent">Aelith</span></h1>
    <div class="q-seg">
      <button type="button" class="active" data-stage-jump="stage-phonology-inventory">Phonemes</button>
      <button type="button" data-stage-jump="stage-phonology-classes">Classes</button>
      <button type="button" data-stage-jump="stage-phonology-orthography">Orthography</button>
      <button type="button" data-stage-jump="stage-phonology-prosody">Syllables</button>
      <button type="button" data-stage-jump="stage-phonology-wordgen">Wordgen</button>
    </div>
    <div class="q-mod-actions">
      <button type="button" class="q-btn q-sm" data-hotspot="ph-insp">Features &amp; Spellings</button>
      <button type="button" class="q-btn q-primary q-sm" data-hotspot="phw-gen">Natural Wordgen</button>
    </div>
  </div>
  <div class="q-mod-hint"><strong>Five Sub-Tabs:</strong> Click any tab above to jump to its real Qonlang 1.4.0 annotated view, or click numbered arrows to inspect how phonemes, classes, orthography, stress, and wordgen work.</div>
</div>

<section class="q-stage" id="stage-phonology-inventory" data-stage-title="Tab 1 · Phonemes: Clickable IPA Chart, Regrouping & Auto-Naming">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Tab 1 · Phonemes: Clickable IPA Chart, Regrouping & Auto-Naming</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="phonology-inventory" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/phonology-inventory.webp" alt="Tab 1 · Phonemes: Clickable IPA Chart, Regrouping & Auto-Naming" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>

<div class="q-doc-body" markdown="1">

# Phonology

The Phonology page has five sub-pages: **Phonemes**, **General classes**, **Orthography**, **Syllables & prosody** and **Phonotactics & generator**. Everything here belongs to the current language selected in the top bar.

## 1. Phonemes

Select a phoneme to see its name below the symbol in the inspector. For example, `t` is recognized as a voiceless alveolar plosive. Type a name directly for an unrecognized symbol. To override a recognized name, click the pencil and enter your own term. **Use automatic name** removes the override.

Phoneme names are for display and search. They do not change symbols, features or transcription rules. Search for a name directly or enter `name="voiceless alveolar plosive"` in the top bar. MCP can read and write the optional `customName` field on a phoneme.

The main area shows the IPA charts (pulmonic consonants, non-pulmonic sounds, the vowel chart, others). Click a symbol to add it to or remove it from the inventory. To use tone letters or custom symbols, enter them in **Type a symbol** at the top right of the inventory and press Enter or click **Add**. The consonant chart has an **affricate** row (`t͡s`, `d͡z`, `t͡ʃ`, `t͡ɕ`…); a spelling with a tie bar and one like `ts` count as the same sound, and features are still inferred. The triangle to the right of the chart title collapses the whole chart. Phonemes already in the inventory are listed as small chips in rows for consonants / vowels / others; press one and drag it onto another in the same row to swap their positions (**Fill from inventory** fills in this order).

The IPA charts show place and manner of articulation, vowel height and backness, and non-pulmonic groups in the interface language. Hover over a row, column or group label to see the English term. The same applies to the [character panel](/cerf/qonlang/en/chars/).

Drag a custom symbol from **Other** to the **Consonants** or **Vowels** row, even if the row is empty. You can also right-click a phoneme to choose its group. Changing groups updates type and syllabicity and preserves spellings, notes and custom features. Dragging within a group only changes the order. You can undo either action.

Type `d` and insert `ʱ` from the character panel. Select `dʱ` and click **Re-infer from IPA charts** to see a voiced alveolar plosive with aspiration and breathy voice. This preserves any custom feature dimensions you added.

Built-in feature names and values follow the interface language. Hover over a name or value to see its original English identifier, such as `place` or `alveolar`. Enter a translated value or its English identifier. Class conditions also use translated labels, and search accepts both forms. The project stores the original identifiers and preserves custom dimensions and their values.

Each phoneme's **features** (type, voicing, place, manner, height, backness, rounding…) are inferred from the IPA symbol automatically; you can edit them or add your own dimensions. Features are used in two places:

- The **Classes** sub-page generates members from feature queries.
- **Syllables & prosody** tells consonants from vowels by type when syllabifying.

**Spelling per orthography**: how each phoneme is spelled in each orthography (θ as th). Once filled in, these spellings count as one sound in the primary orthography: when **Syllables & prosody** tests spelled input, and when paradigms count sounds (infix positions, patterns, reduplication), th is not split into t and h; an orthography without "Orthography → IPA" rules also uses them to turn spelling into phonemes.

## 2. General classes

<section class="q-stage" id="stage-phonology-classes" data-stage-title="Tab 2 · General Classes: Language-Wide Classes & Features">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Tab 2 · General Classes: Language-Wide Classes & Features</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="phonology-classes" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/phonology-classes.webp" alt="Tab 2 · General Classes: Language-Wide Classes & Features" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>


Classes are the sets such as `V`, `C` and `{Vlong}` used in the rule language. There are two ways to build one:

- **By members**: list the members directly. Without separators, the input is split by character; separate multi-character members with spaces or commas, as in `ts ng`.
- **By feature**: choose conditions such as "type = vowel" or "voicing = voiced and manner = plosive". Members are computed from the inventory; while editing, **Refresh members from conditions** recomputes them.

Click a class card or **Edit** to open its form. Click **Add general class or feature** to open a menu below the button. Read the short descriptions and choose **Class** or **Feature**. Press Esc or click outside to dismiss it. The name, members and feature conditions stay in a draft until you click **Done**. **Cancel** or Esc discards the draft, and cancelling a new class leaves no empty class behind. **Delete** removes a class immediately; **Undo** in the notification restores its complete contents. Read-only projects cannot add, edit or delete classes.

**Create C / V** builds the two basic classes by type with one click.

Choose **Feature** to enter its name, positive or negative sign, and complete members separated by spaces or commas. For example, define `[+back]` with `a o u`; rules can then use `V[+back]` with the existing general V class. The two signs can be listed separately; an undefined side is the complement of the other. Done commits the draft, Cancel or Esc leaves the project unchanged, and deleting a feature can be undone. Features are saved in the project, alongside classes.

**Three scopes**: named classes and features in **Phonology → General classes** belong to the current language and are available to its orthographies, sound changes, paradigms, script rules and allomorph environments. **Temporary classes** at the top of a rule list manages named classes and features in this rule text only. Local declarations override general definitions here without changing another rule set, orthography or direction panel. An **inline class** such as `[ptk]` is written directly in one expression and does not create a reusable name.

**Digraphs**: declare two letters such as `th` or `ng` as one unit, so rules match them as a single character and they are turned back into letters on output. A multigraph declared in a rule panel is temporary to that rule text and does not edit the language’s general table.

General classes, features and multigraphs are supplied automatically to this language’s rules. Temporary named classes override them only in their own text; local feature declarations override the matching sign from that line onward. Editing a general feature does not remove another rule text’s local override.

Keyboard `g` and IPA `ɡ` are equivalent in rules, transcription, search, segmentation and common word-form comparisons, including manually defined classes. If both occur as sources in a class or mapping, the first entry wins; numbered captures preserve the actual input glyph. Lemmas, phonemes, rule source and IDs are not rewritten, and class names and syntax remain distinct.

## 3. Orthography

<section class="q-stage" id="stage-phonology-orthography" data-stage-title="Tab 3 · Orthography: Multiple Scripts, @phonemes & Live Tester">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Tab 3 · Orthography: Multiple Scripts, @phonemes & Live Tester</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="phonology-orthography" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/phonology-orthography.webp" alt="Tab 3 · Orthography: Multiple Scripts, @phonemes & Live Tester" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>


A language can have several orthographies (a Latin romanisation, a Cyrillic transcription, a scholarly transcription…), one of which is the **primary orthography** — lemmas in the lexicon are entered in it. There is one button per orthography at the top; press one and drag it onto another to change their order.

Enter a spelling for a phoneme in the inspector, then select the same orthography on the **Orthography** tab. **Phoneme spelling entries** shows the generated rows. For example, entering `sh` for `ʃ` gives you `sh → ʃ`. Forward transcription accepts every listed spelling.

You can edit or disable individual rows. **Reset to automatic** makes a row follow the phoneme again. The highlighted **Phoneme spelling entries** block represents the whole table in the rule list. In source it is written `@phonemes`. Move the block relative to other rules to choose when lookup occurs. It maps the longest matching spelling in one pass and preserves manually edited or disabled rows. Older rules without a marker use the table first. To enable a previously unused table, preview it and choose **Generate from phoneme spellings**.

The regular Orthography page shows **Orthography → IPA** only. **Same pronunciation for upper/lower case** is on by default for both new and older projects: with `f > ɸ`, `Aufidel` and `aufidel` both give `auɸidel`. Turn it off to define uppercase and lowercase separately. The switch applies only to spelling input in this orthography; it does not rewrite lemmas, phonemes, sound-change rules or rule output.

- **Orthography → IPA**: produces the Pronunciation column in the lexicon, the corpus IPA and phrase pronunciations. When a piece of text contains several words (`A B`, a phrase), it is transcribed word by word, split at whitespace: the end of each word counts as a word end, so `_#` rules apply to every word, and commas or quotes at the edges of a word don't block word-final rules. An orthography-local multigraph declaration is a matching placeholder. For example, local `ai|â` returns to `ai` in IPA when â is neither a declared phoneme nor a global multigraph target, even if â looks like an accented vowel. Use an actual replacement such as `ai > â`, or declare the target phoneme, to change the pronunciation. Global multigraphs retain their existing semantics.
Existing reverse entries and rules are preserved. In Phonotactics & generator, expand **Legacy IPA → spelling rules** to select any orthography by name, edit and test it. Viewing a different orthography does not change the primary orthography used for generation. IPA generation still uses the original rules; a new project does not need a separate reverse rule set.

The rule language is exactly the same as on the Sound changes page (see [Rule language](/cerf/qonlang/en/sound-changes/#rule-language)), with a **rule list** and a **source** view, and a try-out box in the inspector that shows results as you type words. Rules in the rule list can be **dragged** to another position or another stage (a gap opens where they will land). If you write `-* stage name` markers, the try-out results are shown per stage, just like the Sound changes test bench, with every cell centred. The rules can also contain a **stress rule** (`ˈ = …`, see [Stress rules](/cerf/qonlang/en/sound-changes/#stress-rules)): placed before the rules that turn accent marks into plain vowels, it makes the resulting IPA carry `ˈ`, shown in orange in the try-out, and Syllables & prosody follows that mark.

**Check a rule example.** Select a rule to see how it changes a word from the lexicon. The preview processes multiword entries one word at a time, including those with spaces or punctuation. If `@phonemes` maps `sh` to `ʃ`, put a rule matching `sh` before the mapping and one matching `ʃ` after it. If an example fails to load, select the rule again to retry.

The try-out follows the setting immediately. Existing automatic pronunciations are recomputed lazily for the displayed entry card, inspector or corpus hover card; opening a project does not scan the lexicon or rewrite stored data. Pronunciation search, filters and sorting still use stored fields; use the button below to refresh the whole lexicon when needed. **Re-transcribe all entries** recomputes every entry of the current language from the primary orthography; pronunciations marked **irregular** in an entry are not overwritten.

## 4. Syllables & prosody

<section class="q-stage" id="stage-phonology-prosody" data-stage-title="Tab 4 · Syllables & Prosody: Templates, Splits & Custom Stress">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Tab 4 · Syllables & Prosody: Templates, Splits & Custom Stress</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="phonology-prosody" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/phonology-prosody.webp" alt="Tab 4 · Syllables & Prosody: Templates, Splits & Custom Stress" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>


Define pitch accent patterns in Syllables & prosody, choose syllables or morae as the timing unit, and assign a pattern to an entry. The contour shows high and low levels and the following position, distinguishing final drop from a flat ending. Stress notation can be set in Settings or overridden for a language.

For a language with combining tones, start with a tone inventory. Each tone can contain multiple pitch targets. For example, a single long syllable `kaː` can fall from H to L. A word pattern supplies the underlying melody, and morphemes can contribute their own tones. An entry can override an individual unit or mark it toneless. Variants can depend on word length, position and neighboring tones. Position `1` is the first unit and `-1` the last. The default tone, contextual variants and ordered sandhi rules determine the pronunciation.

Surface constraints apply after sandhi. For example, restrict two constraints to words of four or more units. First keep H continuous between highs. Then lower the first unit only when the nucleus follows it. For underlying `HLHL` with the nucleus on unit three, the first step gives `HHHL` and the second gives `LHHL`. Reorder constraints to change their priority. The preview shows each step and any constraints left unsatisfied. In the lexicon, the pronunciation line shows IPA and the final tone sequence.

Enable **Read existing tone marks or tone numbers from entries** to use the language’s tone inventory with already marked words. In the Tsahun example, `kwe51` has a falling tone and `wa55` a level high tone. Explicit marks in the IPA take priority. Morpheme assignments and per-unit overrides can then adjust the pronunciation.

Choose **Syllables & prosody → Prosody → Lexicon display style → Pitch overbars** to show high horizontal segments over the corresponding IPA syllable or mora, with a short vertical stroke at a fall. Multiple targets within a long unit are divided within that unit. **Inline contour** and **Appended IPA tone letters** remain available, and the H/HL tier text stays beside the pronunciation. The choice changes display only, not headwords or stored IPA, and does not require opening or enabling Tone flow. Pitch-accent mode retains the following position to distinguish a final fall from a flat ending. The built-in Tsahun example reads its existing five tones and selects overbars; compare `wa55` (H) with `kwe51` (HL inside one unit).

Available consonant-chart cells show a dashed target on hover or keyboard focus. Use these cells for sounds such as voiceless nasals and dental stops. Feature matching recognizes lateral affricates.

The class name `N` is available for nasals or another user-defined category. Adding `m ŋ` to `N` leaves them as consonants. With `a i u` as nuclei and maximal onset, `puma` and `luŋu` divide into `pu.ma` and `lu.ŋu`. To use a consonant as a nucleus, mark it as syllabic (for example, `m̩`) or list it explicitly among the nuclei or in the `Nucleus` class. Phonotactic checking compares the recognized nuclei against the allowed list and can flag another recognized vowel as disallowed.

- **Syllabification**: two strategies. **Template** limits onset and coda lengths according to the structural template you write (e.g. `(C)(C)V(C)`); **Maximal onset** assigns as many consonants as possible to the onset of the following syllable. It can also be switched off (for isolating languages, or when a syllabary already carries the syllables).
- **Stress**: a fixed position (initial, second, final, penultimate, antepenultimate), weight-sensitive, marked per word, or a **Custom stress rule**: choosing it shows a form to edit the rule entry by entry — the word length (Any length / Exactly / At least), which syllable (Syllable no. / From the end, no. / First fitting from the start / First fitting from the end), what the nucleus must contain, the environment and an exception; when an entry doesn't fit, the next one is tried. Fill **Split at** with `·` to stress each part of a compound on its own, and choose whether **Main stress in** is the last part or the first. Below the form, the rule is shown as text — the same notation as the part after `=` in a [stress rule](/cerf/qonlang/en/sound-changes/#stress-rules) — and mistakes are listed underneath. **Notes / exceptions** is still a free-form note.
- **Tone**: a tone table (name, symbol, description). Tone letters are ignored during analysis, so they don't affect syllabification.

Type a few words into **Test** in the main area to see their syllables and stress. With **Input as** set to **Spelling** (the default), the input is first turned into IPA with the primary orthography and then syllabified — the th in `ce·theurian` is the single sound θ, so it comes out as `ˌke̞·ˈθɛʊ̯r.jän` rather than cet.heurian; with **IPA** the input is syllabified as written. Separators such as `·` and `-` split the word, each side is syllabified on its own, and they stay in the display; IPA that already carries `ˈ` (marked by orthography rules or typed by hand) keeps its marks, otherwise the stress setting above applies. Below that, the first dozen or so words of the lexicon are shown divided; their pronunciation is transcribed afresh with the primary orthography (irregular ones are used as they are), so changes to the orthography rules show up at once; entries with **Affects stress** ticked are stressed by their part of speech and special stress.

### Named sound-class templates <a id="named-class-templates"></a>

First define the named classes and their complete members in **General classes**, then enable syllabification and choose **Template** in Syllables & prosody. For example, temporarily define `I = k tʰ` and `F = ai aŋ` in a project copy. These are test units, not lexicon entries. `{I}{F}` requires both an initial and a rime: the test string `kaitʰaŋ` has boundaries `kai.tʰaŋ`, while `ai` alone does not match. With `(I)F`, the initial is optional and `aikai` divides as `ai.kai`.

A one-letter class can be written directly. Braces enclose a complete class name; they do not make it optional. With longer names, `({Initial}){Final}` makes the whole initial group optional through the outer parentheses, while Final remains required. A template needs a required nucleus or rime. Without a required V/N, the last required class is the rime and earlier classes form the onset. Plain C/V/N templates keep the existing algorithm and cluster exceptions; a successful named-class template uses its whole-member boundaries.

Members match as complete units: `tʰ` and `aŋ` are not split inside the template. Connected input prefers longer whole members while checking that the remainder can still match the complete template. It can try a shorter valid path when the longer choice would block the rest. Use separators such as `·` to state an intended boundary when more than one division is reasonable.

Below the template, Qonlang lists whole-member counts and reports undefined classes, empty classes, incomplete brackets or a missing required part. Resolve those diagnostics; an unknown class is not silently treated as C/V. Input that does not match the members shows a warning and retains every segment with default syllabification. The language’s stress is shown separately. About this example in the built-in Aelith and Tsahun projects includes the exercise without changing their default language data. Restore the copy’s template and trial class definitions afterward.

**Template lengths and consonant clusters**: a template such as `CVC` limits maximum onset and coda lengths; it does not require a final consonant in every syllable. A single consonant between nuclei starts the next syllable, as in `mexa → me.xa`. Two consonants default to one per side: `hasta → has.ta`. Longer clusters divide as evenly as possible, with the extra unit on the right for odd lengths: the test string `astra → as.tra` when the template allows two onset and two coda units. Count complete phonemes or declared multigraph units. Template mode does not silently apply the generator’s onset list.

To add that restriction, tick **Also restrict onsets to the IPA phonotactics list**. This uses **Phonotactics & generator → IPA → Allowed onsets**; the separately saved Spelling list is not substituted, and an empty IPA list adds no restriction. For example, an explicit list containing only m, f and v makes `mexa` divide as `mex.a` while `mafa` divides as `ma.fa`. Add the intended IPA onsets or turn off this extra restriction if it does not express your language. The **Maximal onset** strategy retains its previous use of the IPA onset list.

Template mode also offers **Also restrict codas to the IPA phonotactics list**, independently using the IPA coda list. The template and enabled lists constrain the boundary; among legal divisions, the closest to an even split is used. If none satisfies both sides, onset restrictions take priority and every segment remains for phonotactic checking. No nucleus is invented and no sound deleted. The preceding coda may exceed its maximum; adjust the template or lists.

Use **Intervocalic consonant clusters** to add an exception for a complete cluster. Enter `str` and select the dot after unit two, `st.r`: `st` becomes the preceding coda and `r` the following onset, so the test string `astra` becomes `ast.ra`. The first matching rule that satisfies the template and enabled lists is used; an illegal exception shows a warning and falls back. This table affects Template only, leaving Maximal onset unchanged. Merun in the built-in Aelith example saves this three-consonant exception. It has no exception for `st`, so `hasta` retains the default `has.ta`. Phonology, lexicon divisions and sound-change `σ`/stress use the same settings and retain length marks, diacritics, tie bars and existing stress.

In the custom stress rule form, ticking **Use the entry's special stress first (@)** at the top is the rule's `@`, each entry's **Part of speech** is `<part of speech>`, and **Unstressed** among the syllable choices is `0` (see [stress rules](/cerf/qonlang/en/sound-changes/#stress-rules)).

IPA length marks `ː` (long) and `ˑ` (half-long) stay with the preceding segment. If the base vowel is a syllable nucleus, its long and half-long forms can also be nuclei: for example, `aːhalur` can be divided as `aː.ha.lur`. An explicit consonant classification for the complete unit takes precedence. This comparison does not rewrite phonemes or characters in a word.

Adjacent independent vowels have separate nuclei. With only `a` declared, `aa` divides as `a.a` and `aaaa` as `a.a.a.a`. A template such as `(C)(C)V(C)(C)` limits onset and coda lengths; it does not automatically turn adjacent vowels into a diphthong. Declare a true diphthong or multiletter long vowel such as `ai` or `aa` as a complete phoneme, V-class member or **Phonotactics → IPA → Nuclei** item. These explicit units use longest matching from left to right: declaring `ai` allows `aia → ai.a`. Existing `aː`, `aˑ` and combining marks stay with their segments. An overlong consonant cluster does not create additional vowelless syllables; all segments remain, so review the template and onset/coda constraints when needed. Spelling tests first convert to IPA and then use the same division.

Transcription and syllabification are separate steps. Without an `eo` merger, with independent `e`/`o` nuclei and a template allowing two onset/coda units, `qeostist → qe.os.tist`. Only when an actual orthographic replacement, or a global multigraph/declared phoneme retaining the target, first changes IPA to `qêstist` does division give `qês.tist`. A local `eo|ê` declaration without ê declared as a phoneme returns its placeholder to `eo` in IPA. The displayed qêstist spelling alone does not establish that pronunciation.

## 5. Phonotactics & generator

<section class="q-stage" id="stage-phonology-wordgen" data-stage-title="Tab 5 · Phonotactics & Word Generator: Audit & Lexicon-Learning Gen">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> Tab 5 · Phonotactics & Word Generator: Audit & Lexicon-Learning Gen</div>
    <span class="q-stage-tip">Click any numbered arrow, dashed box, or card below to inspect steps & examples →</span>
  </div>
  <figure class="q-annot" data-shot="phonology-wordgen" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/en/phonology-wordgen.webp" alt="Tab 5 · Phonotactics & Word Generator: Audit & Lexicon-Learning Gen" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>


You can continue using the interface or cancel while words are being generated. After switching languages or projects, or changing generation settings, generate again to use the new inputs.

After assembling the whole word, the generator folds the active orthography’s multigraph spellings, including across joins. A display fold eo → ê can make qeostist appear as qêstist. Copy and Add to lexicon use that spelling. **Displayed spelling and actual IPA are separate:** a local placeholder not declared as a phoneme returns to its original units in IPA. Different spelling and IPA are shown separately. To check pronunciation directly, select **IPA** under Syllables & prosody → Test → Input as and enter the IPA without spelling conversion. Existing entry pronunciations can also be inspected in Lexicon; irregular ones keep their manual value.

A valid named-class template can sample whole members in the existing generator without duplicating an empty phonotactics table. Explicit lists and illegal sequences in the current mode remain hard restrictions, and the two modes store separate lists. To generate from the I/F exercise above, record and temporarily clear the selected mode’s allowed onset, nucleus and coda lists in the copy, then untick Learn from lexicon. Illegal sequences still apply. Restore the original lists and options afterward. Resolve missing-class or template errors before generating.

The phonotactics table describes legal syllables: **onsets**, **nuclei** and **codas** are each a list of allowed sequences (spelling or IPA, according to the selected mode), **illegal sequences** lists segments that must not occur, **weights** make some sequences more likely, and there are minimum / maximum syllable counts.

Choose **Spelling** or **IPA** first. Each mode stores its own lists; switching preserves the other list. Older projects keep their original IPA lists. Spelling mode generates written forms and transcribes them with the primary orthography, without reverse rules. IPA mode generates phonemes and still uses existing reverse rules. Without a spelling, **Add to lexicon** asks for the headword first, so IPA is not silently used as spelling.

In spelling mode, class members in a syllable template can still be entered in IPA. For example, if `F` in `(I)F` contains `aj` and the primary orthography spells it `ay`, the checker and generator match the spelling `ay` at that position. IPA mode continues to match the IPA form.

**Fill from inventory** fills onsets and codas with consonants and nuclei with vowels. In IPA mode it uses phoneme symbols; in Spelling mode it uses their spellings in the primary orthography. Empty lists are filled directly; a list that already has content that differs from the inventory triggers a dialog asking whether to refill it — refilling brings back restrictions you removed on purpose, and can be undone. A toast at the bottom right says how many items went into each list, and also tells you when the lists already match the inventory. Consonant or vowel is decided in this order: features you set by hand on the phoneme, membership in a class named `C` / `V` (or 辅音 / 元音), then the IPA charts. Multi-letter spellings that aren't in the charts (`ng`, `aa`) are judged by the letters inside them, and a `g` typed on an ordinary keyboard counts as IPA `ɡ`. Phonemes that still can't be classified are left out and listed in the toast; give them a **type** in the inventory.

- **Check lexicon**: checks every word against the phonotactics and lists the violations with their reasons.
- **Generate**: generates N words (you can set the range of syllable counts). With **Learn from lexicon** ticked (the default; it needs at least 8 words of this language in the lexicon), it first learns from the existing words — how common each onset is word-initially and word-medially, each coda word-medially and word-finally, how many syllables words tend to have, and which sounds go together — then scatters a large number of candidates according to those frequencies, ranks them by how much they sound like the language, picks a set that don't resemble each other too much, and avoids forms that differ from an existing word by just one sound where possible. The top results sound the most natural; hover a result to see "Similar to: …", the closest existing words. Unticked, it generates from the phonotactics and weights only.
  Either way, the phonotactics are hard rules: every result is syllabified again and checked, so onsets, nuclei, codas, illegal sequences and syllable counts all conform; headwords that already exist are skipped. Spelling mode also shows the forward-derived IPA. IPA mode retains spellings produced by existing reverse rules. Each result has an **Add to lexicon** button, and everything can be copied at once.

## 6. Connections to other modules

| Defined here | Used by |
|---|---|
| Phonemes and features | Feature queries in classes, syllabification |
| Spelling per orthography | Syllabifying spelled input, counting sounds in paradigms, spelling → phonemes when there are no transcription rules |
| Classes, digraphs | Sound-change rules, orthography rules, script mapping rules (all can refer to them directly) |
| Orthography → IPA | Lexicon pronunciation column, corpus, phrasebook |
| Legacy IPA → spelling rules | Existing IPA-generation spellings and compatibility try-out |
| Phonotactics | Word generation and checks |

## 7. Common questions

- **The phonotactic check flags everything**: check the selected mode first. IPA lists check pronunciation after conversion with the primary orthography; Spelling lists check the headword directly. If you haven't written transcription rules yet, the check is comparing raw spellings.
- **Tone marks disturb syllabification**: add the tone letters to the tone table and they will be ignored during analysis.
- **A spelling like th is split into two sounds**: use an actual replacement `th > θ`, or enter th in the θ phoneme’s **Spelling per orthography**. A local `th|θ` placeholder only remains θ in output when the target is explicitly declared as a phoneme or another preservation rule applies; the declaration alone is not an actual replacement. Use Spelling input to test spelling, or IPA input to test the pronunciation directly.
- **A symbol should count as both consonant and vowel**: create a class just for it and refer to that class in the syllable template.

</div>
