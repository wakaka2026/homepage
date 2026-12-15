# 个人网站

基于 Astro 的静态个人网站，用来持续积累作品。内容写在 Markdown / JSON 文件里，加作品不用改代码。已集成 **Sveltia CMS 内容管理后台**，可在浏览器里可视化改文字、加作品。

## 本地运行

```bash
npm install
npm run dev      # 本地开发，默认 http://localhost:4321
npm run build    # 生成静态文件到 dist/
npm run preview  # 预览构建结果
```

## 改基本信息

编辑 `src/data/site.json`：名字、简介、邮箱、GitHub 链接都在这里。这个文件也可以在下述后台里图形化编辑。

## 网站结构

| 页面 | 地址 | 作用 |
|------|------|------|
| 首页 | `/` | 简介 + 分类入口 + 精选作品 + 最近喜欢 |
| 作品 | `/works` | 全部作品，顶部按分类筛选（网页 / 小程序 / 表情包 / 财务分析…） |
| 作品详情 | `/works/xxx` | 每个作品的完整介绍 |
| 喜欢的东西 | `/likes` | 个人兴趣收藏 |
| 关于 | `/about` | 自我介绍与联系方式 |

旧地址 `/miniapps`、`/finance` 保留为自动跳转，分别跳到 `/works?cat=miniapp`、`/works?cat=finance`。

## 怎么加一个新作品

在 `src/content/projects/` 新建一个 `.md` 文件，文件名用英文短横线，比如 `my-new-tool.md`（这个名字就是详情页地址 `/works/my-new-tool`）。

```markdown
---
title: 作品名称
description: 一句话简介
category: miniapp        # web / miniapp / sticker / finance / other
year: 2026
tags: [标签1, 标签2]
accent: "#4f46e5"        # 卡片主题色，必须加引号
featured: false          # true = 首页精选
order: 5                 # 数字越小越靠前
demo: https://...        # 可选，成品链接
repo: https://...        # 可选，源码链接
---

## 背景
为什么做这个。

## 我做了什么
具体做了哪些事。

## 结果
效果如何。

## 复盘
学到了什么。
```

保存后刷新页面即可。category 决定作品在 `/works` 页的哪个筛选分类下，也决定卡片图标和封面样式。

### 加一个新分类（需要改代码，一次性的）

分类集中在 `src/data/categories.ts`，新增一项即可——导航入口、首页分类卡、作品页筛选按钮、卡片图标都会自动生成：

```ts
{ id: 'video', label: '视频', icon: 'sparkle', cover: 'other', intro: '偶尔剪点小视频。' }
```

- `id`：英文短横线，要写进作品的 `category` 字段
- `icon`：`src/components/Icon.astro` 里的图标名
- `cover`：`web / phone / sticker / chart / other` 之一，决定卡片封面插画
- `intro`：首页分类卡的说明文字

**改完 `categories.ts` 后，还要同步改 `public/admin/config.yml` 里 `category` 字段的 `options`**，加一行 `{ label: 视频, value: video }`，这样后台下拉框才能选到新分类。两处都改完提交推送，EdgeOne 自动部署后生效。

## 怎么加一条"喜欢的东西"

在 `src/content/likes/` 新建 `.md`：

```markdown
---
title: 名称
note: 一句话说明
type: 工具              # 分类，如 工具 / 阅读 / 生活
link: https://...       # 可选
order: 5
---
```

## 内容管理后台（Sveltia CMS）

网站带一个 `/admin` 后台，登录后可在线改站点文字、增删改作品和收藏，保存后自动提交到 GitHub 并触发 EdgeOne 重新部署。**无需服务器，完全免费。**

### 首次配置（一次性）

1. **建 GitHub 仓库**：在 GitHub 建一个仓库（可以是私有），把本项目 push 上去
   ```bash
   git remote add origin https://github.com/你的用户名/你的仓库名.git
   git branch -M main
   git push -u origin main
   ```
2. **改配置**：编辑 `public/admin/config.yml`，把 `repo: YOUR_USERNAME/YOUR_REPO` 改成 `repo: 你的用户名/你的仓库名`
3. **重新构建部署**（把改动 push 上去）

### 登录后台（Access Token 方式，无需 OAuth）

1. 打开 `https://你的域名/admin`
2. 点 **Sign in with Token**
3. 按提示打开 GitHub 令牌生成页，生成一个 **Fine-grained token**，权限给:
   - Contents: **Read and write**
   - Metadata: Read（自动带）
4. 复制令牌，粘贴回后台登录框

令牌保存在你自己的浏览器里，别人无法使用。这台设备登录一次后，之后不用重复贴。

> 为什么用令牌而不是普通登录：Sveltia 的 GitHub PKCE 登录目前尚未实现，令牌方式是唯一无需自建 OAuth 服务器的方案，对单人使用的个人站最简单可靠。

### 后台能改什么

| 栏目 | 内容 | 对应文件 |
|---|---|---|
| 站点设置 | 名字、身份、简介、邮箱、GitHub、微信 | `src/data/site.json` |
| 作品 | 所有作品（分类可选网页 / 小程序 / 表情包 / 财务分析 / 其他） | `src/content/projects/*.md` |
| 喜欢的东西 | 收藏条目 | `src/content/likes/*.md` |

改完点 **Publish**，会自动提交到 Git → EdgeOne 自动重新部署 → 几分钟后线上更新。

### 图片上传

后台可上传图片，存到 `public/media/`，前台用 `/media/文件名` 引用。

## 部署到线上

