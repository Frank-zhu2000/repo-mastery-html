<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/banner-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/banner-light.svg" />
  <img src="./docs/assets/banner-dark.svg" alt="repo-mastery-html — 开源项目 0 基础到精通交互式源码学习系统" width="100%" />
</picture>

<br />

<p>
  <b>简体中文</b> &nbsp;|&nbsp; <a href="./README.en.md">English</a>
</p>

<p>
  <a href="https://github.com/Frank-zhu2000/repo-mastery-html/actions/workflows/ci.yml">
    <img src="https://github.com/Frank-zhu2000/repo-mastery-html/actions/workflows/ci.yml/badge.svg" alt="CI Status" />
  </a>
  <a href="https://github.com/Frank-zhu2000/repo-mastery-html/stargazers">
    <img src="https://img.shields.io/github/stars/Frank-zhu2000/repo-mastery-html?style=flat-square&color=38bdf8&label=Stars" alt="GitHub Stars" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-818cf8?style=flat-square" alt="License: MIT" />
  </a>
  <img src="https://img.shields.io/badge/Node.js-%3E%3D20-38bdf8?style=flat-square" alt="Node.js >= 20" />
  <img src="https://img.shields.io/badge/npm_deps-0-34d399?style=flat-square" alt="Zero npm Dependencies" />
  <img src="https://img.shields.io/badge/Agents-Antigravity%20%C2%B7%20Claude%20Code%20%C2%B7%20Codex%20%C2%B7%20Gemini-a78bfa?style=flat-square" alt="Supported Agents" />
</p>

<p>
  <b>🎮 <a href="https://frank-zhu2000.github.io/repo-mastery-html/">在线体验源码精读 Demo</a></b>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <b>🕹️ <a href="https://frank-zhu2000.github.io/repo-mastery-html/live-tour.html">3 列动态导览沙盘 Demo</a></b>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-效果演示">效果演示</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-为什么选择-repo-mastery-html">核心对比</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-30-秒极速安装与使用">极速安装</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-四大视图--11-大内置能力">四大视图</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-%EF%B8%8F-7-阶段端到端流水线--cli">工作流 & CLI</a>
</p>

</div>

---

## ✨ 效果演示

