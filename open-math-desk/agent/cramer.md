# Cramér 猜想 / Cramér's Conjecture

<!-- omd:agent
{"id":"cramer","slug":"cramer","title":"Cramér 猜想","title_en":"Cramér's Conjecture","field":"数论","field_en":"Number theory","difficulty":17,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/cramer","md":"https://yezhongsheng.github.io/open-math-desk/agent/cramer.md","updated":"2026-12-10"}
-->

- id: `cramer`
- 领域 / Field: 数论 / Number theory
- 难度 / Difficulty: 17 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Harald Cramér（1936）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/cramer
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/cramer.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

第 n 个素数与下一个素数之间的间隙，是否被 (ln p_n)² 控制？

## 背景 / Background

它给出素数间隙的精细预测，比黎曼猜想隐含的估计还要强，是概率数论的重要基准。

## 形式化 / Formalisation

Mathlib4 有素数间隔上界与相关渐近的形式化，包括 Bertrand 定理（p_{n+1} < 2p_n）与素数计数函数的性质；但 (log p)² 级别的间隔上界尚无形式化证明。相关的更强结论如 Erdős–Rankin 关于大间隔构造（间隔可达 (1−o(1)) log p log p log log p /

## 出处 / Sources

- 经典教科书

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/cramer/` 目录，然后开一个 PR（标题 `[solution] cramer`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/cramer/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
