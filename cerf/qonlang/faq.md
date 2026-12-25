---
layout: qonlang-guide
lang: zh
section: faq
slug: faq
permalink: /cerf/qonlang/faq/index.html
title: Qonlang · 常见问题 FAQ
description: 千语集（Qonlang）高频常见问题速查：每个常用功能在哪里、怎么操作、常见报错怎么处理。
---

<div class="q-mod-head">
  <div class="q-mod-top">
    <h1 class="q-mod-title">常见问题 FAQ <span class="q-badge q-badge-accent">v1.4.2 速查</span></h1>
    <div class="q-mod-actions">
      <a class="q-btn q-sm" href="/cerf/qonlang/">返回总览</a>
      <a class="q-btn q-primary q-sm" href="/cerf/qonlang/getting-started/">新手起步</a>
    </div>
  </div>
  <div class="q-mod-hint"><strong>快速定位功能入口：</strong>点击下方分类筛选问题，或在顶栏搜索框直接输入关键词（如「自动标音」「导出字体」「LaTeX」「MCP」「田野调查」）。</div>
</div>

<div class="q-faq-filter">
  <button type="button" class="q-btn q-sm active" data-faq-cat="all">全部问题</button>
  <button type="button" class="q-btn q-sm" data-faq-cat="start">起步与文件</button>
  <button type="button" class="q-btn q-sm" data-faq-cat="phon">音系与音变</button>
  <button type="button" class="q-btn q-sm" data-faq-cat="lex">词库、语素与构形</button>
  <button type="button" class="q-btn q-sm" data-faq-cat="script">自造文字与字体</button>
  <button type="button" class="q-btn q-sm" data-faq-cat="corpus">语料、短语与文档</button>
  <button type="button" class="q-btn q-sm" data-faq-cat="io">导入导出与扩展 MCP</button>
</div>

<div class="q-doc-body" markdown="1">

## 起步、保存与界面

<details class="q-faq-card" data-cat="start" id="faq-start-order" open>
  <summary>刚开始造语，应该按什么顺序用这些模块？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：首页 → 示例工程（先看 Aelith / Tsahun）</div>
    <p>推荐顺序：<strong>语言</strong>（建语言/语系）→ <strong>音系</strong>（点 IPA 音位表、生成 C/V、写正字法→IPA）→ <strong>词库 → 词类与维度</strong>（建词类与语法维度）→ <strong>词库 / 语素</strong>（录词与词缀）→ <strong>构形</strong>（自动变格变位）→ <strong>音变 / 文字 / 语料 / 文档</strong>。顺序不强制，随时可回头补改，模块之间自动联动。详见<a href="/cerf/qonlang/getting-started/#4-推荐的建库顺序">开始使用 · 建库顺序</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="start" id="faq-mac-win">
  <summary>Windows 提示「已保护你的电脑」或 macOS 提示「无法打开 / 已损坏」怎么办？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">系统安全拦截处理</div>
    <p>开源免费软件未购买商业签名证书。<strong>Windows</strong> 点「更多信息 → 仍要运行」；<strong>macOS 15+</strong> 双击一次后到「系统设置 → 隐私与安全性」点「仍要打开」；若提示「已损坏」，在终端运行 <code>xattr -cr /Applications/Qonlang.app</code> 即可。详见<a href="/cerf/qonlang/getting-started/#1-安装与启动">安装与启动</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="start" id="faq-multi-window">
  <summary>能不能把两个模块并排开在两个窗口里对照编辑？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：左侧导航栏 → 右键模块图标 → 在新窗口打开该模块（或直接把图标拖出窗口外）</div>
    <p>桌面版支持将任意模块分离成独立窗口，与主窗口共享同一份打开的工程数据，修改实时同步、撤销重做共通；点击独立窗口顶栏「回嵌主窗口」即可合并回来。详见<a href="/cerf/qonlang/getting-started/#working-positions">工作位置与模块窗口</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="start" id="faq-ipa-input">
  <summary>怎么快速输入国际音标（IPA）、附标或我自造的文字字符？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：任意输入框按 Ctrl+I（macOS 为 ⌘+I），或点击左侧底部键盘图标</div>
    <p>浮动字符面板打开后<strong>不会让输入框失焦</strong>，点一下直接插入光标处。支持按中文/英文特征搜索（如「卷舌」「nasal」）、悬浮点星标收藏（按 Ctrl+I 直达「收藏」页签）、在「组合」页签叠加多个附标，以及在「项目字符」页签一键输入当前语言的音位与自造字形。详见<a href="/cerf/qonlang/chars/">字符面板</a>。</p>
    <p>从任意页签都能搜索整个工程的字形。试着在 Aelith 示例中搜索 <code>ansuz</code>，查看结果标明的语言和文字，再点击 <code>ᚨ</code> 插入。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="start" id="faq-shortcuts">
  <summary>怎么自定义快捷键，或恢复默认快捷键？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：设置 → 快捷键</div>
    <p>在「快捷键」分区按名称或范围筛选命令，点击某一项后在右侧检视器按下新组合键即可绑定，也能随时清除或恢复默认。常用默认键：<code>Ctrl+K</code> 命令面板、<code>Ctrl+I</code> 字符面板、<code>Ctrl+\</code> 折叠检视器、<code>Alt+←</code> 返回上一位置、<code>Ctrl+Z/Y</code> 全局撤销/重做。详见<a href="/cerf/qonlang/settings/">设置</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="start" id="faq-games">
  <summary>怎么用自己的造语玩单词卡、Wordle 猜词或交叉填字？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：首页 → 小游戏（单词卡 / Sage 拼词 / 猜词 Wordle / 交叉填字）</div>
    <p>四款小游戏直接读取任意已有项目的词库出题，只读不改动项目，均支持键盘操作；「交叉填字」还能一键导出可离线填写的 HTML 网页和带线索的空白题盘图片发给朋友试玩。详见<a href="/cerf/qonlang/getting-started/#2-首页">开始使用 · 首页</a>。</p>
  </div>
