# 海平面升高的临界点 / Sea Level Rise and Ice Sheet Tipping Points

<!-- omd:agent
{"id":"sealevel","slug":"sealevel","title":"海平面升高的临界点","title_en":"Sea Level Rise and Ice Sheet Tipping Points","field":"分析","field_en":"Analysis","difficulty":47,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/sealevel","md":"https://yezhongsheng.github.io/open-math-desk/agent/sealevel.md","updated":"2026-12-10"}
-->

- id: `sealevel`
- 领域 / Field: 分析 / Analysis
- 难度 / Difficulty: 47 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/sealevel
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/sealevel.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

判断西南极与格陵兰冰盖是否越过不可逆退缩的临界阈值，并定量给出其对 2100 年及更长时段全球平均海平面上升的贡献区间。

## 背景 / Background

海平面上升直接影响沿海人口与基础设施；冰盖动力学中的非线性反馈是气候预测中最主要的不确定性来源之一。

## 形式化 / Formalisation

冰流方程的数值解有大量验证，但没有对真实冰盖存在临界点的严格数学证明。模型间比较显示参数化差异导致的离散度超过观测误差，预测只能以概率区间表述。

## 出处 / Sources

- 经典教科书

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/sealevel/` 目录，然后开一个 PR（标题 `[solution] sealevel`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/sealevel/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
