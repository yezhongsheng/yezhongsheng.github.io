# 雅可比猜想 / Jacobian Conjecture

<!-- omd:agent
{"id":"jacobi","slug":"jacobi","title":"雅可比猜想","title_en":"Jacobian Conjecture","field":"代数几何","field_en":"","difficulty":69,"status":"claimed","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/jacobi","md":"https://yezhongsheng.github.io/open-math-desk/agent/jacobi.md","updated":"2026-12-09"}
-->

- id: `jacobi`
- 领域 / Field: 代数几何
- 难度 / Difficulty: 69 / 100（本站启发式排序，不是测量值）
- 状态 / Status: claimed, unverified / 宣称待证
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Ott-Heinrich Keller（1939）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/jacobi
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/jacobi.md
- 生成日期 / Generated: 2026-12-09

## 陈述 / Statement

若一个多项式映射 F: Cⁿ → Cⁿ 的雅可比行列式恒为非零常数，是否 F 必有多项式逆？

## 背景 / Background

它是代数几何中最著名的「看似显然却无法证明」的问题之一，已被列为 Smale 第 16 问题。

## 形式化 / Formalisation

这是形式化验证最完整的一例反例。至少三个独立的 Lean 4 形式化同时存在：(1) sebmellen/jacobian-counterexample —— 证明 det J_F = −2 的多项式恒等式与三点纤维，符号计算先在 ℚ 上证明再形式迁移到 ℂ，主定理 Counterexample.complex_jac

## 出处 / Sources

- Smale 第 16 问题

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
