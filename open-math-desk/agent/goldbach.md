# 哥德巴赫猜想 / Goldbach's Conjecture

<!-- omd:agent
{"id":"goldbach","slug":"goldbach","title":"哥德巴赫猜想","title_en":"Goldbach's Conjecture","field":"数论","field_en":"Number theory","difficulty":25,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/goldbach","md":"https://yezhongsheng.github.io/open-math-desk/agent/goldbach.md","updated":"2026-12-10"}
-->

- id: `goldbach`
- 领域 / Field: 数论 / Number theory
- 难度 / Difficulty: 25 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Christian Goldbach（1742）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/goldbach
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/goldbach.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

每一个大于 2 的偶数，都能写成两个素数之和；每一个大于 5 的奇数，都能写成三个素数之和。

## 背景 / Background

它直指素数的加法结构，是筛法理论最重要的试金石。看似小学题目，实则耗尽了两百七十年的筛法工具箱。

## 形式化 / Formalisation

弱哥德巴赫（三素数之和，Helfgott 2013）已有完整 Lean 4 形式化：独立开发者 Charlie Reams 与 Claude Code 合作，产出约 19.4 万行 Lean 代码，全库零 sorry。形式化过程中还发现 2013 年原版证明中存在 11 处问题并一并修补。另有 subfish-zhou

## 出处 / Sources

- 经典教科书

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/goldbach/` 目录，然后开一个 PR（标题 `[solution] goldbach`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/goldbach/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
