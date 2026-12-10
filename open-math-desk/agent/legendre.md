# 勒让德猜想 / Legendre's Conjecture

<!-- omd:agent
{"id":"legendre","slug":"legendre","title":"勒让德猜想","title_en":"Legendre's Conjecture","field":"数论","field_en":"Number theory","difficulty":1,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/legendre","md":"https://yezhongsheng.github.io/open-math-desk/agent/legendre.md","updated":"2026-12-10"}
-->

- id: `legendre`
- 领域 / Field: 数论 / Number theory
- 难度 / Difficulty: 1 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Adrien-Marie Legendre（1808）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/legendre
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/legendre.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

在任意两个相邻的完全平方数 n² 与 (n+1)² 之间，是否必然存在至少一个素数？

## 背景 / Background

它比孪生素数猜想弱得多，却仍然超出当前工具能力，说明我们对素数局部密度的掌控还相当粗糙。

## 形式化 / Formalisation

Mathlib4 中有素数间隔（prime gaps）与 Bertrand 定理的形式化，可支持勒让德猜想的部分中间步骤；但"每个平方区间都有素数"这一结论本身尚无形式化证明，属未攻克状态。相关的是 Legendre 与 Oppermann 猜想在 Lean 社区 Formal Conjectures 仓库中有形式化陈

## 出处 / Sources

- 经典教科书

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/legendre/` 目录，然后开一个 PR（标题 `[solution] legendre`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/legendre/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
