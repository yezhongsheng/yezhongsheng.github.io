# 霍奇猜想 / Hodge Conjecture

<!-- omd:agent
{"id":"hodge","slug":"hodge","title":"霍奇猜想","title_en":"Hodge Conjecture","field":"代数几何","field_en":"","difficulty":92,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/hodge","md":"https://yezhongsheng.github.io/open-math-desk/agent/hodge.md","updated":"2026-12-10"}
-->

- id: `hodge`
- 领域 / Field: 代数几何
- 难度 / Difficulty: 92 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: W. V. D. Hodge（1950）
- 第三方奖金 / Third-party prize: 100 万美元（本站不发放、不抽成）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/hodge
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/hodge.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

射影代数簇上某些上同调类，是否都能表示为代数闭链的有理线性组合？

## 背景 / Background

它把拓扑学（能连续变形的形状）与代数几何（多项式定义的形状）联系在一起，是「拓扑不变量能否被代数方式实现」的根本问题。

## 形式化 / Formalisation

OpenAI 的手稿给出 CM 阿贝尔簇的有理霍奇猜想证明（未形式化）；其 README 说明两处例外（CM 阿贝尔簇的霍奇猜想、以及 Re(s) > 11/12 零点自由区的写法）是经人工编辑以提升可读性的，其余结果为模型在统一流程下产出、平均每个结果约使用三小时的 ChatGPT Pro 思考算力。开放 AI ma

## 出处 / Sources

- 克雷千禧年

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/hodge/` 目录，然后开一个 PR（标题 `[solution] hodge`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/hodge/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
