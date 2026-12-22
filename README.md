# PaperTrail

### 让每一次阅读，都成为下一次研究的起点。

PaperTrail 是一个 **DeepSeek Harness 原生插件**：把课题级论文发现、阅读收获、推荐历史和研究脉络，连成一条连续的科研工作流。它不只是一个讨论论文的聊天框，而是一张你可以每天回来的本地研究工作台。

[**作品网站**](https://harpergo.github.io/dsh-paper-trail/) · [**24 秒演示**](docs/assets/demo.mp4) · [**调研原稿**](docs/research.md) · [**迭代日志**](docs/iteration-log.md)

[![PaperTrail：论文发现页](docs/assets/discover.png)](https://harpergo.github.io/dsh-paper-trail/)

## 它解决什么

读论文时最常重复的麻烦，不是“搜不到”，而是三个动作彼此断开：

- 推荐在聊天里，读完就散；
- 笔记和原文分家，几天后想不起为什么存；
- 读了二十篇，只有文件夹，没有脉络。

PaperTrail 把这三件事放回同一个循环：**立题 → 三路发现 → 读一句、记一句 → 建立关联 → 回到问题与脉络**。

![PaperTrail 24 秒演示](docs/assets/demo.gif)

## 产品面

| 页面 | 你可以做什么 |
|---|---|
| **论文发现** | 按课题相关、社区热门、意外探索三路发现；切换配比；在结果卡上直接标记阅读状态；打开推荐历史中任意一次快照 |
| **论文阅读** | 标题与「阅读与笔记」打开阅读页；一句话简介取摘要第一句，完整摘要可展开；写「我的收获记录」，保存后自动归档为已读；与已有文献建立关系 |
| **我的文献** | 按课题自动加载文献列表；用模糊描述找回论文；文献标题与「阅读与笔记」回到同一个阅读入口 |
| **研究脉络** | 保留以研究问题为中心的列表，并新增由人工关联构成的论文关系树；节点可点回阅读页 |

几个有意做对的细节：

- **推荐留得住**：每次发现保存为一次运行快照；离开再回来，自动恢复当前课题最近一次结果，历史按时间可查看。旧记录会从事件日志回填并标注「从本地历史恢复」。
- **发现不是只有结果**：每条论文显示推荐原因、年份、来源；Hugging Face 热度明确标注为社区活跃度，不冒充学术影响力。
- **关系不自动编**：论文间关系需要用户在阅读页确认，支持相关 / 基于 / 扩展 / 对比 / 应用 / 背景六类；循环关系显示为循环关联。
- **本地优先**：论文元数据、笔记、问题、推荐快照与关系都在本机 SQLite；笔记不会发给 arXiv 或 Hugging Face。

## 安装

要求 DeepSeek Harness `0.3.0-rc.4`（声明范围 `>=0.3.0-rc.4 <0.4.0-0`）和 Node.js 24.22.3。仓库已包含构建好的 `client.js`，但也可以本地重建。

```bash
git clone https://github.com/HarperGo/dsh-paper-trail.git
cd dsh-paper-trail
npm install
npm run build:client
npm test
```

然后在 DSH 中安装这个本地目录：

1. 打开 **插件管理**；
2. 选择 **安装本地目录**，选中仓库文件夹；
3. 若插件工具未立刻出现，重启 Web profile；
4. 打开一个聊天会话，点击侧栏 **PaperTrail**。

也可以把本目录作为一个 DSH bundle 交给当前安装版本的插件 CLI。数据默认位于 `~/.paper-trail/paper-trail.sqlite3`，可通过 `PAPER_TRAIL_HOME` 修改目录。

> 演示截图使用示例课题和示例数据。真实的 `~/.paper-trail` 不会进入仓库。

## 工具

除了页面，PaperTrail 仍提供 8 个原生 Agent 工具：

| 工具 | 用途 |
|---|---|
| `paper_topic` | 创建、列出课题，设置推荐配比 |
| `paper_discover` | arXiv / Hugging Face Daily Papers 三路发现，并保存运行快照 |
| `paper_feedback` | 设置论文在当前课题下的阅读状态与反馈 |
| `paper_note` | 保存原话、问题、总结或局限，可带引用和页码 |
| `paper_recall` | 用模糊描述找回个人文献 |
| `paper_library` | 列出或导出当前课题的文献 |
| `paper_question` | 创建、更新、连接研究问题 |
| `paper_map` | 返回问题、论文、笔记和论文关系 |

页面和工具共用同一个 Host 服务。阅读页、推荐历史、论文关系的页面操作也通过本地 `/paper-trail` 命令桥交给同一个 PaperTrail store，不是另一套 mock 数据。

## 验证

```text
ℹ tests 17
ℹ pass 17
ℹ fail 0
```

覆盖 Host 数据层、三路发现与限流、模糊找回、研究问题、UI 命令桥、页面内选题、阅读页保存、论文关系与跨课题校验。详细的手工验收与限制见 [docs/validation.md](docs/validation.md)。

当前已知边界：没有 PDF 全文阅读器与语义向量检索；Hugging Face 热门只是社区信号；关系由用户手动建立；研究问题由用户维护，PaperTrail 不自动生成或验证学术结论。

## 迭代与真实反馈

产品目前经历了五轮由真实使用反馈推动的修改。网页的「Feedback → Change」时间线列出了每一轮的原话、改动与验证；以及一次对信息架构的纠正：**推荐历史应该留在论文发现页里，而不是顶层的第四个 tab。**

完整记录：[docs/iteration-log.md](docs/iteration-log.md)

> 这份公开记录只包含项目作者本人的真实使用反馈，没有虚构的同学评价。接下来需要邀请 3–5 位同学做 15 分钟任务测试，再补上外部试用结果——试用脚本、记录表和空白模板已经准备在 [docs/user-testing.md](docs/user-testing.md)。

如果你愿意做第一位外部试用者，欢迎提交 [Trial feedback issue](https://github.com/HarperGo/dsh-paper-trail/issues/new?template=trial-feedback.yml)。真实反馈会继续写进迭代日志。

## 文档

- [作品网站源码](docs/index.html) · [样式](docs/styles.css)
- [架构](docs/architecture.md) — 三个入口、SQLite、发现与恢复流程
- [调研与设计原稿](docs/research.md) — 2026-12-20 的开源候选与选题过程
- [迭代日志](docs/iteration-log.md) — 真实反馈 → 改动 → 验证
- [验证](docs/validation.md) — 17 项自动化测试与手工验收
- [试用脚本](docs/user-testing.md) — 如何做、如何记录、别编
- [CHANGELOG](CHANGELOG.md)

## 致谢

这是一个独立实现。前期调研参考了 `dsh-paper-kb`、`dsh-plugin-academic-paper`、`dsh-knowledgepalace` 的公开设计与文档，没有把它们的源码打入包内；具体链接与取舍见 [调研原稿](docs/research.md)。

数据源：[arXiv](https://arxiv.org/)、[Hugging Face Daily Papers](https://huggingface.co/papers)。

## License

[MIT](LICENSE) © 2026 PaperTrail contributors
