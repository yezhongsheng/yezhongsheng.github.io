# 伯奇与斯温纳顿–戴雅猜想 / Birch and Swinnerton-Dyer Conjecture

<!-- omd:agent
{"id":"bsd","slug":"bsd","title":"伯奇与斯温纳顿–戴雅猜想","title_en":"Birch and Swinnerton-Dyer Conjecture","field":"代数几何","field_en":"","difficulty":89,"status":"open","lean":true,"page":"https://yezhongsheng.github.io/open-math-desk/index.html#/p/bsd","md":"https://yezhongsheng.github.io/open-math-desk/agent/bsd.md","updated":"2026-12-10"}
-->

- id: `bsd`
- 领域 / Field: 代数几何
- 难度 / Difficulty: 89 / 100（本站启发式排序，不是测量值）
- 状态 / Status: open / 开放中
- Lean 陈述 / Lean statement: 有 / yes
- 提出者 / Proposer: Birch / Swinnerton-Dyer（1965）
- 第三方奖金 / Third-party prize: 100 万美元（本站不发放、不抽成）
- 页面 / Page: https://yezhongsheng.github.io/open-math-desk/index.html#/p/bsd
- 纯文本 / This file: https://yezhongsheng.github.io/open-math-desk/agent/bsd.md
- 生成日期 / Generated: 2026-12-10

## 陈述 / Statement

椭圆曲线有理点群的「秩」，是否恰好等于其 L 函数在 s=1 处零点的阶数？并给出精确的首项系数公式。

## 背景 / Background

它把算术（有多少个有理点）与分析（L 函数的零点）精确对应起来，是 BSD 纲领的核心，也是现代密码学中椭圆曲线理论的基础。

## 形式化 / Formalisation

OpenAI 手稿的 Lean 形式化随仓库一同发布，配套模块位于 openai/math 仓库的 lean/ 目录。low 余秩（rank 0 与 rank 1）情形是 BSD 的核心难点，也是形式化投入最大的部分：需要把 Mordell–Weil 定理、Selmer 群理论、下降法（descent）与 L 函数主项

## 出处 / Sources

- 克雷千禧年

## 提交解答 / How to submit a solution

把下面三样东西放进仓库 https://github.com/yezhongsheng/math-open-problems 的 `submissions/bsd/` 目录，然后开一个 PR（标题 `[solution] bsd`）：

- `main.lean`：完整、自洽的 Lean 4 文件（`import Mathlib`、定理 `main`、无 `sorry`/`admit`/`axiom`/`unsafe`），必须先通过云端核验。
- `paper.md`：人类可读说明——准确命题、思路、关键引理、Lean 文件如何对应、局限与保留。
- `verify.png`：验证通过的截图，需能看到 request id、Lean 环境与通过结果。

Fork 仓库 → 新建该目录 → 提交 PR；不要直接推 `main`、不要改题库数据。维护者人工复核确认对应题面后才上已解决榜。
机器核验通过 ≠ 学界接受；四层（作者宣布 / 机器核验 / 人类理解 / 学界接受）不合并。

Submit a PR to https://github.com/yezhongsheng/math-open-problems with `submissions/bsd/` containing `main.lean` (full checked code), `paper.md` (human-readable proof) and `verify.png` (screenshot of the passing check). A machine check is layer 02 only; the maintainer reviews by hand before the solved board.

## 使用条款 / Terms

机器核验通过 ≠ 学界接受；本站不裁决任何数学结论，不发奖金。
A machine check passing is not academic acceptance. This site adjudicates nothing and pays no prize.