> **零安装直接试玩**：[**🎮 点击打开 GitHub Pages 在线交互 Demo**](https://frank-zhu2000.github.io/repo-mastery-html/) —— 以开源项目 [`Tencent/WeKnora`](https://github.com/Tencent/WeKnora) 为实景案例生成，展示本 Skill 对任意 GitHub/本地开源仓库（支持 **Web 后端 / 前端框架 / CLI 编译器 / SDK 与 AI 引擎** 等 4 类架构原型及 **18+ 编程语言**）生成的单文件离线 HTML 效果。

<div align="center">
  <img src="./docs/assets/demo-walkthrough.gif" alt="全链路交互式源码学习系统最新动图演示（四大蓝图 + 双向往返双轨 + 实时场景全流程 Diff 演化 + 右侧全景目录联动 + 6 维导读 + Ctrl+K + View 2 粘滞目录双页签 + 模块图谱）" width="100%" />
  <p><sub><b>最新全功能交互动图实录：</b>四大总览蓝图（含 <code>①/↩/⚡/∥/◇</code> 执行序与双向返回双轨）与右侧全景目录联动 → <b><code>🎬 场景演示</code> 跨视图无缝接力</b>（100% 字面承接 <code>本步传入 === 上步传出</code> + 逐行标色 Diff + 自动钻入鉴权/RAG 子流程图与逐行中文源码、跑完自动回全景）→ 全屏 6 维导读 → View 2 左栏逐行中文源码 / 粘滞全景目录双页签 ↔ 浅色主题。</sub></p>
</div>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/assets/01-overview-dataflow.png" alt="图一：全链路数据流转图（含双向返程、执行序与右侧全景源码目录联动）" width="100%" />
      <br />
      <sub><b>图一 · 全链路数据流 + 双向返程 + 右侧全景目录</b><br />Stage × 主线网格，支持上下游高亮、<code>↩</code> 同步返回线与右侧源码目录实时双向联动</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/assets/11-overview-layeredarch.png" alt="图四：L1–LN 分层架构、跨层旁路走廊与右侧全景目录联动" width="100%" />
      <br />
      <sub><b>图四 · L1–LN 分层架构与跨层协议路由</b><br />自适应 3–6 层水平分层容器、宽卡 <code>colSpan</code>、右侧跨层绕行走廊与按层筛选</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/assets/13-overview-scenario-stage.png" alt="🎬 实时场景全流程演示：100% 字面承接 + 逐行 Diff 标色 + 右侧全景目录同步跳转" width="100%" />
      <br />
      <sub><b>🎬 实时场景演示（全局常驻坞 · 全景视图）</b><br />强制 <code>本步传入 === 上步传出</code>（绿标承接）+ <code>+绿/~黄/-红</code> 逐行 Diff + 双向返程动画 + 右侧目录同步跳至执行源码</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/assets/14-scenario-submodule-drilldown.png" alt="🔍 场景演示跨视图自动钻入子模块：左栏逐行中文源码 + 右栏模块子流程图 + 底部 3 栏 Diff 坞常驻不断线" width="100%" />
      <br />
      <sub><b>🔍 跨视图子模块自动钻入接力演示</b><br />走到复杂模块内部自动切入 View 3 子流程图 + 左栏逐行中文源码，底部 3 栏 Diff 坞常驻不断线，跑完自动回到全景</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/assets/07-overview-dossier-deck.png" alt="图下常驻 2 列 6 维导读面板" width="100%" />
      <br />
      <sub><b>View 1 · 图下常驻 6 维深度导读</b><br />2 列可收起导读面板：作用/原理/源码锚点 + P0/P1 故障推演 + 上下游胶囊跳转 + 面试题自测</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/assets/08-overview-dossier-modal.png" alt="全屏深读居中弹层" width="100%" />
      <br />
      <sub><b>View 1 · 一键全屏深读弹层</b><br />支持 <code>←/→</code> 键盘与按钮无跳页漫游、面试题答案一键展开/折叠、<code>Esc</code> 退出弹层</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/assets/03-station-code-notes.png" alt="沿链路循序精读：左 100% 逐行中文精注源码 ↔ 右 痛点/类比/微流转图" width="100%" />
      <br />
      <sub><b>View 2 · 沿链路循序精读工坊</b><br />左栏真实源码 100% 逐行中文精注（行下/行尾/隐藏切换）↔ 右栏 STEP 1 痛点类比 + STEP 2 微流转</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/assets/12-station-dirtree-tab.png" alt="View 2 左栏粘滞「本站源码 ↔ 全景目录」双页签切换与自动定位" width="100%" />
      <br />
      <sub><b>View 2 · 左栏粘滞全景源码目录页签</b><br />切至「🗂️ 全景目录」后点右侧微流转或切换下一站保持目录页签并精准跳转高亮至新文件</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/assets/04-station-io-contract.png" alt="STEP 3 数据流转完整契约" width="100%" />
      <br />
      <sub><b>STEP 3 · 数据流转完整契约</b><br />真实 Entering 结构/参数表 → 核心加工变化 → Exiting 输出结构与真实样例</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/assets/05-workbench-drilldown.png" alt="目录与模块流程图双向联动" width="100%" />
      <br />
      <sub><b>View 3 · 全中文目录树 ↔ 模块流程图</b><br />完整中文注释目录树 1-to-1 下钻模块流程图，支持平移缩放与双向精准滚动定位</sub>
    </td>
  </tr>
</table>

<details open>
<summary>🕹️ 配套伴生 · 3 列交互式项目流程动态导览沙盘实拍（客户端 ↔ HTTP/SSE 粒子通道 ↔ 分层后端 ↔ 基础设施）</summary>
<br />
<div align="center">
  <img src="./docs/assets/15-live-tour-simulator.png" alt="WeKnora 配套 3 列交互式项目流程动态导览沙盘（含中途停止与 Redis Stream 断线续流）" width="100%" />
  <p><sub><b>3 列交互式动态导览（<code>build-tour</code> + <code>verify-tour</code>）：</b>支持 <code>chat / console / cli</code> 3 套左列皮肤、手动选角色/建会话/中途停止与断点续跑、自动/单步/倍速切换、点击任意后端或存储卡片查真实源码锚点并一键深链接跳入源码精读系统。</sub></p>
</div>
</details>

<details>
<summary>🏛️ 图二 · 技术架构边界、多出边执行顺序与双向返程实拍</summary>
<br />
<div align="center">
  <img src="./docs/assets/09-overview-techarch.png" alt="图二：技术架构边界、多出边执行顺序与双向返程" width="100%" />
</div>
</details>

<details>
<summary>🧭 图三 · 端到端业务流程泳道图 + 右侧全景目录联动实拍</summary>
<br />
<div align="center">
  <img src="./docs/assets/02-overview-businessflow.png" alt="图三：端到端业务流程泳道图与右侧全景目录联动" width="100%" />
</div>
</details>

<details>
<summary>🎯 View 4 · 面试总考与避坑实拍（3 分钟提词器 + 红黑榜 + 通关总考）</summary>
<br />
<div align="center">
  <img src="./docs/assets/10-interview-exam.png" alt="View 4：3 分钟项目总述提词器、外围胶水红黑榜与结业总考" width="100%" />
</div>
</details>

<details>
<summary>🌞 浅色主题全屏深读实拍（支持一键深浅色切换）</summary>
<br />
<div align="center">
  <img src="./docs/assets/06-light-theme.png" alt="浅色主题全屏深读弹层实拍" width="100%" />
</div>
</details>

---

## 💡 为什么选择 repo-mastery-html？

| 维度 | 传统手啃源码 | 普通 AI 对话总结 | **repo-mastery-html** |
| :--- | :--- | :--- | :--- |
| **全景视野与时序** | 动辄数千文件，极易迷失在目录里 | 只给静态文字列表或零散片段 | **四张交互全景蓝图**（数据流 + 技术架构边界 + 业务泳道 + **L1–LN 分层架构协议**）+**四图执行顺序与双向往返双轨（`① / ↩ / ⚡ / ∥ / ◇`）** + **右侧全景源码目录双向联动** + **全节点 6 维独立导读百科** |
| **逐行理解** | 缺少中文注释，看不懂业务上下文 | 泛泛解释函数名，源码行对不上 | **100% 非空源码行中文精注**（含原注释翻译与 `}` 结构结束说明）+ **View 2 左栏「本站源码 ↔ 全景目录」粘滞双页签** |
| **数据流与场景演化** | 参数怎么流转、在哪改字段全靠脑补 | 往往省略真实结构体与报文示例 | **跨视图常驻 `🎬 场景演示` 坞**：强制 **100% 字面承接（`本步传入 === 上步传出`）** + 逐行 `+绿/~黄/-红` 自动标色，遇复杂模块自动钻入 **View 3 子流程图 + 逐行中文源码**接力演示不断线，跑完自动回到全景 |
| **源码真实性** | 自己翻太慢 | AI 容易“幻觉”编造函数与行号 | **构建期从仓库逐字读取切片**，行号越界、缺少注释、缺少场景或上下步报文脱节直接阻断构建 |
| **复习与面试转化** | 看完后忘，难以系统复述给面试官 | 无进度追踪与交互自测 | 内置 **4 选 1 闯关绿灯 + 3 分钟面试提词器 + 红黑榜 + 结业总考 + `Ctrl+K` 检索** |
| **视觉与排版验收** | 无 | 生成的 Mermaid/SVG 常重叠截断 | 零依赖 **Headless Edge/Chrome CDP 校验**，强制 `0` SVG 碰撞溢出 + **25 项交互断言 + 13 张深浅色截图目检** |

---

## 🚀 30 秒极速安装与使用

### 1. 一行命令全局安装（推荐）

```bash
npx skills@latest add Frank-zhu2000/repo-mastery-html -g
```

<details>
<summary>📦 备选方式：按 Agent 客户端手动 git clone 安装</summary>

```bash
# Antigravity (全局)
git clone https://github.com/Frank-zhu2000/repo-mastery-html.git ~/.gemini/config/skills/repo-mastery-html

# Claude Code (全局)
git clone https://github.com/Frank-zhu2000/repo-mastery-html.git ~/.claude/skills/repo-mastery-html

# Codex (全局)
git clone https://github.com/Frank-zhu2000/repo-mastery-html.git ~/.agents/skills/repo-mastery-html

# Gemini CLI (全局)
git clone https://github.com/Frank-zhu2000/repo-mastery-html.git ~/.gemini/skills/repo-mastery-html
```

</details>

### 2. 对 AI Agent 一句话触发

安装完成后，在任意对话中直接下达指令即可自动完成「克隆扫描 → 蓝图设计 → 逐行精注 → 构建与 CDP 验收」：

- **分析 GitHub 开源仓库**：
  > “用 `repo-mastery-html` 这个 skill，帮我为 `https://github.com/langgenius/dify` 生成一套从 0 基础到精通的交互式源码学习 HTML。”
- **分析当前本地项目**：
  > “用 `repo-mastery-html` 为当前工作区项目制作一套全链路交互式源码学习 HTML。”

---

## 🎯 四大视图 · 11 大内置能力

| 视图 | 核心模块 | 关键交互与学习体验 |
| :--- | :--- | :--- |
| **🏛️ 视图 1<br />架构与全链路总览** | **四大全景蓝图 + 跨视图场景接力坞 + 右侧全景目录 + 6 维导读** | **图一**（数据流）· **图二**（技术边界与爆炸半径）· **图三**（业务泳道与 SLA）· **图四**（`L1–LN` 分层与跨层右通道绕行）；四图统一标注 `①/↩/⚡/∥/◇` 执行序与双向往返轨，右上角一键 **`▶ 按序演示`** 与 **`🎬 场景演示`**（强制 `本步传入 === 上步传出` + 逐行标色 Diff + 复杂模块自动钻入 View 3 子流程图与逐行源码接力演示），配右侧全景目录双向联动与 6 维导读 |
| **🚆 视图 2<br />沿链路循序精读** | **地铁进度条 + 左栏源码/目录粘滞双页签 + 5-STEP 工坊** | 左侧支持 **「📄 本站源码 ↔ 🗂️ 全景目录」双页签切换**（切至全景目录后点击右侧微流转/切换站点保持目录页签并自动跳到新文件）+ 100% 逐行中文精注；右侧 **STEP 1**（痛点类比）→ **STEP 2**（微流转与避坑）→ **STEP 3**（I/O 契约与真实报文）→ **STEP 4**（闯关自测）→ **STEP 5**（面试口述） |
| **🗂️ 视图 3<br />目录与模块图谱** | **全中文目录树 ↔ 模块 1-to-1 下钻流程图** | 左侧完整中文备注目录树（实时过滤 + 复制）↔ 右侧模块卡片点击下钻专属流程图，支持拖拽平移、滚轮缩放、流向动效、自动演练与全链路回跳 |
| **🎯 视图 4 & 全局** | **面试总考 · `Ctrl+K` 检索 · 双主题 · 防覆盖保护** | 3 分钟 4 段式提词器 + 外围胶水红黑榜 + 结业总考；内置 **`Ctrl+K` 全域搜索（含图二组件与图四分层模块考点）**、**18+ 语言语法高亮与 `plain` 回退**、`💬 行下 / 行尾 / 隐藏` 三态备注、深浅色切换与版本留存防覆盖 |

---

## ⚙️ 7 阶段端到端流水线 & CLI

```mermaid
flowchart LR
    S0["0. 版本留存保护<br/>绝不修改/覆盖旧版"] --> S1["1. scan<br/>本地摸底或 GitHub 浅克隆"]
    S1 --> S2["2. 架构与规模规划<br/>四大蓝图 + 自适应站点数与层数"]
    S2 --> S3["3. curriculum + verify-dossiers + verify-scenarios<br/>5-STEP + 四图档案 + 零跳过场景 4 项硬门禁"]
    S3 --> S4["4. prepare-notes<br/>拆包 + 并行逐行中文精注"]
    S4 --> S5["5. verify-notes<br/>硬校验 MISSING=0"]
    S5 --> S6["6. build<br/>读取真实源码编译单文件 HTML"]
    S6 --> S7["7. verify-html<br/>Headless CDP 0 溢出 + 25 断言 + 13 截图"]
```

### 手动运行 9 命令 CLI（Node.js `>= 20`，零 npm 依赖）

```bash
# 1. 扫描本地仓库或浅克隆 GitHub URL -> 生成 scan.json
node scripts/repo_mastery_cli.mjs scan --github https://github.com/owner/repo --clone-dir ./repo --output ./out/scan.json

# 2. 校验 View 1 四图全节点 6 维独立档案（支持内联或 --dossiers-dir 四图拆分，强校验 role 全局唯一）
node scripts/repo_mastery_cli.mjs verify-dossiers --curriculum ./out/curriculum.json --dossiers-dir ./out/dossiers --output ./out/dossiers_report.json

# 3. 校验零跳过跨视图场景（支持内联或 --scenarios-file <.json|.mjs>；强校验字面承接 + drillTarget 下限 + returnLabel 下限 + 目录命中）
node scripts/repo_mastery_cli.mjs verify-scenarios --curriculum ./out/curriculum.json --scenarios-file ./out/scenarios.mjs --output ./out/scenarios_report.json

# 4. 按 curriculum.json 真实切片去重并拆分为 N 个均衡批次
node scripts/repo_mastery_cli.mjs prepare-notes --repo ./repo --curriculum ./out/curriculum.json --out-dir ./out/work --batches 8

# 5. 合并并严格校验 100% 非空源码行中文备注覆盖（MISSING=0 方可通过）
node scripts/repo_mastery_cli.mjs verify-notes --repo ./repo --curriculum ./out/curriculum.json --annotations-dir ./out/annotations --output ./out/notes_report.json

# 6. 读取真实源码编译单文件离线源码精读 HTML（支持 --dossiers-dir、--scenarios-file 与 --live-tour-href 双 HTML 互跳）
node scripts/repo_mastery_cli.mjs build --repo ./repo --curriculum ./out/curriculum.json --dossiers-dir ./out/dossiers --scenarios-file ./out/scenarios.mjs --live-tour-href ./project-live-tour-v1.html --annotations-dir ./out/annotations --output ./out/project-mastery-v1.html

# 7. Headless Edge/Chrome CDP 自动化 0 溢出校验 + 25 项交互断言 + 13 张深浅色截图采集
node scripts/repo_mastery_cli.mjs verify-html --html ./out/project-mastery-v1.html --shots-dir ./out/screenshots --port 9345 --output ./out/cdp_report.json

# 8. 编译配套「3 列交互式项目流程动态导览 HTML」（3 套左列皮肤 chat/console/cli，强校验源码路径与流程 ID 引用，支持独立生成或与 mastery 互跳）
node scripts/repo_mastery_cli.mjs build-tour --repo ./repo --tour ./out/tour.json --mastery-href ./project-mastery-v1.html --output ./out/project-live-tour-v1.html

# 9. Headless Edge/Chrome CDP 动态导览交互校验（5/5 含选身份/新建/运行/停止续跑/源码锚点与深浅色）+ 4 张截图
node scripts/repo_mastery_cli.mjs verify-tour --html ./out/project-live-tour-v1.html --shots-dir ./out/tour_shots --port 9376 --output ./out/tour_cdp_report.json
```

---

## 📁 项目结构

```text
repo-mastery-html/
├── SKILL.md                                # 核心 Agent Skill 手册（7 阶段端到端流水线）
├── README.md                               # 简体中文主说明文档
├── README.en.md                            # Full English Documentation
├── LICENSE                                 # MIT 开源协议
├── .github/workflows/ci.yml                # GitHub Actions 自动化冒烟与 Headless CDP CI
├── docs/
│   ├── index.html                          # GitHub Pages 在线源码精读 Demo（带顶部动态导览互跳）
│   ├── live-tour.html                      # GitHub Pages 配套 3 列交互式动态导览沙盘 Demo
│   ├── .nojekyll                           # 禁用 Jekyll，直出静态单文件 HTML
│   └── assets/                             # 自适应深浅色矢量 Banner 与实拍演示图
├── scripts/
│   ├── repo_mastery_cli.mjs                # 零依赖 9 命令 CLI（含 build-tour / verify-tour）
│   ├── render_template.mjs                 # 源码精读单文件 HTML 渲染引擎（四大蓝图 + 跨视图场景坞 + Hash 深链接 + 18+ 语言）
│   └── render_tour_template.mjs            # 配套 3 列动态导览渲染引擎（chat/console/cli 三皮肤 + 停止续跑 + 源码锚点）
├── references/
│   ├── schema_spec.md                      # curriculum.json、layeredArch、overviewDossiers、scenarios[] 与 4 类原型规范
│   ├── tour_schema_spec.md                 # 3 列动态导览 tour.json 规范与三皮肤 DSL
│   ├── tour_author_prompt.md               # 动态导览编写与真源码路径校验协议
│   ├── v7_parity_checklist.md              # 零遗漏 11 大支柱验收清单
│   ├── dossier_author_prompt.md            # 并行 4 路 dossier_author 子代理视角编写规范
│   ├── scenario_author_prompt.md           # 零跳过 scenario_author 场景编写协议（链式 .mjs 模板 + 4 项硬门禁）
│   └── annotator_prompt.md                 # 并行 code_annotator 子代理逐行中文注释规范
├── examples/
│   ├── minimal_curriculum.example.json     # 含完整 3 站 + 3 层图四 + 双向返程 + 实时场景 + 13 档案的最小可运行示例
│   └── minimal_tour.example.json           # 配套 3 列交互式动态导览最小可运行示例
└── tests/
    └── smoke_test.mjs                      # 零依赖端到端冒烟与 CDP 回归测试套件
```

---

## 环境要求

- **Node.js `>= 20`**：使用原生 `fetch` 与 `WebSocket`，无需 `npm install`
- **Git**：用于 `--github` 浅克隆与仓库 commit 元信息提取
- **Microsoft Edge / Google Chrome**：仅运行 `verify-html` Headless CDP 自动校验时需要；生成后的最终 `.html` 产物纯离线双击即可打开

## License

[MIT](./LICENSE)
