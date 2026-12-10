# 观测数据因果可识别性 / Causal Identifiability from Observational Data

<!-- omd:agent
{"id":"causal_id","slug":"causal_id","title":"观测数据因果可识别性","title_en":"Causal Identifiability from Observational Data","field":"逻辑与基础","field_en":"","difficulty":11,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/causal_id","md":"https://yezhongsheng.github.io/open-math-desk/agent/causal_id.md","updated":"2026-12-10"}
-->

- id: `causal_id`
- 领域 / Field: 逻辑与基础
- 难度 / Difficulty: 11 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Judea Pearl（1995）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/causal_id
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/causal_id.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

给定含隐变量的因果图与观测分布，判定某个处理效应能否由观测分布唯一确定；若可识别，给出可估计的表达式，并刻画有限样本下的稳定性。

## 背景 / Background

大量社会科学与医学问题无法随机实验，因果可识别性是决定观察性研究结论是否可信的形式化前提。

## 形式化 / Formalisation

半马尔可夫模型上的识别算法有严格完备性证明，属于理论计算机与统计学的扎实结果。实际应用中因果图通常由研究者假设，图错误导致的偏差无法从数据内部检测。

## 出处 / Sources

- 经典教科书

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/causal_id/` 目录，然后开一个 PR（标题 `[solution] causal_id`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/causal_id/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
