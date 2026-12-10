# Erdős–Straus 猜想 / Erdős–Straus Conjecture

<!-- omd:agent
{"id":"erdosstraus","slug":"erdosstraus","title":"Erdős–Straus 猜想","title_en":"Erdős–Straus Conjecture","field":"数论","field_en":"Number theory","difficulty":6,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/erdosstraus","md":"https://yezhongsheng.github.io/open-math-desk/agent/erdosstraus.md","updated":"2026-12-10"}
-->

- id: `erdosstraus`
- 领域 / Field: 数论 / Number theory
- 难度 / Difficulty: 6 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Paul Erdős / Ernst Straus（1948）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/erdosstraus
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/erdosstraus.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

对任意 n ≥ 2，是否都能找到正整数 x、y、z，使 4/n = 1/x + 1/y + 1/z？

## 背景 / Background

这类「埃及分数」分解问题极其初等，却能难倒整个解析数论。Erdős 本人认为它是一个「不该这么难」的问题。

## 形式化 / Formalisation

Erdős–Straus 猜想是 Lean 形式化证明搜索的经典目标，Lean 社区有多个非正式化版本与完整的可计算验证框架：给定 n，在 Lean 中搜索满足等式的三元组是纯计算任务，Mathlib 的 Numeral 与 Decidable 类型配合 `decide` 可对任意具体 n 完成核验（如 n=1,000

## 出处 / Sources

- Erdős Problems

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/erdosstraus/` 目录，然后开一个 PR（标题 `[solution] erdosstraus`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/erdosstraus/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
