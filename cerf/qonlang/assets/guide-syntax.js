// Qonlang 1.4.0 Interactive Rule Syntax Quick Reference (ZH + EN)
window.QONLANG_GUIDE_SYNTAX = {
  zh: [
    {
      id: 'rule',
      title: '一条规则（通用语法）',
      desc: '音变、正字法、文字映射、构形微调、异体形环境共用同一套语法。规则从上到下依次执行，`;` 到行尾或行首 `#` 是注释。',
      rows: [
        ['目标 > 替换 / 环境 - 排除', '基本格式；多个环境或排除用 `,` 分隔'],
        ['> e / #_CC', '目标留空 = 增生（词首双辅音前插 e）'],
        ['h > / V_V', '替换留空 = 删除（元音间 h 脱落）'],
        ['p > b?f / V_V', '满足 / 不满足环境两路分流（`?`）'],
        ['-( 名称 ... -)', '显式同时音变组：组内规则同时看原始输入，互换不连锁']
      ]
    },
    {
      id: 'classes',
      title: '音类、多合字母、阶段与引用',
      desc: '「音系 → 通用音类」里定义的音类和特征可在本语言所有规则里直接引用；规则列表顶部也可建临时音类 / 临时特征。',
      rows: [
        ['V=aeiou', '单字母音类，按单字符拆成成员'],
        ['{长元音}=ā ē ī ō ū', '长名音类，用空格或逗号分隔多字符成员'],
        ['[ptk] / [ī ū]', '应急音类；空格或 `.` 可隔开多字符成员'],
        ['th|θ  或  |ts', '多合字母（`|ts` 保持原拼写但视作整体单位）'],
        ['[+送气] = ph th kh', '特征按行生效；`V[+后]` 取音类与特征交集，`V.[+后]` 匹配相邻两音'],
        ['-* 阶段名', '阶段快照：记录此刻词形，供测试台列和语言阶段绑定'],
        ['-@ 规则集 : A .. B', '复用另一套规则集的一段（最多嵌套 4 层）']
      ]
    },
    {
      id: 'symbols',
      title: '位置与替换记号',
      desc: '键盘 `g` 与 IPA `ɡ` 自动视为同一个音匹配；反斜杠 `\\` 可转义特殊符号本身（如 `\\?`、`\\σ`）。',
      rows: [
        ['#', '词首或词尾边界'],
        ['σ', '音节边界（如 `d > t / _σ` 音节尾清化）'],
        ['ˈ / ˌ', '主重音 / 次重音音节开头'],
        ['C1C1 > C1', '编号音类：同一规则内同编号指同一个音'],
        ['[ptk] > [bdg]', '音类或特征按位置一一对应；`V_[+送气] > Vː_[-送气]` 分段对应'],
        ['\\  /  2', '替换里 `\\` 表示倒序换位，`2` 表示目标双写重叠'],
        ['(x) / x|y / ?', '可有可无 / 二者之一 / 环境中跨任意多音'],
        ['@语素名', '引用语素表里的全部异体形（如 `@复数`）']
      ]
    },
    {
      id: 'stress',
      title: '重音规则',
      desc: '条目从左往右试，命中第一条即标上 `ˈ` 或 `ˌ`。格式：`<词类> (音节数) 位置 音节核 / 环境 - 排除`。',
      rows: [
        ['ˈ = -2', '固定倒数第二音节重读'],
        ['ˈ = -2 {长元音} , -2 / _CC , -3', '拉丁式重音规则'],
        ['ˈ = @ , <代词> 0 , 1', '`@` 优先用词条特殊重音，`0` 不重读'],
        ['ˈ = -2 , -1 | · -1', '按分隔符分段计算，主重音落在最后一段，其余段次重音']
      ]
    },
    {
      id: 'places',
      title: '文字映射与 @glyphs',
      desc: '文字页的映射规则支持全部规则语法，并额外提供 `@glyphs` 自动展开字形表。',
      rows: [
        ['@glyphs', '按字形表自动生成「转写 > 字符」映射（最长匹配优先）'],
        ['\\? > ⸮', '字面标点用反斜杠转义，避免当成规则符号'],
        ['a > / C_', '元音附标文字可先标词尾消音符，再删固有元音 a，最后 `@glyphs`']
      ]
    },
    {
      id: 'allomorph',
      title: '语素异体形环境',
      desc: '只写环境部分，`_` 代表该语素位置；也可按维度取值挑选，或限定只按拼写 / 只按 IPA 匹配。',
      rows: [
        ['V_', '后缀接在元音结尾词干之后'],
        ['_CC / _C1C1', '前缀接在双辅音 / 叠辅音开头词干之前'],
        ['留空', '默认异体形（从上到下都不命中时采用）']
      ]
    },
    {
      id: 'adjust',
      title: '构形微调、条件、模板与中缀',
      desc: '构形流水线每步都支持按条件换字母；微调支持全部规则及 4 个字面简写。',
      rows: [
        ['-at / +u / ^-e / ^+a', '微调简写：去尾 / 加尾 / 去首 / 加首'],
        ['{阴:g|k} / {阴+复:ae|o}', '按词条特征或槽位维度取值选择分支（`,` 或，`+` 且）'],
        ['C1aC2aC3 / maCCuC', '构形「模板」按辅音 C 与元音 V 填入词根'],
        ['V1 / C-1 / <C-1 / 2', '中缀插在首元音后 / 末辅音后 / 末辅音前 / 第 2 音后']
      ]
    }
  ],
  en: [
    {
      id: 'rule',
      title: 'A Single Rule (Shared Syntax)',
      desc: 'Sound changes, orthography, script mapping, paradigm tweaks, and allomorph environments all share one syntax. `;` starts an inline comment.',
      rows: [
        ['target > repl / ctx - exc', 'Core form; separate multiple contexts/exceptions with `,`'],
        ['> e / #_CC', 'Empty target = epenthesis (insert e before initial CC)'],
        ['h > / V_V', 'Empty replacement = deletion (delete h between vowels)'],
        ['p > b?f / V_V', 'If/else split (`?`): match context vs elsewhere'],
        ['-( Name ... -)', 'Simultaneous rule group: all rules inspect the original input together']
      ]
    },
    {
      id: 'classes',
      title: 'Classes, Digraphs, Stages & Includes',
      desc: 'Named classes and features in Phonology → General classes are shared across the language; local temporary classes/features override only the current list.',
      rows: [
        ['V=aeiou', 'Single-letter class (split by character)'],
        ['{Vlong}=ā ē ī ō ū', 'Named class with space- or comma-separated multi-char members'],
        ['[ptk] / [ī ū]', 'Ad-hoc class; spaces or `.` separate multi-character members'],
        ['th|θ  or  |ts', 'Digraph (`|ts` keeps spelling while treating `ts` as one unit)'],
        ['[+asp] = ph th kh', 'Features apply line-by-line; `V[+back]` intersects, `V.[+back]` matches 2 units'],
        ['-* StageName', 'Stage snapshot: records intermediate form for test bench & language stages'],
        ['-@ RuleSet : A .. B', 'Include a slice of another rule set (up to 4 levels deep)']
      ]
    },
    {
      id: 'symbols',
      title: 'Positions & Replacements',
      desc: 'Keyboard `g` and IPA `ɡ` match equivalently; escape literal symbols with backslash (`\\?`, `\\σ`).',
      rows: [
        ['#', 'Word start or word end boundary'],
        ['σ', 'Syllable boundary (e.g. `d > t / _σ` syllable-final devoicing)'],
        ['ˈ / ˌ', 'Primary / secondary stressed syllable onset'],
        ['C1C1 > C1', 'Numbered class capture: same index = same segment'],
        ['[ptk] > [bdg]', 'Positional mapping; segmented `V_[+asp] > Vː_[-asp]` supported'],
        ['\\  /  2', 'Replacement `\\` reverses (metathesis), `2` duplicates'],
        ['(x) / x|y / ?', 'Optional / alternation / arbitrary gap in context'],
        ['@morpheme', 'References all allomorphs of a morpheme']
      ]
    },
    {
      id: 'stress',
      title: 'Stress Rules',
      desc: 'Clauses are tried left-to-right; first match assigns `ˈ` or `ˌ`. Syntax: `<POS> (syllables) pos nucleus / ctx - exc`.',
      rows: [
        ['ˈ = -2', 'Fixed penultimate stress'],
        ['ˈ = -2 {Vlong} , -2 / _CC , -3', 'Latin-style weight-sensitive stress'],
        ['ˈ = @ , <pron> 0 , 1', '`@` honors entry special stress; `0` = unstressed'],
        ['ˈ = -2 , -1 | · -1', 'Split compounds at `·`; primary stress on last part, secondary on others']
      ]
    },
    {
      id: 'places',
      title: 'Script Mapping & @glyphs',
      desc: 'Script mapping rules support full syntax plus `@glyphs` to auto-expand the glyph table.',
      rows: [
        ['@glyphs', 'Auto-expands glyph transliteration table (longest match first)'],
        ['\\? > ⸮', 'Escape punctuation characters with backslash'],
        ['a > / C_', 'Abugida pattern: add virama on final C, strip inherent `a`, then `@glyphs`']
      ]
    },
    {
      id: 'allomorph',
      title: 'Allomorph Environments',
      desc: 'Write only the environment (`_` is the morpheme). Can also filter by grammatical dimension values or match spelling-only / IPA-only.',
      rows: [
        ['V_', 'Suffix after a vowel-final stem'],
        ['_CC / _C1C1', 'Prefix before a cluster or geminate'],
        ['(blank)', 'Default fallback allomorph']
      ]
    },
    {
      id: 'adjust',
      title: 'Paradigm Tweaks, Conditions, Patterns & Infixes',
      desc: 'Affix & tweak steps support conditional branching; tweaks also accept 4 literal shorthands.',
      rows: [
        ['-at / +u / ^-e / ^+a', 'Shorthands: trim end / add end / trim start / add start'],
        ['{FEM:g|k} / {FEM+PL:ae|o}', 'Conditional branch by entry feature or slot dimension (`,` OR, `+` AND)'],
        ['C1aC2aC3 / maCCuC', 'Non-concatenative root-and-pattern template'],
        ['V1 / C-1 / <C-1 / 2', 'Infix after 1st V / after last C / before last C / after 2nd segment']
      ]
    }
  ]
};
