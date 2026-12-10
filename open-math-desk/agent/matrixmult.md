# 矩阵乘法指数 omega / The Exponent of Matrix Multiplication

<!-- omd:agent
{"id":"matrixmult","slug":"matrixmult","title":"矩阵乘法指数 omega","title_en":"The Exponent of Matrix Multiplication","field":"组合","field_en":"Combinatorics","difficulty":8,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/matrixmult","md":"https://yezhongsheng.github.io/open-math-desk/agent/matrixmult.md","updated":"2026-12-10"}
-->

- id: `matrixmult`
- 领域 / Field: 组合 / Combinatorics
- 难度 / Difficulty: 8 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Volker Strassen（1969）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/matrixmult
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/matrixmult.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

确定最小实数 omega，使得两个 n 阶方阵相乘可在 n 的 omega 次方乘加运算内完成；已知下界为 2，当前最好上界约为 2.371552。

## 背景 / Background

矩阵乘法是线性代数与大量科学计算的底层原语，其渐近复杂度决定信号处理、图算法与机器学习核心运算的理论上限。

## 形式化 / Formalisation

上界来自可验证的显式构造与渐近分析，计算方法层面较为可靠；下界只有 omega 大于等于 2 这一平凡结论。没有对 2.371552 的机器形式化证明，也没有证据支持 omega 等于 2。

## 出处 / Sources

- 经典教科书

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/matrixmult/` 目录，然后开一个 PR（标题 `[solution] matrixmult`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/matrixmult/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
