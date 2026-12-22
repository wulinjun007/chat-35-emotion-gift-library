# 对话 35｜情绪价值数字商品：概念库、七个字段与浏览器可行性

- 在线页面：https://wulinjun007.github.io/chat-35-emotion-gift-library/
- 完整报告：[report.md](report.md)（十节：需求、分层思维、GitHub 仓库、第一性原理、建站、100×、HMI 风险、心智模型、去 AI 味、验证）
- 交互工具：情绪商品概念筛选台（18 个原创示例、七字段完整度、可调权重评分、场景筛选与搜索、新增修改删除、导出 Markdown）
- 视觉风格：玻璃糖纸·半透明叠色

## 本地运行

直接用浏览器打开 index.html 即可，无需安装依赖。

## 测试

```bash
node tests/core.test.js          # 核心逻辑单元测试
# 交互测试需 Playwright：tests/ui.interact.mjs 导出一个接收 page 的函数
```

## 说明

- 页面里 2 张照片为 AI 生成，已在图注标明；为了用 GitHub API 推送，图片以内嵌方式写进 index.html，assets/ 目录未入库。
- 18 个概念是本站原创示例。Grok 说生成的《资产65_原创情绪价值商品内容库.md》未随对话导出。
- 对话来的内容标「来源：用户 Grok 对话，未独立核验」；阈值是建议值，推断已标注。试跑脚本和输出在 trials/。
- 代码以 MIT 许可发布；第三方仓库信息仅为引用。
