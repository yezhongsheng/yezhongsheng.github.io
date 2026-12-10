# 量子纠错最优阈值 / Optimal Threshold for Quantum Error Correction

<!-- omd:agent
{"id":"qec_threshold","slug":"qec_threshold","title":"量子纠错最优阈值","title_en":"Optimal Threshold for Quantum Error Correction","field":"数学物理","field_en":"","difficulty":31,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/qec_threshold","md":"https://yezhongsheng.github.io/open-math-desk/agent/qec_threshold.md","updated":"2026-12-10"}
-->

- id: `qec_threshold`
- 领域 / Field: 数学物理
- 难度 / Difficulty: 31 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Peter Shor（1996）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/qec_threshold
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/qec_threshold.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

在给定噪声模型与门集下，求使任意长量子线路可被任意精度容错模拟的物理错误率上确界，并证明该阈值对码族与解码器是最优的。

## 背景 / Background

阈值决定容错量子计算的可行性边界；精确阈值及其证明能把硬件目标从经验指标变为可判定的理论条件。

## 形式化 / Formalisation

容错阈值定理在随机独立噪声假设下有严格证明，但具体码族的最优阈值未被证明。数值阈值来自蒙特卡洛模拟，实验验证限于有限码距，无法直接外推到任意长计算。

## 出处 / Sources

- 社区提出

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/qec_threshold/` 目录，然后开一个 PR（标题 `[solution] qec_threshold`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/qec_threshold/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