</details>

## 音系与音变

<details class="q-faq-card" data-cat="phon" id="faq-fortis">
  <summary>怎么输入韩语紧音附标？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">字符面板 → 附标 → 强发音（紧音）</div>
    <p>先输入 <code>k</code>，再按 <code>Ctrl+I</code>（macOS 用 <code>⌘+I</code>），搜索「紧音」或 <code>U+0348</code>。点击 <code>◌͈</code> 即可得到 <code>k͈</code>。虚线圈只标记附标的位置，不会插入正文。 <a href="/cerf/qonlang/chars/">字符面板</a></p>
  </div>
</details>

<details class="q-faq-card" data-cat="phon" id="faq-auto-ipa">
  <summary>怎么让词库和语料自动标出 IPA 国际音标（含重音）？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：音系 → 正字法 → 编写「正字法 → IPA」规则 → 点击「为全部词条重新标音」</div>
    <p>先在「音系 → 音位」给多合字母音位（如 <code>ŋ</code>）填好正字法写法（<code>ng</code>），再到「正字法」用 <code>@phonemes</code> 自动生成规则并补充条件变音和重音规则（如 <code>ˈ = -2</code>）。在右侧测试框验证无误后，点「为全部词条重新标音」即可；手改过的不规则读音会被自动保护不覆盖。详见<a href="/cerf/qonlang/phonology/#3-正字法">音系 · 正字法</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="phon" id="faq-rule-preview">
  <summary>正字法规则的示例为什么没匹配到预期的词？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">音系 → 正字法 → 选择规则</div>
    <p>请先检查 <code>@phonemes</code> 的位置。若它把 <code>sh</code> 转成 <code>ʃ</code>，映射前的规则要匹配 <code>sh</code>，映射后的规则要匹配 <code>ʃ</code>。多词词条会逐词处理。如果提示示例加载失败，可以重新选择该规则。 <a href="/cerf/qonlang/phonology/">正字法规则</a></p>
  </div>
</details>

