# 希尔伯特第 16 问题 / Hilbert's 16th Problem

<!-- omd:agent
{"id":"hilbert16","slug":"hilbert16","title":"希尔伯特第 16 问题","title_en":"Hilbert's 16th Problem","field":"动力系统","field_en":"","difficulty":61,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/hilbert16","md":"https://yezhongsheng.github.io/open-math-desk/agent/hilbert16.md","updated":"2026-12-10"}
-->

- id: `hilbert16`
- 领域 / Field: 动力系统
- 难度 / Difficulty: 61 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: David Hilbert（1900）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/hilbert16
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/hilbert16.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

平面 n 次多项式微分方程的极限环（孤立周期解）个数是否有限？其最大个数 H(n) 是多少？

## 背景 / Background

这是希尔伯特 1900 年提出的 23 个问题中至今最顽固的一个，牵涉动力系统、分岔理论与复分析的可怖结合。

## 形式化 / Formalisation

Mathlib4 中有实代数曲线基础组件（实闭域模型化、实代数几何的基本引理），以及曲线亏格、连通分支数的有理性刻画等结果；Hilbert 16 的完整分类未形式化。相关的重大形式化里程碑包括 2026-01 J. Urban 发布的两周内 13 万行形式拓扑，以及 2026-03 Math Inc. 自动形式化 24

## 出处 / Sources

- 希尔伯特 23 问题

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/hilbert16/` 目录，然后开一个 PR（标题 `[solution] hilbert16`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/hilbert16/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
