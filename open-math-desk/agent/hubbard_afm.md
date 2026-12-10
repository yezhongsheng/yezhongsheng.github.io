# 三维 Hubbard 模型反铁磁序 / Antiferromagnetic Order in the Three-Dimensional Hubbard Model

<!-- omd:agent
{"id":"hubbard_afm","slug":"hubbard_afm","title":"三维 Hubbard 模型反铁磁序","title_en":"Antiferromagnetic Order in the Three-Dimensional Hubbard Model","field":"数学物理","field_en":"","difficulty":33,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/hubbard_afm","md":"https://yezhongsheng.github.io/open-math-desk/agent/hubbard_afm.md","updated":"2026-12-10"}
-->

- id: `hubbard_afm`
- 领域 / Field: 数学物理
- 难度 / Difficulty: 33 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: John Hubbard（1963）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/hubbard_afm
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/hubbard_afm.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

确定三维 Hubbard 模型在半填充与有限温度下的奈尔转变温度及其临界指数，并说明掺杂后反铁磁序如何与条纹相、超导相竞争。

## 背景 / Background

Hubbard 模型是强关联电子体系的最小模型；三维情形的严格结论可以为高温超导与磁性材料提供可检验的理论基准。

## 形式化 / Formalisation

半填充基态的长程反铁磁序有严格的数学证明。有限温转变温度与掺杂相图只有数值证据，低温区域的符号问题使模拟结果无法通过独立方法完全交叉验证。

## 出处 / Sources

- 经典教科书

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/hubbard_afm/` 目录，然后开一个 PR（标题 `[solution] hubbard_afm`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/hubbard_afm/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