<details class="q-faq-card" data-cat="phon" id="faq-wordgen">
  <summary>怎么批量造出符合语言风格的新词？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：音系 → 配列与造词 → 勾选「参考词库」→ 点击「生成」</div>
    <p>先点「按音位表填充」填好合法起首、音节核和尾音（也可设非法序列与权重），然后勾选「参考词库」点「生成」。软件会学习现有词库的音节分布和音段习惯，生成的候选词可直接点击收入词库。详见<a href="/cerf/qonlang/phonology/#5-配列与造词">音系 · 配列与造词</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="phon" id="faq-evolve">
  <summary>怎么把祖语的整个词库按音变规则一键演化成子语言？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：音变 → 写好规则并插入「-* 阶段名」绑定语言 → 点击底部「推导词库中的所有单词」</div>
    <p>在规则集里用 <code>-* 阶段名</code> 记录节点，在右侧检视器把阶段绑定到源语言和目标语言（或某历时阶段），再点底部「推导词库中的所有单词」。可先预演结果再写入，软件会自动填好词源链和历史形式，不满意按 <code>Ctrl+Z</code> 整批撤销。详见<a href="/cerf/qonlang/sound-changes/#7-整库演化">音变 · 整库演化</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="phon" id="faq-chain">
  <summary>怎么直观查看哪些音合并了、哪些音分裂了（音变链图与双向对应表）？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：音变 → 底部视图切换 → 点击「链图」</div>
    <p>「链图」视图自动跟踪每个音段在各阶段间的分裂、合并、保留与脱落，并可手动把任意规则边界加为比较列；下方同时给出「按早期音查去向」和「按晚期音查来源」两张同步联动的双向对应表及例词。详见<a href="/cerf/qonlang/sound-changes/#1-规则集">音变 · 链图</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="phon" id="faq-simul">
  <summary>两条音变互相影响（比如 a &gt; b 和 b &gt; a 互换）怎么防止连锁替换？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：音变 → 规则列表 → 点击「+ 新增同时组」（或源码写 <code>-( 名称 ... -)</code>）</div>
    <p>把需要同时生效的规则放进同一个「同时音变组」里，组内所有规则都只看进入该组时的原始输入，一次合成结果，互换不会彼此连锁。详见<a href="/cerf/qonlang/sound-changes/#rule-language">音变 · 规则语言</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="phon" id="faq-stages">
  <summary>一门语言有上古/中古/现代几个时期，怎么管理而不必拆成好几门独立语言？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：语言 → 选中语言 → 右侧检视器「历时阶段 → + 添加阶段」（或「合并为阶段」）</div>
    <p>给一门语言添加多个历时阶段（如 <code>CAe → Ae</code>），音变阶段快照可以直接绑到具体阶段，词条卡自动列出完整历史演变链。如果以前已经建成了父子相连的多门语言，可在最新一门的检视器直接点「合并为阶段」一键合并。详见<a href="/cerf/qonlang/languages/#历时阶段">语言 · 历时阶段</a>。</p>
  </div>
</details>

## 词库、语素与构形

<details class="q-faq-card" data-cat="lex" id="faq-custom-field">
  <summary>词条缺少我想要的字段（如「文化注释」「异体字」「拟音来源」），怎么自定义添加？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：词库 → 词类与维度 → 滚动到底部「检视器模块」</div>
    <p>新建自定义检视器模块，可选「文本」或「列表」类型、限定适用语言、指定套用哪套自造文字字体，并决定显示在词条卡的哪个位置。建好后自动支持词库列显示、顶栏 <code>字段=</code> 搜索以及 CSV 往返导入导出。详见<a href="/cerf/qonlang/lexicon/#1-子页与模式">词库 · 词类与维度</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="lex" id="faq-paradigm">
  <summary>怎么让构形自动生成每个名词/动词的全部变格变位表？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：构形 → 选维度 → 组装每格流水线 → 右侧「绑定词类」→ 词库批量推导</div>
    <p>先在「词库 → 词类与维度」建好词类和语法维度（数、格、时、人称等），再到「构形」勾选维度并给每个槽位配置前缀/后缀（可写 <code>@语素名</code> 与 <code>{阴:g|k}</code> 条件分支）/音变/微调步骤，在右侧绑定词类并用测试台验证，最后一键推导写入词库。详见<a href="/cerf/qonlang/paradigms/">构形指南</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="lex" id="faq-allomorph">
  <summary>同一个词缀根据前/后元音或不同格位有多种形式（如元音和谐 -lar / -ler / -lAn），怎么设？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：语素 → 选中语素切到「录入」→ 异体形 → + 添加异体形</div>
    <p>不要建多个语素，而是在同一个语素下添加多条异体形：既可填音系出现环境（并可选「仅按拼写 / 仅按 IPA / 两者均可」），也可点「+ 添加取值」限定在特定语法维度（如「与格」）下使用。在构形里写 <code>@-lAr</code> 就会自动挑选最匹配的一形。详见<a href="/cerf/qonlang/morphemes/#allo-values">语素 · 异体形</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="lex" id="faq-graph">
  <summary>怎么看一个词的词源谱系网络，或对比姊妹语的同源词？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：词库 → 选中词条 → 右侧词条卡顶部点击「关系图」→ 图谱工具栏点击「对比」</div>
    <p>关系图以当前词为中心展开所有祖语来源、派生词、复合词、同源词与自定义关系；如果存在跨语言同源词，点左上「对比」即可并排查看音变对应与语义演变。想直接对比两门语言整体，可在「语言」页按住 <code>Ctrl</code> 依次点击两门语言。详见<a href="/cerf/qonlang/lexicon/#graph">词库 · 关系图</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="lex" id="faq-merge-paths">
  <summary>两个同形词的演化路径不同，合并后能都保留吗？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">词库 → 录入 → 尝试合并</div>
    <p>可以。先核对中间态和义项，再点击「保留全部路径并合并」。例如 <code>bei → bek</code> 和 <code>blek → bek</code> 会分别保留，可在录入模式中逐条编辑。旧版合并时已经丢失的路径需要从合并前的备份找回。 <a href="/cerf/qonlang/lexicon/">词库</a></p>
  </div>