本站是纯静态站，免费托管首选 **Cloudflare Pages**（带宽不限、允许商用）：

1. 把代码传到 GitHub 仓库
2. 在 [Cloudflare Pages](https://pages.cloudflare.com) 导入该仓库
3. 构建命令填 `npm run build`，输出目录填 `dist`
4. 部署完成后即可访问

**面向中国大陆用户的替代方案**：腾讯云 [EdgeOne Pages](https://edgeone.ai/pages)，国内节点访问快，但绑定自定义域名必须完成 ICP 备案。

不推荐的免费平台：Vercel（默认域名 `vercel.app` 在中国大陆被屏蔽，且 Hobby 计划禁止商用）、Firebase Hosting（Google 服务国内基本不可用）、Netlify（新账号免费额度仅 300 积分，约 15GB 带宽，用完会暂停站点）。GitHub Pages 可用但国内访问不稳定，且仓库必须公开、禁止商用。

## 绑定自己的域名

**强烈建议绑定自有域名，不要用平台送的默认域名**——默认域名更容易被干扰或屏蔽。

1. 在域名商那里买一个域名，比如 `yourname.com`（一年几十元）
2. 在托管平台的项目设置里添加自定义域名
3. 按提示在域名商处修改 DNS 记录（通常是 CNAME 或 A 记录）
4. 等待生效（几分钟到几小时）

把 `astro.config.mjs` 里的 `site: 'https://example.com'` 改成你的真实域名。

> 各家免费额度调整频繁，上线前请以官网价格页为准。

## 详细方案：腾讯云 EdgeOne Makers + 已备案域名（国内访问首选）

适合绑定自有域名部署。EdgeOne 国内节点快，但绑定大陆节点域名需要 ICP 备案。

### 第 0 步：选加速区域（决定是否要备案）

创建项目时会要求选择"加速区域"，决定节点分配和备案要求：

| 加速区域 | 国内访问 | 自定义域名需备案 | 说明 |
|---|---|---|---|
| 中国大陆可用区 | 最快 | 需要 | 需先买大陆服务器才能备案 |
| 全球可用区（含中国大陆） | 快 | 需要 | 同样需备案 |
| 全球可用区（不含中国大陆） | 慢、不稳定 | **不需要** | 免备案，当前方案选这个 |

**当前域名未备案，选"全球可用区（不含中国大陆）"**——零成本、立即上线，代价是大陆访问慢一些。作品集低频访问可接受。

> ICP 备案的门槛：必须先在腾讯云买中国大陆、包年包月 3 个月及以上、有公网 IP 的服务器，个人备案还要身份证照片，管局审核最长 20 个工作日。若将来域名有了商业价值，再考虑买服务器备案、切换到国内节点。

### 第 1 步：代码上传 Git 仓库

Makers 推荐用 Git 导入以获得自动部署能力。把本项目代码传到 GitHub 或 Gitee 仓库。

> 注意：创建项目时若选"直接上传"，之后**无法切换到 Git 集成**，就没有 push 自动部署了。请用"导入 Git 仓库"方式。

### 第 2 步：创建 Makers 项目

1. 登录 [EdgeOne 控制台](https://console.cloud.tencent.com/edgeone)
2. 切到 **Makers** Tab（新版控制台中 Pages 已更名为 Makers）
3. 创建项目 → 选择"导入 Git 仓库"
4. 授权 GitHub / Gitee，选中你的仓库

### 第 3 步：配置构建（关键）

- 构建命令：`npm run build`
- 输出目录：`dist`
- Node.js 版本：20（或 18）
- 框架预设：Astro
- 加速区域：**全球可用区（不含中国大陆）**（域名未备案时）

点击"开始部署"，构建完成后用预览链接验证页面正常。

> 平台提供的项目域名 / 部署域名在中国大陆会返回 401（不含大陆区下境外网络可访问），**不能作为正式访问地址**，务必绑定自有域名。绑定自有域名后大陆访问走域名通道，不受 401 限制，只是速度慢一些。

### 第 4 步：绑定自有域名（当前域名无需备案）

1. 项目详情 → **域名管理** → 添加自定义域名
2. 输入域名（根域名 `example.com` 或子域名 `www.example.com`）
3. 按弹窗指引，在域名注册商处添加解析记录完成**归属权验证**
4. 配置 **CNAME 记录**，指向 EdgeOne 提供的地址
5. 到 **HTTPS 配置** 手动申请免费证书并完成配置（域名添加后不会自动签发证书，不做这步浏览器会报不安全）
6. 等待 DNS 生效（几分钟到几小时），用自己的域名访问验证

### 第 5 步：日常更新（自动部署）

配置完成后，更新作品只需：

```bash
git add .
git commit -m "更新作品"
git push
```

EdgeOne 自动拉取 → 构建 → 部署，几分钟后线上即更新，无需再登录控制台。

### 常见排障

- 部署成功但页面 404：检查构建输出目录是否为 `dist`，且根目录有 `index.html`
- 预览链接 401：正常现象，3 小时过期，用自有域名访问
- 构建失败：看构建日志，多为 Node 版本不兼容或依赖安装失败，可指定 Node 20
- 域名访问报不安全：HTTPS 证书未配置，去"HTTPS 配置"申请免费证书

> 免费版定位为个人 / 演示用途，不提供 SLA；个人作品集完全够用。
> 官方部署文档：https://cloud.tencent.com/document/product/1552/119338

## 关于示例内容

`src/content/` 里的 6 个作品和 4 条收藏都是**示例模板**，用来展示网站效果。请替换成你自己的真实内容。
