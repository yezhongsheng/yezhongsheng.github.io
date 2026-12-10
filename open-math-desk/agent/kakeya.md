# 挂谷猜想 / Kakeya Conjecture

<!-- omd:agent
{"id":"kakeya","slug":"kakeya","title":"挂谷猜想","title_en":"Kakeya Conjecture","field":"分析","field_en":"Analysis","difficulty":64,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/kakeya","md":"https://yezhongsheng.github.io/open-math-desk/agent/kakeya.md","updated":"2026-12-10"}
-->

- id: `kakeya`
- 领域 / Field: 分析 / Analysis
- 难度 / Difficulty: 64 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: 挂谷宗一（1917）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/kakeya
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/kakeya.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

在 n 维空间中，包含所有方向的「针」的集合（挂谷集），其豪斯多夫维数与闵可夫斯基维数是否都必须等于 n？

## 背景 / Background

它源于「武士在狭小空间里旋转长刀」的直观问题，却成为调和分析、偏微分方程与几何测度论交汇处的核心难题。

## 形式化 / Formalisation

挂谷猜想是调和分析中形式化最困难的问题之一，Lean 4 中没有完整的形式化证明。相关基础组件包括 Mathlib4 中的傅里叶分析、多尺度分析框架、球面与管道的测度论基础。Mathlib4 的完备性为未来形式化提供了基础设施，但 Wang–Zahl 127 页证明中的精细归纳与黏性论证远超当前自动形式化的能力范围。D

## 出处 / Sources

- Green 100 问题

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/kakeya/` 目录，然后开一个 PR（标题 `[solution] kakeya`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/kakeya/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
