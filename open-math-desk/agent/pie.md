# π + e 是否无理数 / Irrationality of π + e

<!-- omd:agent
{"id":"pie","slug":"pie","title":"π + e 是否无理数","title_en":"Irrationality of π + e","field":"分析","field_en":"Analysis","difficulty":14,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/pie","md":"https://yezhongsheng.github.io/open-math-desk/agent/pie.md","updated":"2026-12-09"}
-->

- id: `pie`
- 领域 / Field: 分析 / Analysis
- 难度 / Difficulty: 14 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: 未知（自然提出）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/pie
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/pie.md
- 生成日期 / Generated: 2026-12-09

## 陈述 / Statement

π 与 e 各自都是超越数，但 π + e、π·e、π/e、π^e 是否为无理数，至今一个都不知道。

## 背景 / Background

这是「我们其实不了解常数」的最好例证：两个已完全认识的数加起来，我们却无法判断它的基本性质。

## 形式化 / Formalisation

Mathlib4 中有 e 与 π 的形式化定义（π 通过 Lean 4 的算术化处理）、一系列精确的数值逼近与有理数界、以及 e 的超越性、π 的超越性在 Lean 中的形式化（基于 Coq 中后来移植的工作）。但「π + e 是无理数」这一猜想本身没有形式化证明——它属于典型的"可计算但不可判定为一般命题"的条目。

## 出处 / Sources

- 社区提出

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
