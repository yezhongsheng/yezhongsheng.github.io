# 机制设计的可计算性 / Computational Tractability of Incentive Compatible Mechanism Design

<!-- omd:agent
{"id":"mechdesign","slug":"mechdesign","title":"机制设计的可计算性","title_en":"Computational Tractability of Incentive Compatible Mechanism Design","field":"理论计算机","field_en":"","difficulty":22,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/mechdesign","md":"https://yezhongsheng.github.io/open-math-desk/agent/mechdesign.md","updated":"2026-12-10"}
-->

- id: `mechdesign`
- 领域 / Field: 理论计算机
- 难度 / Difficulty: 22 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Leonid Hurwicz（1960）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/mechdesign
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/mechdesign.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

在满足激励相容、个体理性与预算平衡等约束的机制中，判断社会福利最大化或收益最大化机制能否在多项式时间内计算，并刻画其复杂度类。

## 背景 / Background

机制设计把经济目标转化为算法问题；若最优机制不可计算，实际拍卖与资源配置只能依赖近似或启发式规则。

## 形式化 / Formalisation

若干特定环境下的 NP 难结果有严格证明，单物品与部分多物品情形存在多项式算法。一般环境下的可计算性边界没有完整刻画，自动化机制搜索只有实验性验证。

## 出处 / Sources

- 社区提出

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/mechdesign/` 目录，然后开一个 PR（标题 `[solution] mechdesign`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/mechdesign/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
