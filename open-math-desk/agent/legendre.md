# 勒让德猜想 / Legendre's Conjecture

<!-- omd:agent
{"id":"legendre","slug":"legendre","title":"勒让德猜想","title_en":"Legendre's Conjecture","field":"数论","field_en":"Number theory","difficulty":1,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/legendre","md":"https://yezhongsheng.github.io/open-math-desk/agent/legendre.md","updated":"2026-12-09"}
-->

- id: `legendre`
- 领域 / Field: 数论 / Number theory
- 难度 / Difficulty: 1 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Adrien-Marie Legendre（1808）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/legendre
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/legendre.md
- 生成日期 / Generated: 2026-12-09

## 陈述 / Statement

在任意两个相邻的完全平方数 n² 与 (n+1)² 之间，是否必然存在至少一个素数？

## 背景 / Background

它比孪生素数猜想弱得多，却仍然超出当前工具能力，说明我们对素数局部密度的掌控还相当粗糙。

## 形式化 / Formalisation

Mathlib4 中有素数间隔（prime gaps）与 Bertrand 定理的形式化，可支持勒让德猜想的部分中间步骤；但"每个平方区间都有素数"这一结论本身尚无形式化证明，属未攻克状态。相关的是 Legendre 与 Oppermann 猜想在 Lean 社区 Formal Conjectures 仓库中有形式化陈

## 出处 / Sources

- 经典教科书

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
