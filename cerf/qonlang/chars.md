---
layout: qonlang-guide
permalink: /cerf/qonlang/chars/index.html
title: Qonlang · 字符面板
description: 千语集的 IPA 字符面板：肺部辅音表、元音图、附标与超音段、自由组合附标、最近与收藏、项目音位与字形，Ctrl+I 随处插入。
lang: zh
section: chars
slug: chars
---

<div class="q-mod-head">
  <div class="q-mod-top">
    <h1 class="q-mod-title">字符面板 <span class="q-badge">Ctrl+I 随处唤出</span></h1>
    <div class="q-mod-actions">
      <button type="button" class="q-btn q-sm" data-hotspot="ch-search">搜索音标与项目字符</button>
      <button type="button" class="q-btn q-primary q-sm" data-hotspot="ch-grid">不抢焦点插入 &amp; 星标收藏</button>
    </div>
  </div>
  <div class="q-mod-hint"><strong>随叫随到：</strong>任意输入框按 <code>Ctrl+I</code> 直接打开「收藏」页签，点击字符即插光标处不失焦，悬浮星标一键收藏，还含「组合」叠加附标和「项目字符」！</div>
</div>

<section class="q-stage" id="stage-chars-panel" data-stage-title="浮动字符面板：IPA 全表、特征检索、星标收藏、附标组合与项目字符">
  <div class="q-stage-head">
    <div class="q-stage-title"><span class="q-badge q-badge-accent">UI</span> 浮动字符面板：IPA 全表、特征检索、星标收藏、附标组合与项目字符</div>
    <span class="q-stage-tip">点击图片里的编号箭头、虚线框或下方卡片，在右侧检视器查看步骤与示例 →</span>
  </div>
  <figure class="q-annot" data-shot="chars-panel" data-w="1440" data-h="900">
    <div class="q-annot-canvas">
      <img src="/cerf/qonlang/assets/shots/zh/chars-panel.webp" alt="浮动字符面板：IPA 全表、特征检索、星标收藏、附标组合与项目字符" width="1440" height="900" loading="lazy">
      <svg class="q-annot-svg" viewBox="0 0 1440 900" aria-hidden="true"></svg>
      <div class="q-annot-pins"></div>
      <button type="button" class="q-annot-zoom">Zoom</button>
    </div>
  </figure>
  <div class="q-callouts"></div>
</section>

<div class="q-doc-body" markdown="1">

# 字符面板

字符面板是一个浮动窗口（可拖动、可缩放），点一个符号就插入到**最后聚焦的输入框**的光标处，不打断输入。任何页面都能用。

按 `Ctrl+I`（macOS 为 `⌘+I`）会直接打开「收藏」，并清空上一次的搜索。再按一次即可关闭。点导航栏的键盘图标则回到上次使用的页签。

把鼠标移到字符上，点右上角的空心星标即可收藏。再点实心星标即可取消。点星标不会插入字符。搜索结果、组合预览、最近使用和项目字符也都支持收藏。

辅音表、元音图的行列标题和非肺部音的分组名跟随界面语言。悬停这些名称即可查看英文原文。

## 1. 页签

在「拉丁扩展」的上标、下标分组中可插入独立的 Unicode 字符，例如小写 q 的上标 𐞥、小型大写音标的上标 𐞪 和下标 ₓ。数字、上下标运算符仍可从声调和常用符号区域找到。这些都是可复制的字符，显示效果取决于字体。[Unicode 官方字符数据](https://www.unicode.org/Public/17.0.0/ucd/UnicodeData.txt)

| 页签 | 内容 |
|---|---|
| 肺部辅音 | 按部位 × 方式的 IPA 表 |
| 非肺部音 | 搭嘴音、内爆音、挤喉音 |
| 元音 | 元音图 + 其他元音 |
| 附标 | 全部 IPA 附标（显示为 ◌̥ 形式） |
| 超音段 | 长音、重音、音节界等 |
| 声调 | 声调字母与曲拱符号 |
| 符号 | 其他常用符号 |
| 拉丁扩展 | 常见带变音的拉丁字母 |
| 组合 | 见下 |
| 最近 / 收藏 | 最近插入的字符和点星标保存的字符 |
| 项目字符 | 当前语言的**音位**和各套**文字的字形**，字形按该文字的字体显示 |

点击顶部搜索框的任意位置，即可按名称或特征搜索（「卷舌」「nasal」「voiced」）。移动面板时，拖动标题栏的空白处。悬停符号可查看名称与码位。例如「拉丁扩展」中的大写上标 S 是 `꟱`（U+A7F1），千语集内置了它的显示字形。

**查找项目里的字形。** 无论当前打开哪个页签，都可以在顶部搜索框查找工程中各个语言的文字。可以输入字符本身、字形名称、转写值或 Unicode 编号。一个字有多个读音时，输入其中一个即可。按分类或文字查找时，请输入完整的分类名或文字名。结果会标明语言和文字，匹配程度相同时，当前语言排在前面。结果较多时，点击「显示更多项目字符」继续查看。内置字符在下方单独列出。

打开 Aelith 示例，搜索 `ansuz` 或 `U+16A8`，点击 `ᚨ` 即可插入。也可以搜索 `vowel` 查看同一分类的字形。

**输入韩语紧音。** 在「附标」中选择「强发音（紧音）」`◌͈`，也可以搜索 `紧音`、`경음`、`fortis`、`U+0348` 或直接粘贴 `◌͈`。例如先输入 `k` 再点这个附标，就会得到 `k͈`。虚线圈只标出附标的位置。还可搜索弱发音、上置清化、上置成音节等附标。

## 2. 组合区

选一个基字，再依次点附标，预览区实时显示叠加结果；可以叠多个附标。「规范化」开关决定输出是否做 NFC 合成（能合成的预组字符会合成，如 `e` + `́` → `é`）。满意后「插入」或「复制」。

## 3. 提示

- 面板打开时点击不会让输入框失焦，可以连续插入。
- 在主题里给「语言数据」槽选一款 IPA 覆盖完整的字体（Charis SIL / Gentium Plus），附标叠加才显示正确。

</div>
