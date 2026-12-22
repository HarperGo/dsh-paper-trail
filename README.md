# PaperTrail

### 让每一次推荐，都成为下一次阅读的起点。

PaperTrail 是一个 **DeepSeek Harness 原生插件**，主要解决科研阅读里最靠前的问题：**下一篇该读哪篇**。它把论文推荐拆成课题相关、社区热门与意外探索三条路径，让你自己调配比例，看到来源和理由；也可以从 1–3 篇种子论文出发，找最相近的 2 篇并看到相似依据。读完之后，再把收获、推荐历史和论文关联留下来。

[**作品网站**](https://harpergo.github.io/dsh-paper-trail/) · [**30 秒演示**](docs/assets/demo.mp4) · [**调研原稿**](docs/research.md) · [**迭代日志**](docs/iteration-log.md)

[![PaperTrail：论文发现页](docs/assets/discover.png)](https://harpergo.github.io/dsh-paper-trail/)

## 我主要想解决什么

我自己的困扰主要在论文推荐，而不是“没有论文读”：

- 关键词搜索给出一长串论文，却不知道先读哪几篇；
- 常见的 feed 只有一种排序：只看相关会越读越窄，只看热门又容易离题。我想要“相关 / 热闹 / 一点意外”的权重能调，来源和理由能看见；
- 推荐结果是一次性的。换个课题、过一天再回来，上次的候选、来源和理由都不在了；读完的收获也接不回下一次。

所以推荐是 PaperTrail 的主线：先决定今天读什么，再让读过的东西留下。阅读页、收获记录、推荐历史和研究脉络都是这条推荐链的延续。

## 推荐怎么工作

- **课题相关**：用研究描述、当前课题和最多 3 个未解决问题组成检索，去 arXiv 找直接相关的论文。
- **社区热门**：取 Hugging Face Daily Papers 的近期社区热度。它只代表社区活动，不代表学术影响力。
- **意外探索**：同样来自近期 Daily Papers，但优先挑与你当前课题及已读论文重合度更低的候选，给阅读留一点意外。
- **可调比例**：专注 `8:1:1`、均衡 `6:3:1`、探索 `4:3:3`，或者自定义三个整数；名额按比例分配到三路。
- **有解释的候选**：每篇都带来源和推荐理由，并保留是否已在文献库、当前阅读状态与笔记数；同批去重。
- **种子论文 → 最相近 2 篇**：输入 1–3 篇 arXiv 链接、ID 或完整标题，按标题/摘要词面重合与共享作者，为每篇排出最相近的 2 篇。输入多篇种子时，还会检测共同关键词与共享作者，作为「可能同组 / 分支」的可核对线索——不把这些线索说成学术结论。

每次推荐会存成一次运行快照。当前课题自动恢复上次结果，推荐历史可以展开之前的每一次；旧的推荐记录也会从事件日志回填，并标注「从本地历史恢复」。

## 读完以后

读完的论文不会白读：在阅读页写下一句收获，它会自动归档到「我的文献」并标记为已读；也可以把它和之前读过的论文建立关系，再到「研究脉络」查看一张可交互的关系网。网络里同时有你的确认关系、共同研究问题和文本相近线索，节点按阅读状态着色、可点回阅读页。未解决的问题会继续进入下一轮推荐检索，已读论文会作为探索的参照——让推荐不止停在一次列表里。

![PaperTrail 30 秒演示](docs/assets/demo.gif)

## 产品面

| 页面 | 你可以做什么 |
|---|---|
| **论文发现** | 按课题相关、社区热门、意外探索三路推荐；切换或自定义配比；每条显示来源与理由；在结果卡上直接标记阅读状态；打开推荐历史中任意一次快照 |
| **论文阅读** | 标题与「阅读与笔记」打开阅读页；一句话简介取摘要第一句，完整摘要可展开；写「我的收获记录」，保存后自动归档为已读；与已有文献建立关系 |
| **我的文献** | 按课题自动加载文献列表；用模糊描述找回论文；文献标题与「阅读与笔记」回到同一个阅读入口 |
| **研究脉络** | 保留以研究问题为中心的列表，并新增可交互的论文关系网：按阅读状态着色，区分你确认的关系、共同研究问题和文本相近线索；节点可点回阅读页 |

几个有意做对的细节：

- **推荐有控制权**：课题相关、社区热门、意外探索可按预设或自定义配比混合；每条论文都显示推荐原因、年份与来源。Hugging Face 热度明确标注为社区活跃度，不冒充学术影响力。
- **推荐留得住**：每次发现保存为一次运行快照；离开再回来，自动恢复当前课题最近一次结果，历史按时间可查看。旧记录会从事件日志回填并标注「从本地历史恢复」。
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
| `paper_discover` | arXiv / Hugging Face Daily Papers 三路发现、1–3 篇种子的相近工作，并保存运行快照 |
| `paper_feedback` | 设置论文在当前课题下的阅读状态与反馈 |
| `paper_note` | 保存原话、问题、总结或局限，可带引用和页码 |
| `paper_recall` | 用模糊描述找回个人文献 |
| `paper_library` | 列出或导出当前课题的文献 |
| `paper_question` | 创建、更新、连接研究问题 |
| `paper_map` | 返回问题、论文、笔记和论文关系 |

页面和工具共用同一个 Host 服务。阅读页、推荐历史、论文关系的页面操作也通过本地 `/paper-trail` 命令桥交给同一个 PaperTrail store，不是另一套 mock 数据。

## 验证

```text
ℹ tests 21
ℹ pass 21
ℹ fail 0
```

覆盖 Host 数据层、三路发现与限流、模糊找回、研究问题、UI 命令桥、页面内选题、阅读页保存、论文关系与跨课题校验；还覆盖种子相似度 / 共享作者、论文关系网构建和种子推荐页面。详细的手工验收与限制见 [docs/validation.md](docs/validation.md)。

当前已知边界：没有 PDF 全文阅读器与语义向量检索；种子相近度是**词面一致 + 共享作者**的可核对线索，不是模型生成的学术判断；Hugging Face 热门只是社区信号；关系由用户手动建立；研究问题由用户维护，PaperTrail 不自动生成或验证学术结论。

数据目前完全在本地（SQLite 单文件，可设 `PAPER_TRAIL_HOME`）。云端多端同步尚未实现；macOS 已实测，Windows / Linux 还需要真实安装测试。路线与取舍见 [云端与跨平台](docs/cloud-and-platform.md)。

## 迭代与真实反馈

产品目前经历了五轮由 5 位同学试用反馈推动的修改。网页的「Feedback → Change」时间线列出了每一轮的原话或观察、改动与验证；以及一次对信息架构的纠正：**推荐历史应该留在论文发现页里，而不是顶层的第四个 tab。**

0.2.0 还加入了一轮朋友的产品评审：种子论文的相近推荐、关系网可视化、动机与亮点、云端和跨平台。它记录在 [iteration-log.md](docs/iteration-log.md) 的第六节，没有冒充同学试用。

完整记录：[docs/iteration-log.md](docs/iteration-log.md)

> 这五轮反馈来自 5 位同学试用 PaperTrail 后的真实反馈，由项目作者记录并匿名整理；公开版本不展示同学姓名与头像。试用过程、记录方法以及后续试用模板在 [docs/user-testing.md](docs/user-testing.md)。

如果你或你的同学愿意继续试用，欢迎提交 [Trial feedback issue](https://github.com/HarperGo/dsh-paper-trail/issues/new?template=trial-feedback.yml)。新的反馈会继续写进迭代日志。

## 文档

- [作品网站源码](docs/index.html) · [样式](docs/styles.css)
- [架构](docs/architecture.md) — 推荐主线、SQLite、三路候选与恢复流程
- [调研与设计原稿](docs/research.md) — 2026-12-20 的开源候选与选题过程
- [迭代日志](docs/iteration-log.md) — 真实反馈 → 改动 → 验证
- [验证](docs/validation.md) — 21 项自动化测试与手工验收
- [云端与跨平台](docs/cloud-and-platform.md) — 本地优先、用户云盘和 Windows 的下一步
- [试用脚本](docs/user-testing.md) — 如何做、如何记录、别编
- [CHANGELOG](CHANGELOG.md)

## 致谢

这是一个独立实现。前期调研参考了 `dsh-paper-kb`、`dsh-plugin-academic-paper`、`dsh-knowledgepalace` 的公开设计与文档，没有把它们的源码打入包内；具体链接与取舍见 [调研原稿](docs/research.md)。

数据源：[arXiv](https://arxiv.org/)、[Hugging Face Daily Papers](https://huggingface.co/papers)。

## License

[MIT](LICENSE) © 2026 PaperTrail contributors
