# 杨–米尔斯存在性与质量间隙 / Yang–Mills Existence and Mass Gap

<!-- omd:agent
{"id":"yangmills","slug":"yangmills","title":"杨–米尔斯存在性与质量间隙","title_en":"Yang–Mills Existence and Mass Gap","field":"数学物理","field_en":"","difficulty":94,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/yangmills","md":"https://yezhongsheng.github.io/open-math-desk/agent/yangmills.md","updated":"2026-12-10"}
-->

- id: `yangmills`
- 领域 / Field: 数学物理
- 难度 / Difficulty: 94 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: 杨振宁 / Robert Mills（1954）
- 第三方奖金 / Third-party prize: 100 万美元（本站不发放、不抽成）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/yangmills
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/yangmills.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

能否严格构造四维量子杨–米尔斯场论，并证明其谱中存在「质量间隙」——即最低激发能量严格大于零？

## 背景 / Background

它是标准模型的数学骨架。物理学家普遍相信质量间隙存在（夸克禁闭就是它的表现），但从未被严格证明。

## 形式化 / Formalisation

Yang–Mills 评估组仓库公开了评估 1（首份评估报告）及配套代码与后续提交记录。评估流程包括：逐条核对 OpenAI 的构造是否满足 Wightman 公理、检查无限体积极限的构造是否良定义、以及对质量间隙主张的独立分析。评估结论明确分层——「存在性」已成立（形式化可核验），「质量间隙」未成立，「极限唯一性」未

## 出处 / Sources

- 克雷千禧年

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/yangmills/` 目录，然后开一个 PR（标题 `[solution] yangmills`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/yangmills/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