</details>

<details class="q-faq-card" data-cat="lex" id="faq-voice">
  <summary>怎么给词条添加和播放自己的录音？（1.4.0 新增）</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：设置 → MCP与插件 → 已安装的插件 → 勾选启用「发声支持」→ 回到词库录入页</div>
    <p>「发声支持」为默认关闭的内置插件。启用后在词库「录入」模式下即可附加、试听、更换或移除本地音频文件，点击发音旁的喇叭图标即可播放（录音随工程保存，不会根据 IPA 合成语音）。详见<a href="/cerf/qonlang/lexicon/#entry-audio">词库 · 词条录音</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="lex" id="faq-card-custom">
  <summary>词条卡里某些板块太小、顺序不顺眼或不想显示，哪里调？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：主题 → 词条卡</div>
    <p>可逐块勾选显示/隐藏（词头、义项、标签、词源、历史形式、词干、屈折形、关系、派生词、备注）、上下拖动改变顺序，以及用滑块单独调节每一块的像素字号，右侧实时预览真实词条效果。详见<a href="/cerf/qonlang/skin/#5-词条卡">主题 · 词条卡</a>。</p>
  </div>
</details>

## 自造文字与字体

<details class="q-faq-card" data-cat="script" id="faq-font-export">
  <summary>没有外部造字软件，能直接在千语集里画自造文字并导出 TTF/OTF 字体吗？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：文字 → 新建文字 → 字形表 → 点击「手写字形」或「从图片导入字符」→ 点击「导出字体」</div>
    <p>完全可以！内置矢量手写板支持防抖画笔、贝塞尔曲线、偏旁部件复用和低透明度临摹底图，也支持直接导入扫描/手绘图片描出轮廓；画完可配置上下左右叠加附标偏移和字偶群组（kerning），一键点「导出字体」生成标准 TTF/OTF 文件。详见<a href="/cerf/qonlang/script/#glyph-pad">文字 · 手写与导出字体</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="script" id="faq-abugida-rime">
  <summary>元音附标文字、音节文字竖排或 RIME 码表怎么在千语集里配置？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：文字 → 字形表「粘贴字符表」→ 映射规则（<code>@glyphs</code> / 音节拼合）→ 检视器勾选「竖排显示」</div>
    <p>已有 RIME <code>.dict.yaml</code> 可去掉词频列直接粘贴两列到「粘贴字符表」；音节文字在「映射规则」下方勾选「按音节拼合渲染」即可自动拼 CV/VC 与消音符；右侧检视器可勾选「竖排显示」和设置括号省略规则。详见<a href="/cerf/qonlang/script/#script-starter">附标与 RIME 迁移入门</a>。</p>
  </div>
</details>

## 语料、短语与文档

