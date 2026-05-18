# 🚀 一句话生成产品落地页 · Claude Code Skill 包

> **粘贴一句提示词 → 3 分钟出完整落地页 → 一条命令部署上线**

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-Skill-orange)](https://claude.ai/code)

---

## 📦 你购买到的东西

| 文件 | 说明 |
|------|------|
| `skills/landing-page-generator.md` | **核心技能文件** — 丢进 `.claude/skills/` 即可激活 |
| `prompts/01-saas-product.md` | SaaS / 工具类产品 Prompt 模板 |
| `prompts/02-ecommerce-product.md` | 电商 / 实体产品 Prompt 模板 |
| `prompts/03-personal-portfolio.md` | 个人作品集 / 服务页 Prompt 模板 |
| `prompts/04-mobile-app.md` | App / 小程序推广页 Prompt 模板 |
| `prompts/05-event-course.md` | 课程 / 活动报名页 Prompt 模板 |
| `tutorial/使用教程.md` | **图文教程** — 从安装到部署全流程 |
| `examples/codesnap-demo/` | 完整 Demo 项目，可直接跑起来看效果 |

---

## ⚡ 5 分钟上手

```bash
# 1. 安装技能（全局生效）
cp skills/landing-page-generator.md ~/.claude/skills/

# 2. 打开 Claude Code，挑一个模板粘贴，回车
#    例如：prompts/01-saas-product.md 里的内容

# 3. Claude 自动生成 React + Tailwind 完整落地页
#    本地预览 → 微调 → vercel --prod 部署
```

**你只需要回答 2 个问题 + 点一下部署确认。**

---

## 🎯 生成的落地页包含

| 板块 | 内容 |
|------|------|
| ✅ 导航栏 | 毛玻璃效果 + CTA 按钮 |
| ✅ Hero 区 | 渐变标题 + 产品预览 |
| ✅ 社会证明 | 数据指标 / Logo 墙 |
| ✅ 功能展示 | 3-6 个功能卡片 |
| ✅ 工作原理 | 3-4 步流程图 |
| ✅ 用户评价 | 案例卡片 |
| ✅ 定价区 | 2-3 档方案 |
| ✅ 底部 CTA | 行动号召 + Footer |

---

## 🖥️ 在线 Demo

👉 **[点击查看 Skill 生成的落地页效果](https://codesnap-mocha.vercel.app)**

内置 **CodeSnap** 完整落地页示例：

```bash
cd examples/codesnap-demo
npm install
npm run dev
# 浏览器打开 http://localhost:5173
```

代码漂亮，单文件 `App.tsx`，可直接当项目模板用。

---

## 🛠️ 技术栈

- React 18 + TypeScript
- Tailwind CSS v4（CDN，零配置）
- Vite 构建
- 一条命令部署到 Vercel

---

## ❓ 适用人群

- 创业者 / 独立开发者：快速验证想法
- 产品经理：无需开发，自己出落地页
- 自由职业者：给客户快速出方案
- 开发者：不想重复写样板代码

---

## 📄 许可证

MIT License — 购买后可自由使用、修改、商用。

---

## 📮 售后支持

购买后有任何问题，提 Issue 或邮件联系。
