# 密码学形式的 P 与 NP / Cryptographic Form of P versus NP and One-Way Functions

<!-- omd:agent
{"id":"p_vs_np_equiv","slug":"p_vs_np_equiv","title":"密码学形式的 P 与 NP","title_en":"Cryptographic Form of P versus NP and One-Way Functions","field":"理论计算机","field_en":"","difficulty":81,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/p_vs_np_equiv","md":"https://yezhongsheng.github.io/open-math-desk/agent/p_vs_np_equiv.md","updated":"2026-12-10"}
-->

- id: `p_vs_np_equiv`
- 领域 / Field: 理论计算机
- 难度 / Difficulty: 81 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Stephen Cook（1971）
- 第三方奖金 / Third-party prize: 100 万美元（本站不发放、不抽成）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/p_vs_np_equiv
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/p_vs_np_equiv.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

证明或否定存在多项式时间可计算、但对任意多项式时间算法都难以求逆的单向函数，并确定这一存在性与 P 不等于 NP 之间的精确逻辑关系。

## 背景 / Background

单向函数是现代密码学的根基；它的存在性等价于 NP 中存在不能用多项式时间求逆的问题，是把复杂度分离转化为可验证密码构造的关键。

## 形式化 / Formalisation

不存在对单向函数存在性的证明或否证；所有实际密码方案的安全性都建立在未经证明的复杂度假设上。2026 年围绕指数时间假说的机器形式化工作针对的是另一个复杂度命题，不能替代 P 与 NP 的解决。

## 出处 / Sources

- 克雷千禧年

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/p_vs_np_equiv/` 目录，然后开一个 PR（标题 `[solution] p_vs_np_equiv`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/p_vs_np_equiv/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
