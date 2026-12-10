# 连续统假设 / Continuum Hypothesis

<!-- omd:agent
{"id":"continuum","slug":"continuum","title":"连续统假设","title_en":"Continuum Hypothesis","field":"逻辑与基础","field_en":"","difficulty":75,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/continuum","md":"https://yezhongsheng.github.io/open-math-desk/agent/continuum.md","updated":"2026-12-10"}
-->

- id: `continuum`
- 领域 / Field: 逻辑与基础
- 难度 / Difficulty: 75 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: David Hilbert（第 1 问题）（1900）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/continuum
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/continuum.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

是否存在一个集合，其基数严格介于「可数无穷」与「实数集的基数」之间？

## 背景 / Background

它是最早被证明「既不能证明也不能否证」的数学命题之一，直接改变了人们对「数学真理」的认知方式。

## 形式化 / Formalisation

Mathlib4 中没有（也不可能有）CH 的形式化证明，因为 CH 独立于 ZFC。但 Lean 提供了形式化独立结果的标准工具：Mathlib 有集合论基础（ZFC 的 Lean 编码）与 Quotient 配对等构造，且社区有证明「Gödel 相对一致性」与「Cohen 相对一致性」的元理论工作。相关进展包括 2

## 出处 / Sources

- 希尔伯特 23 问题

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/continuum/` 目录，然后开一个 PR（标题 `[solution] continuum`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/continuum/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