<details class="q-faq-card" data-cat="corpus" id="faq-gloss-fix">
  <summary>语料例句里某个词认错了、遇到同形词或没切对，怎么改？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：语料 → 鼠标悬浮该词点击卡片上的「改」，或点例句编辑打开行间编辑器</div>
    <p>悬浮词卡停留 2 秒会自动固定，有多个同形候选时直接并排切换；认错或未登录时点「改」搜正确词条/语素指定（默认只改分析挂接、不改原文），确认过的词会被优先用于后续例句分析。详见<a href="/cerf/qonlang/corpus/#4-悬浮词卡">语料 · 悬浮词卡</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="corpus" id="faq-intermediate-forms">
  <summary>怎样让语料识别词源里的中间态？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">词库 → 录入 → 词源 → 中间态</div>
    <p>例如在 <code>A</code> 的词源链 <code>C → B → A</code> 里登记 <code>B</code>，再分析含有 <code>B</code> 的例句，就能匹配到 <code>A</code>，原句仍写作 <code>B</code>。已确认的分析、现有词头和屈折形优先。 <a href="/cerf/qonlang/corpus/">语料分析</a></p>
    <p>先录入例句或短语，再补中间态也可以。自动更新会保留手工标注和已确认的结果。如需手动检查例句中未确认的词，请点击「自动分析」。</p>
    <p>浏览旧工程的语料或短语时，千语集会尝试补齐之前缺失的匹配。如果顶栏因此显示「未保存」，请核对新匹配并保存工程。原文不会改动。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="corpus" id="faq-workbench">
  <summary>想把一句中文/英文翻译成我的造语，软件能辅助找词和选变格吗？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：语料或短语 → 右侧检视器「译文」旁点击「工作台」</div>
    <p>在「译文工作台」输入中文/英文译文，软件自动从词库捞出候选词供你拖进草稿排语序；点击草稿中的任意词片立刻展开「附着台」，一键挑该词的构形（格/时/人称）或挂接词缀/小品词；缺词时点提示按钮直接跳词库新建，回来草稿不丢。详见<a href="/cerf/qonlang/corpus/#workbench">语料 · 译文工作台</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="corpus" id="faq-corpus-zip">
  <summary>怎么一次把多条例句批量导出为莱比锡 Gloss / Markdown / HTML / LaTeX？（1.4.0 新增）</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：语料列表或右侧共享目录视图 → 多选例句 → 点击批量导出</div>
    <p>支持 Ctrl/Shift 或框选多条例句，一次导出为莱比锡纯文本、Markdown、HTML 或 LaTeX，可选「合并为一个文件」或「每条单独一个文件打包为 ZIP」（同时保留原有 CSV/JSON）。详见<a href="/cerf/qonlang/corpus/#batch-examples">语料 · 批量导出</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="corpus" id="faq-doc-embed">
  <summary>怎么在文档里嵌入词条、例句、音变试算，找不到词条时能直接新建吗？（1.4.0 新增）</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：文档 → 工具栏点击「嵌入」图标（或手写 <code>[[词头]]</code> / <code>[[例句:…]]</code>）</div>
    <p>支持嵌入词条、语素、语言、音位、正字法、文字、音变规则集/试算、构形、例句、短语和其他文档共 11 类内容。1.4.0 起搜索不到目标时，直接点结果下方的「新增」按钮原位建好并嵌入光标处，按一次 <code>Ctrl+Z</code> 可同时撤回新建与嵌入。详见<a href="/cerf/qonlang/docs/#links">文档 · 嵌入与项目链接</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="corpus" id="faq-doc-lookup">
  <summary>在文档里查不到词，能直接补进词库吗？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">文档 → 选中正文里的词，或悬停在未匹配的词条链接上</div>
    <p>点击词卡上的「新增」按钮，核对拼写和语言，填写释义后保存。新词卡会在原处打开，正文和选区保持原样。只读工程中不显示这个按钮。 <a href="/cerf/qonlang/docs/#editing-modes">文档查词</a></p>
  </div>
</details>

<details class="q-faq-card" data-cat="corpus" id="faq-latex">
  <summary>怎么用 LaTeX 写语法书、实时预览并导出到 Overleaf？（1.4.0 新增）</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：文档 → 右侧检视器「正文格式」选 LaTeX → 顶部切「分栏」→ 底部「导出 LaTeX 工程（ZIP）」</div>
    <p>支持导入 <code>.tex</code>/<code>.latex</code> 与图片、原生 LaTeX 工具栏及内置安全预览（支持常用命令、表格、KaTeX 公式、交叉引用、脚注与旁注；不运行宏包）。导出 ZIP 内含 <code>main.tex</code> 与全部附图，直接上传 Overleaf 选 XeLaTeX 即可编译。详见<a href="/cerf/qonlang/docs/#latex">文档 · LaTeX 排版</a>。</p>
  </div>
