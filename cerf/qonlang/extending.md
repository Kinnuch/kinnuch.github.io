---
layout: qonlang-guide
permalink: /cerf/qonlang/extending/index.html
title: Qonlang · 插件与 MCP
description: 千语集对外的几块：插件（检视器面板、导航页、命令、导入导出、构形生成器）、自带的「界面翻译」插件（把界面文案逐条翻成自己的语言）、MCP 服务（让 Claude、Cursor 这类 LLM 客户端查词、跑音变、在你确认后改项目）。
lang: zh
section: extending
slug: extending
---

<div class="q-mod-head">
  <div class="q-mod-top">
    <h1 class="q-mod-title">插件与 MCP <span class="q-badge q-badge-accent">128 个 MCP 工具</span></h1>
    <div class="q-mod-actions">
      <button type="button" class="q-btn q-sm" data-hotspot="ex-plug">界面翻译 &amp; 1.4.0 发声支持</button>
      <button type="button" class="q-btn q-primary q-sm" data-hotspot="ex-mcp">连接 Claude / Cursor (MCP)</button>
    </div>
  </div>
  <div class="q-mod-hint"><strong>扩展与 AI 协作中心：</strong>在「设置 → MCP与插件」开启官方内置插件（界面翻译、发声支持）、加载自写 JS 插件，或启动本机 128 工具 HTTP MCP 服务安全协同编辑！</div>
</div>

<section class="q-stage" id="stage-extending-plugins" data-stage-title="设置 → MCP 与插件：128 工具本地 MCP 服务、内置「界面翻译 / 发声支持」与插件管理">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> 设置 → MCP 与插件：128 工具本地 MCP 服务、内置「界面翻译 / 发声支持」与插件管理</div>
    <span class="q-stage-tip">点击图片里的编号箭头、虚线框或下方卡片，在右侧检视器查看步骤与示例 →</span>
  </div>
  <figure class="q-annot" data-shot="extending-plugins" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/zh/extending-plugins.webp" alt="设置 → MCP 与插件：128 工具本地 MCP 服务、内置「界面翻译 / 发声支持」与插件管理" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>

<div class="q-doc-body" markdown="1">

# 插件与 MCP

千语集内置「界面翻译」和「发声支持」两款插件，默认关闭。可以在「设置 → MCP与插件」中启用。桌面版还支持安装 JavaScript 插件和连接 MCP 客户端。

## 1. 插件 {#plugins}

### 装一个插件 {#install}

插件放在一个固定目录里，一个插件一个文件夹：

```
<插件目录>/
  my-plugin/
    plugin.json     ← 插件的身份证
    index.js        ← 入口，一个 ES 模块
```

打开「设置 → MCP与插件」，选择「已安装的插件」，在检视器里点击「打开插件目录」。Windows 上通常是 `%APPDATA%\Qonlang\plugins`。放入插件文件夹后回到这里，点击「重新载入」。选择列表中相应的插件，可在检视器里启用或关闭。关闭插件时，它注册的面板、命令、导入导出和生成器会一起移除。

> **插件跟千语集同权限跑。** 它能读写你的项目、调用浏览器里的一切。装别人的插件前先看一遍代码——这一点跟装浏览器扩展一样。

`plugin.json`：

| 字段 | 说明 |
|---|---|
| `id` | 唯一标识（小写字母、数字、连字符）；不写就用文件夹名 |
| `name` | 显示的名字 |
| `version` `description` `author` | 都是可选的，显示在设置里 |
| `main` | 入口文件，默认 `index.js` |

`index.js` 两种写法都行：默认导出一个带 `activate(qonlang)` 的对象，或者直接用全局 `window.qonlang`。

```js
export default {
  activate(qonlang) {
    qonlang.ui.toast('插件载入了')
  },
  deactivate() {
    // 关掉插件时调用；一般不用写
  }
}
```

### 五个扩展点 {#extension-points}

**① 检视器面板**：在右侧检视器里加一块。`sections` 限定只在某几个模块里出现（不写就处处都有）；`render` 拿到一个 DOM 节点自己画，上下文（项目、当前语言、当前模块、选中的词条）变了会重画一次，返回一个函数就是收尾。

```js
qonlang.ui.addView({
  id: 'stats',
  title: '词长统计',
  sections: ['lexicon'],
  render(el, ctx) {
    const words = ctx.project.lexemes.filter((l) => l.languageId === ctx.languageId)
    el.textContent = `${words.length} 个词`
  }
})
```

