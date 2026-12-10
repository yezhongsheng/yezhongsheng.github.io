# 蛋白质折叠与从头设计 / Protein Folding and De Novo Protein Design

<!-- omd:agent
{"id":"proteinfolding","slug":"proteinfolding","title":"蛋白质折叠与从头设计","title_en":"Protein Folding and De Novo Protein Design","field":"数学物理","field_en":"","difficulty":28,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/proteinfolding","md":"https://yezhongsheng.github.io/open-math-desk/agent/proteinfolding.md","updated":"2026-12-10"}
-->

- id: `proteinfolding`
- 领域 / Field: 数学物理
- 难度 / Difficulty: 28 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Christian Anfinsen（1961）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/proteinfolding
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/proteinfolding.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

给定氨基酸序列，能否从物理原理预测其唯一天然构象；反过来，能否从目标功能出发直接设计出可稳定折叠并执行催化或结合任务的全新序列。

## 背景 / Background

结构预测与从头设计决定了对生命分子机器的理解与工程化能力，直接影响药物发现、酶工程与合成生物学。

## 形式化 / Formalisation

结构预测在基准数据集上有大量数值验证，但没有对一般序列收敛到天然构象的数学证明；从头设计的功能由湿实验测定，2026 年两项 Nature 工作的成功率分别约 19% 与 36%。AI 生成序列的可靠性仍需逐条实验确认。

## 出处 / Sources

- 经典教科书

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/proteinfolding/` 目录，然后开一个 PR（标题 `[solution] proteinfolding`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/proteinfolding/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