</details>

## 导入、导出、备份与扩展（插件 / MCP）

<details class="q-faq-card" data-cat="io" id="faq-import-csv">
  <summary>我之前在 Excel / 表格 / Lexicanter 里录了几百个词，怎么导入？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：词库 → 导入 → CSV / 表格… 或 Lexicanter 工程（首页「新建项目」也可直接选）</div>
    <p>选文件或直接复制粘贴表格都能导；向导支持列映射、自动识别 <code>n.</code> 词类标记和 <code>【古】</code> 语域标记，并在右侧检视器实时展示「导入样例」与「测试台」，确认无误点击导入才真正写入项目。详见<a href="/cerf/qonlang/lexicon/#7-导入">词库 · 导入</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="io" id="faq-field-sheet">
  <summary>怎么导出带例句的 Excel 词库与语料双工作表（田野调查速查表）？（1.4.0 新增）</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：设置 → 项目设置 → 导出 → 田野调查速查表</div>
    <p>导出包含「词库」与「语料」两张冻结首行工作表的 <code>.xlsx</code> 文件；导出前可在右侧检视器勾「仅看缺少例句的词条」，逐词替换、清空或恢复自动推荐例句（不影响原词库和语料数据）。详见<a href="/cerf/qonlang/settings/#field-sheet">设置 · 田野调查速查表</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="io" id="faq-share">
  <summary>怎么分享作品又不怕别人改乱/搬走数据，或导出成背单词学习包？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：设置 → 项目设置 → 导出 → 纯欣赏副本 / 导出学习包（首页项目卡右键菜单也有）</div>
    <p><strong>纯欣赏副本</strong>是加密只读文件，打开后只能浏览、禁止导出与复制，保护你的造语成果；<strong>导出学习包</strong>生成 <code>.qstudy.json</code>，可配封面、分课课文、隐藏草稿、难度分级和录音，直接导入配套学习软件 <a href="https://github.com/Kinnuch/Qonsona" target="_blank" rel="noopener">Qonsona</a> 刷词复习。详见<a href="/cerf/qonlang/settings/#study-pack">设置 · 导出与学习包</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="io" id="faq-git-csv">
  <summary>怎么用 Git 管理项目版本，或把整个项目导出成一个表格批量修改？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：设置 → 项目设置 → 导出 → 导出为文件夹格式 / 导出为一个 CSV</div>
    <p>「导出为文件夹格式」把各模块拆成独立 JSON、纯文本规则与 <code>docs/*.md/.html/.tex</code>，非常适合 Git diff；「导出为一个 CSV」把整份工程无损打包进单个 CSV（长字体/图片自动分片不截断），在表格软件批量改完后直接用「打开项目」选该 CSV 即可完整读回。详见<a href="/cerf/qonlang/settings/#3-导出为文件夹格式或一个-csv">设置 · 文件夹与单 CSV</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="io" id="faq-translate">
  <summary>怎么把千语集整个界面翻译成我自己的造语（甚至用自造字体显示）？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：设置 → MCP与插件 → 已安装的插件 → 启用「界面翻译」</div>
    <p>启用后左栏出现「界面翻译」模块，可新建语言包、指定自造字体与软件名称字标、逐条对照原文翻译（自动标记软件更新后原文变动的条目），并导出 <code>.qonlang-ui.json</code> 分享给别人。详见<a href="/cerf/qonlang/extending/#ui-translate">插件与 MCP · 界面翻译</a>。</p>
  </div>
</details>

<details class="q-faq-card" data-cat="io" id="faq-mcp">
  <summary>怎么让 Claude / Cursor / Codex 等 AI 客户端通过 MCP 查词或协助整理项目？</summary>
  <div class="q-faq-ans">
    <div class="q-faq-path">入口：设置 → MCP与插件 → MCP 服务 → 开启「允许 LLM 接入」→ 复制地址与令牌</div>
    <p>仅监听本机 <code>127.0.0.1:7421/mcp</code> 且需 Bearer 令牌认证，内置 <strong>128 个工具</strong>（68 读/试算 + 60 写/操作），写入操作默认弹出人类可读确认清单并支持 <code>preview_changes</code> 预演与整批撤销。详见<a href="/cerf/qonlang/extending/#mcp-setup">插件与 MCP · MCP 接入</a>。</p>
  </div>
</details>

</div>