**② 导航页**：`where: 'page'` 时它变成左侧导航里的一页，`icon` 是导航上显示的那一个字。

**③ 命令**：注册到 `Ctrl+K` 命令面板，搜标题就能找到。

```js
qonlang.commands.register({ id: 'count', title: '数一数词条', run() { … } })
```

**④ 导入 / 导出格式**：出现在词库页的「导入」「导出」菜单里。导入会先让用户挑文件（按 `extensions` 过滤），把文本交给你；导出把你返回的字符串交给保存对话框。

```js
qonlang.io.registerExporter({ id: 'tsv', name: '导出 TSV', extension: '.tsv', run: (ctx) => '…' })
qonlang.io.registerImporter({ id: 'tsv', name: '导入 TSV', extensions: ['.tsv'], run(text, ctx) { … } })
```

**⑤ 构形生成器**：[构形](/cerf/qonlang/paradigms/)的槽位生成器里会多一种「插件」，由你的函数算出这一格的形式。拿到的是项目、词条、这一格的取值和词干。

```js
qonlang.rules.registerGenerator({ id: 'reverse', name: '倒过来写', run: (ctx) => [...ctx.stem].reverse().join('') })
```

### API 一览 {#api}

| 写法 | 做什么 |
|---|---|
| `qonlang.apiVersion` | 这套 API 的版本号，加了新东西会 +1 |
| `qonlang.project` | 当前项目（没打开时是 `null`） |
| `qonlang.languageId` | 顶栏的「当前语言」 |
| `qonlang.edit(fn)` | 改项目：在回调里改，改完自动记进撤销栈、标记未保存 |
| `qonlang.save()` | 保存项目 |
| `qonlang.lexicon.search(query, {languageId, limit})` | 按顶栏那套[搜索语法](/cerf/qonlang/#通用操作习惯)找词条 |
| `qonlang.lexicon.get(id)` / `.add({lemma, definition})` | 取一条 / 加一条 |
| `qonlang.lexicon.forms(lexeme)` | 这个词按构形推出来的全部形式（只算，不写回） |
| `qonlang.sounds.run(words, {ruleSetName, from, to})` | 跑一套[音变](/cerf/qonlang/sound-changes/)，返回每个阶段的形式 |
| `qonlang.corpus.analyze(text)` / `.add(text, {translation})` | 分析一句话 / 加一句进语料 |
| `qonlang.ui.toast(msg)` `.error(msg)` `.go(section)` | 提示、报错、跳模块 |
| `qonlang.util.newId()` | 生成一个 id |

仓库里的 `docs/plugin-example/` 是一个把五个扩展点各用一遍的完整示例，复制进插件目录就能跑。

### 发声支持 {#pronunciation-audio}

在「已安装的插件」下选择「发声支持」，在检视器里勾选启用。回到词库录入自己的词条录音，点击发音旁的喇叭即可播放。插件只播放已附加的音频，不会根据 IPA 合成语音。支持的格式和分享注意事项见[词条录音](/cerf/qonlang/lexicon/#entry-audio)。

## 2. 界面翻译（自带插件） {#ui-translate}

内置的**界面翻译**插件把软件里能翻的每一条文案列出来，让你逐条翻成自己的语言——翻好的就是一种新的界面语言，跟自带的九种摆在一起。

这个插件默认关闭。打开「设置 → MCP与插件」，在「已安装的插件」中选择「界面翻译」，然后在右侧检视器勾选它。导航栏会出现「界面翻译」入口，取消勾选即可隐藏。

### 新建一份翻译 {#ui-new}

首次进入时，右侧检视器会显示新建表单。已有译文时，点击「新建翻译」即可再建一份。填写下列选项，查看字标预览，然后点击「新建」。

| 项 | 说明 |
|---|---|
| 语言名称 | 显示在语言选单里的名字 |
| 兜底语言 | 没译到的条目按这种语言显示（界面不会露出键名），翻译时默认也拿它当原文 |
| 用什么文字写 | **拉丁字母**就用软件自带的字；**自己的文字**要指定一款[字体库](/cerf/qonlang/skin/#6-字体库)里装好的字体，整套界面就用那套字显示 |
| 文字从右往左写 | 像阿拉伯语那样：只有文字本身从右往左，导航、检视器的位置不动 |
| 软件名称字标 | 开始页左上角和「设置 → 其他设置 → 关于」里「千语集 / Qonlang」那几个字换成什么：写一段文字（用这份翻译的字体显示），或者点「替换为图片…」换成一张图（小于 300 KB）。左边的 QL 图标不换；留空就用软件自带的字标 |

要修改已有翻译，选择上方的语言，再点击旁边的「设置」。在右侧检视器里可以调整名称、字体、书写方向和字标，并比较修改前后的效果。

### 逐条翻 {#ui-edit}

左侧按模块列出分类和翻译进度。点击分类，再选择一条文案。列表每页最多显示 100 条，可用底部箭头翻页。右侧检视器显示原文和译文输入框。「调整前」显示原有译文，原来未翻译时显示兜底语言的内容。「调整后」随输入更新。使用检视器上方的箭头可以逐条切换。

- 在「原文显示为」选择用来对照的语言，例如英语或日语。这不会改动兜底语言。
- 勾选「仅显示未翻译的条目」可以集中处理剩下的文案。开始输入后，当前条目会一直保留到你切换条目或调整筛选条件。
- 搜索框按**键名、原文、译文**一起搜。
- 原文里的 `{n}`、`{name}` 这种占位符**要原样留在译文里**，少了会用黄字提醒——它们在软件里会被换成真正的数字和名字。
- 译文随手就存，不用点保存；正用着这一种语言时，界面当场跟着变。
- 软件更新后，原文改过的条目会标为「原文已变动」。勾选「仅显示原文有变动的条目」，选择一条即可在检视器里对照翻译时的原文。修改译文会自动清除标记。原有译文仍适用时，点击「译文不用改」即可。0.12.3 之前的译文没有记录原文，不显示这种标记。

### 用起来、发给别人 {#ui-use}

- 选择翻译语言，点击旁边的「设置」，在检视器里点击「使用该语言」即可切换。也可以从语言选单切回原来的界面。
- **导出**：存成一个 `.qonlang-ui.json`，发给别人；对方点「导入」就能用。
- 译文存在**本机偏好**里，不进项目文件；重装软件前记得导出一份。

## 3. MCP {#mcp}

MCP（Model Context Protocol）是 LLM 客户端接外部工具的通用协议。千语集内置了一个 MCP 服务：**打开之后，Claude、Cursor 这类客户端就能直接查你的词库、跑你的音变、看构形推导，并且在你点头之后改项目**。

### 打开与连接 {#mcp-setup}

在桌面版打开「设置 → MCP与插件」。在「MCP 服务」下选择「允许 LLM 接入」，然后在检视器里勾选它。

- 服务只监听本机的 **127.0.0.1**。默认端口是 7421，需要更改时选择「端口」。填写 0 可自动选择空闲端口。
- 服务会生成一个令牌。没有令牌的请求将收到 401。请只向可信客户端提供令牌。
- 启动后，在「MCP 服务」下选择「MCP配置」，点击检视器中的「复制地址与令牌」，即可取得客户端配置。

客户端那边填成这样（Claude Desktop、Claude Code、Cursor 都认这种 HTTP 形式）：

```json
{
  "mcpServers": {
    "qonlang": {
      "type": "http",
      "url": "http://127.0.0.1:7421/mcp",
      "headers": { "Authorization": "Bearer <你的令牌>" }
    }
  }
}
```

工具使用当前打开的项目，切换项目无需改动配置。有调用记录时，选择「MCP 服务」下的「最近调用」即可在检视器中查看。

### 128 个内置工具 {#mcp-tools}

从 1.3.4 起，千语集桌面版提供 **128 个内置 MCP 工具**，其中 68 个用于读取或试算，60 个用于写入、执行操作或访问需确认的信息。原有 9 个工具的名称和调用方式保留。更新后如果客户端仍显示旧清单，请重启千语集，并让客户端重新连接或刷新工具列表。

打开「设置 → MCP与插件」，在「MCP 服务」下选择「工具清单」。展开检视器中的清单，按工具名称或用途搜索，或按「读取与试算」「操作与写入」「始终确认」筛选。你也可以直接用自然语言说明任务。

> 先查当前工程，找出没有释义的词。只列出结果，不要修改。
>
> 在文档中查找这个词出现的段落，再给我看添加旁注的方案。
>
> 把两篇文档复制到指定文件夹。先告诉我会复制哪些内容，等我确认再执行。

| 模块 | 可以做什么 | 工具名称 |
|---|---|---|
| 工程与窗口 | 查看状态和最近工程，新建、打开、保存、关闭、写恢复快照、撤销、重做，或切换模块并定位记录。 | `workspace_status`、`list_recent_projects`、`open_project`、`create_project`、`save_project`、`close_project`、`snapshot_project`、`undo`、`redo`、`navigate` |
| 应用偏好与学习包 | 设置主题、字符收藏、文档工具栏、课程、级别和学习包显示项。导出工程、学习包或单篇文档时由你选择存放位置。 | `get_preferences`、`update_preferences`、`get_study_settings`、`update_study_settings`、`export_project` |
| 查询与批量操作 | 查看字段与引用。按 ID 读取、添加、修改、删除或排序，预演一批操作后再提交。 | `list_collections`、`describe_collection`、`record_references`、`get_project_settings`、`update_project_settings`、`preview_changes`、`apply_changes`、`list_records`、`get_record`、`create_record`、`update_record`、`delete_record`、`reorder_record` |
| 词库与词源 | 查词和附例，管理词条、词源、词间关系及义项关联。修改高级字段请用 update_record。 | `project_info`、`search_lexicon`、`get_entry`、`add_entry`、`update_entry`、`delete_entry`、`find_entry_examples`、`get_entry_graph`、`compare_related_entries`、`get_entry_etymology`、`set_entry_sources`、`set_entry_relation`、`set_sense_example` |
| 语言与音系 | 编辑语言、转换拼写和 IPA、分析音节重音和声调、检查配列、生成候选词、批量计算发音。 | `list_languages`、`get_language`、`add_language`、`update_language`、`delete_language`、`convert_orthography`、`analyze_phonology`、`analyze_tones`、`check_phonotactics`、`generate_words`、`preview_pronunciations`、`apply_pronunciations` |
| 音变与演化 | 管理规则集，检查或转换规则，比较修改前后结果，查看各阶段对应，向目标语言生成词条。 | `list_rule_sets`、`get_rule_set`、`add_rule_set`、`update_rule_set`、`delete_rule_set`、`validate_sound_rules`、`convert_sound_rules`、`run_sound_changes`、`preview_sound_changes`、`sound_chain`、`preview_evolution`、`apply_evolution` |
| 语素与构形 | 编辑异体形、构形和生成步骤。试算、核对手填词形、反推或批量写回。 | `list_morphemes`、`get_morpheme`、`add_morpheme`、`update_morpheme`、`delete_morpheme`、`list_paradigms`、`get_paradigm`、`add_paradigm`、`update_paradigm`、`delete_paradigm`、`derive_forms`、`preview_paradigm`、`apply_paradigm`、`reconcile_paradigm`、`reverse_derive` |
| 文字与字形 | 管理文字、试写和查看映射。字形、附标、笔画、字偶与部件可按集合编辑。字体分块返回。 | `list_scripts`、`get_script`、`add_script`、`update_script`、`delete_script`、`transcribe_script`、`glyph_mapping`、`export_script_font` |
| 语料、短语和译文工作台 | 查询和编辑原文、译文及词块，切换分析、手动拆词、逐条或批量确认。工作台按已有数据给出候选与拼接草稿，需自行核对语法。 | `list_sentences`、`get_sentence`、`add_sentence`、`update_sentence`、`delete_sentence`、`list_phrases`、`get_phrase`、`add_phrase`、`update_phrase`、`delete_phrase`、`search_corpus`、`search_phrases`、`gloss_sentence`、`get_text_analysis`、`preview_reanalysis`、`reanalyze_texts`、`set_token_analysis`、`confirm_text_analysis`、`compare_sentences`、`translation_workbench` |
| 文档 | 管理 Markdown、HTML 和 LaTeX 文档，预览正文，查找段落和引用，以对应格式插入链接、嵌入、标记、脚注与旁注。 | `list_documents`、`get_document`、`add_document`、`update_document`、`delete_document`、`inspect_document`、`preview_document`、`list_document_targets`、`edit_document_range`、`insert_document_reference`、`insert_document_anchor`、`edit_document_note` |
| 目录、导入与统计 | 浏览、复制或移动目录与记录，预览和提交导入、分批导出、查看统计、数据质量与同源对照。 | `browse_directory`、`manage_directory`、`preview_import`、`import_data`、`export_data`、`language_stats`、`check_data`、`compare_cognates` |

### 查看和编辑工程数据 {#mcp-records}

先调用 `workspace_status` 查看当前窗口，再用 `project_info`、`list_collections` 取得工程、语言和集合信息。`describe_collection` 接受集合名，返回创建时的必填字段、默认值和嵌套格式。工程资料、工程设置另用 `meta` 和 `settings` 查询。

34 个可管理集合按用途分组如下。

- 语言与音系　`languages`、`languageGroups`、`stages`、`dialects`、`phonemes`、`classes`、`features`、`digraphs`、`orthographies`、`tones`、`pitchPatterns`、`clusterSplits`。
- 文字　`scripts`、`glyphs`、`components`、`glyphPresets`。
- 词库、语素、音变与构形　`lexemes`、`senses`、`images`、`posList`、`categories`、`categoryValues`、`customFields`、`morphemes`、`morphemeSlots`、`ruleSets`、`paradigms`、`variants`。
- 内容与导出　`sentences`、`phrasebook`、`docs`、`folders`、`abbreviations`、`exportTemplates`。

通用工具使用 `collection` 选择集合。新建子记录要传 `ownerId`，例如新建字形时传所属文字的 ID。使用 `id` 定位记录，缩写表用 `abbr`，多合字母用 `from`。查询列表可传 `offset` 和 `limit`，按返回的 `nextOffset` 翻页。读取长文档、字形或大字段时，若返回 `chunk`，按下一偏移量拼接，再根据 `encoding` 读取纯文本或解析 JSON。

新建和修改记录时，`data` 里只写要改的字段。多语言文本按语言代码填写，例如 `{"zh":"说明","en":"Description"}`。对象默认逐层合并，数组整体替换。用 `replaceFields` 指定需要整体替换的对象字段，`unset` 删除可选字段。词条高级字段可通过 `update_record` 修改。源代码定位和分片按 UTF-16 代码单元计数。

### 批量预演与提交 {#mcp-batch}

下面的示例先新建文件夹，再把新文档放进去。把参数交给 `preview_changes` 即可预演，工程不会改变。

```json
{
  "operations": [
    {
      "action": "create",
      "collection": "folders",
      "as": "folder",
      "data": {
        "name": "语法笔记"
      }
    },
    {
      "action": "create",
      "collection": "docs",
      "data": {
        "title": "音系入门",
        "format": "markdown",
        "markdown": "## 音位表",
        "folderId": {
          "$ref": "folder"
        }
      }
    }
  ]
}
```

核对后，将相同的 `operations` 连同返回的 `projectId`、`revision` 交给 `apply_changes`。可在同一批中用 `as` 和 `$ref` 引用新建的记录，预演时的临时 ID 不供后续批次使用。每批最多 100 项，其中一项失败则整批不写入。写入后可以一次撤销。

删除前可用 `record_references` 检查引用。默认拒绝删除有引用的记录。明确选用 `onReferences: "detach"` 时可解除部分关联，仍无法清理的关联会阻止操作。文档中可能保留失效链接。删除文件夹会把未删除的内容移到上级。

用 `browse_directory` 预演复制或移动，传入 `action`、`items` 和 `targetFolderId`。确认后把原参数和返回的工程 ID、版本交给 `manage_directory`。详情见[文档 MCP 操作](/cerf/qonlang/docs/#mcp-document-tools)。

### 批量导入、导出与检查 {#mcp-exchange}

**先预览，再导入。** 请把内容直接交给 `preview_import`。它会在临时副本里试导入，返回列映射、最多 8 条样例和新增、更新、跳过的数量。工具不会读取本机路径或下载网址。省略 `languageId` 时使用当前语言，多语言表格请按语言分批提交。

例如，想把下面的测试行加到词库，可以先用这些参数调用 `preview_import`。

```json
{"target":"lexemes","format":"csv","text":"lemma,notes\nTEST_01,import check"}
```

请核对 `sample`、`created`、`updated` 和 `skipped`。确定要写入时，取返回的三个字段调用 `import_data` ✎，把下例中的占位符换成实际值。

```json
{"target":"lexemes","languageId":"<languageId>","previewId":"<previewId>"}
```

没有可写入的记录时，`previewId` 为空。每个工程保留最近 4 份有效预览，10 分钟后过期。提交成功、工程内容变化或切换工程后，请重新预览。

| 数据 | 导入方式 | `export_data` 可用格式 |
|---|---|---|
| 词条 `lexemes` | 默认追加。显式传入 `overwriteExisting: true` 时，按词头和提供的词类唯一匹配，合并非空字段。匹配有歧义时另建词条并报告 | `csv`、`tsv`、`lines`、`markdown`、`html` |
| 语素 `morphemes` | 表格里的形式列可用 `form` 作表头，手动映射时选 `lemma` | `csv`、`tsv`、`lines` |
| 例句 `sentences`、短语 `phrasebook` | 自动跳过原文为空或重复的记录。也能读回千语集导出的对应 JSON | `csv`、`tsv`、`lines`、`json`。例句另支持 `leipzig`、`markdown`、`html`、`latex` |
| 文档 `docs` | 在 `documents` 中传入形如 `{"name":"intro.md","content":"# Intro"}` 的对象，或在 `text` 中传入它们组成的 JSON 数组。也可导入 `.tex` 源码。HTML 仅导入安全的静态正文 | `json`，包含文件名与正文 |

前三行都支持 CSV、TSV 和逐行文本（`lines`）。表格默认有表头，逐行文本默认没有。识别不准时，请用 `hasHeader` 指明是否有表头，再按列顺序传入 `columns`，如 `["lemma","definition:en","","tags"]`，空字符串表示跳过这一列。每批最多 500 条数据、80 列或 40 篇文档，输入内容合计不超过 256000 个 UTF-16 代码单元。

**导出文本。** 用 `{"target":"sentences","format":"markdown","limit":20}` 调用 `export_data` 可导出前 20 条例句的行间注释，也可以用 `ids` 选定记录。每批最多 500 条，每次最多返回 64000 个 UTF-16 代码单元。若 `nextStart` 不为空，保持其它参数不变，将其作为 `start` 继续请求，按顺序拼接各段 `text`。本批完成后，把 `nextOffset` 作为 `offset` 并去掉 `start` 取下一批。每批都是独立的文件内容。

LaTeX 文档使用 `format: "latex"`。`preview_document` 可预览源码，插入链接、引用和注释时沿用 LaTeX 语法。读取带录音的词条时，MCP 只返回录音文件名，不会回传音频内容。

**核对数据。** 以下查询都不会修改工程。

- 用 `{"target":"sentences"}` 调用 `language_stats` 查看语料统计，再加上 `"breakdown":"unresolved"` 查看未识别的词形。词库和语素的可用分组也列在结果的 `breakdowns` 中。
- 用 `{"target":"lexemes","kind":"noDefinition"}` 调用 `check_data` 查缺释义的词条，也可以查重复、缺译文、未分析的例句和部分失效引用。结果附记录 id，便于逐条核对。
- 用 `{"lexemeId":"<id>"}` 调用 `compare_cognates`，按已记录的词源列出同源组。把某组的 `root.key` 作为 `rootKey` 再查，即可查看成员、词源路径、构成和拼写对应。最多列 12 组，每组最多 40 个词。

以上列表用 `offset` 和 `limit` 翻页。默认每页 20 条，最多 100 条。

### 写操作与安全 {#mcp-safety}

- 普通写入默认需确认。窗口按操作列出工程、记录名称、修改前后的内容和删除影响。导入会显示数量与样例。原始参数默认收起，需要核对时可展开「查看技术详情」。
- 关闭普通写入确认后，删除记录、查看最近工程、打开或保存工程、撤销、重做和修改本机偏好等操作仍需确认。等待确认期间若工程、语言或连接发生变化，旧请求会被拒绝。一次只接受一个待确认的写入请求。
- 记录修改可以在工程内撤销。保存和导出是独立操作，文件位置通过应用的系统对话框选择。关闭工程不会直接丢弃未保存的内容。只读工程不接受工程写入和受保护的数据导出。
- 服务仅监听本机。只向信任的客户端提供令牌，切勿把令牌写进公开对话或示例。模型不能通过偏好工具取得令牌、关闭确认、设置外部模型密钥或安装插件。使用远程模型前，请确认你愿意将查询到的工程内容交给该客户端。

</div>
