# 挂谷猜想 / Kakeya Conjecture

<!-- omd:agent
{"id":"kakeya","slug":"kakeya","title":"挂谷猜想","title_en":"Kakeya Conjecture","field":"分析","field_en":"Analysis","difficulty":64,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/kakeya","md":"https://yezhongsheng.github.io/open-math-desk/agent/kakeya.md","updated":"2026-12-09"}
-->

- id: `kakeya`
- 领域 / Field: 分析 / Analysis
- 难度 / Difficulty: 64 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: 挂谷宗一（1917）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/kakeya
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/kakeya.md
- 生成日期 / Generated: 2026-12-09

## 陈述 / Statement

在 n 维空间中，包含所有方向的「针」的集合（挂谷集），其豪斯多夫维数与闵可夫斯基维数是否都必须等于 n？

## 背景 / Background

它源于「武士在狭小空间里旋转长刀」的直观问题，却成为调和分析、偏微分方程与几何测度论交汇处的核心难题。

## 形式化 / Formalisation

挂谷猜想是调和分析中形式化最困难的问题之一，Lean 4 中没有完整的形式化证明。相关基础组件包括 Mathlib4 中的傅里叶分析、多尺度分析框架、球面与管道的测度论基础。Mathlib4 的完备性为未来形式化提供了基础设施，但 Wang–Zahl 127 页证明中的精细归纳与黏性论证远超当前自动形式化的能力范围。D

## 出处 / Sources

- Green 100 问题

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
