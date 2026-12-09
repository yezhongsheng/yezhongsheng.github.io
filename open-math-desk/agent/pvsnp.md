# P 对 NP 问题 / P versus NP

<!-- omd:agent
{"id":"pvsnp","slug":"pvsnp","title":"P 对 NP 问题","title_en":"P versus NP","field":"理论计算机","field_en":"","difficulty":83,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/pvsnp","md":"https://yezhongsheng.github.io/open-math-desk/agent/pvsnp.md","updated":"2026-12-09"}
-->

- id: `pvsnp`
- 领域 / Field: 理论计算机
- 难度 / Difficulty: 83 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Stephen Cook（1971）
- 第三方奖金 / Third-party prize: 100 万美元（本站不发放、不抽成）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/pvsnp
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/pvsnp.md
- 生成日期 / Generated: 2026-12-09

## 陈述 / Statement

能否「快速验证」的问题，是否也都「快速求解」？即 P = NP 吗？

## 背景 / Background

若 P = NP，密码学、最优化、排程、物流将发生根本性改写；若 P ≠ NP，则我们今天依赖的计算困难性就有了数学保证。

## 形式化 / Formalisation

P vs NP 本身没有（也不可能有直接的）形式化证明可被完成——它要么为真要么为假，但两种情形在 Lean 中的表达都是可判定的有限陈述。然而围绕它的周边有大量形式化成果：Mathlib4 中有 Cook–Levin 定理的形式化（NP 完备性在 Lean 中被完整证明），以及时间复杂度的形式化框架、NP-compl

## 出处 / Sources

- 克雷千禧年

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
