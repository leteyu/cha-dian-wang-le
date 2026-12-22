# 「差点忘了」官方网站

纯静态、零构建、零外部 CDN 依赖的「差点忘了」官方展示站。线上地址：

**https://leteyu.github.io/cha-dian-wang-le/**

- 用户协议：https://leteyu.github.io/cha-dian-wang-le/agreement.html
- 隐私政策：https://leteyu.github.io/cha-dian-wang-le/privacy.html

## 当前内容

- 展示 **HarmonyOS NEXT 版 v3.4.2**（`com.chadianwang.reminder`，API 24+）与 **Android 原生版 v5.0.0**（`com.chadianwangle.v5`，Android 8.0+）两个平台
- 可交互手机演示：卡包 / 票卡视图切换、上滑完成与撤销、搜索与类型筛选、快速新建、重置
- 6 张 HarmonyOS NEXT 真机截图（`assets/shots/`），点击可放大预览（Lightbox）
- 核心能力 Bento、设计语言、双平台版本动态、下载区、常见问题
- 浅色 / 深色主题切换（`localStorage: cdwl-theme`）、移动端抽屉菜单、滚动 Reveal 动效
- 协议页与隐私政策已覆盖 HarmonyOS NEXT 与 Android 两个版本，更新日期 2026-12-22

## 目录结构

```text
cha-dian-wang-le-website/
├── index.html                     # 官网首页（含可交互手机演示）
├── styles.css                     # 纯色极简画布 + 浅/深色自适应主题样式
├── app.js                         # 主题切换、演示交互、截图画廊 Lightbox
├── 404.html                       # 极简风格 404 页面
├── agreement.html                 # 用户协议（AGC 协议链接可直接指向本页）
├── privacy.html                   # 隐私政策
├── legal.css                      # 协议与隐私文档样式（与官网同一套主题）
├── robots.txt                     # 搜索引擎抓取规则
├── sitemap.xml                    # 站点地图
├── .nojekyll                      # 禁用 Jekyll 处理，确保静态文件原样托管
├── assets/
│   ├── app-icon.svg               # 极简矢量应用图标与浏览器 Favicon
│   └── shots/                     # HarmonyOS NEXT 真机截图（640 宽 JPEG）
│       ├── deck-light.jpg         # 卡包 · 今日专注票卡（浅色）
│       ├── list-light.jpg         # 票卡 · 搜索、筛选与已归档票夹
│       ├── deck-dark.jpg          # 深色墨韵 · 考试票卡
│       ├── settings-light.jpg     # 账号与票夹设置 · 学习通直连同步
│       ├── add-sheet-dark.jpg     # 添加到票夹 · 深色
│       └── privacy-light.jpg      # 首次启动 · 隐私说明与权限申请
├── .github/
│   └── workflows/
│       └── pages.yml              # GitHub Actions 自动部署工作流
└── README.md                      # 本文档
```

## 部署方式

本仓库已启用 GitHub Pages 的 **GitHub Actions** 部署：推送到 `main` 分支后，`.github/workflows/pages.yml` 自动发布仓库根目录。

本地预览：

```bash
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

## 维护说明

- 应用版本升级时，需同步更新：`index.html`（hero 徽标、版本动态、下载区、footer）、`agreement.html` / `privacy.html`（版本号、适用版本、更新日期）以及本 README。
- 下载链接指向 GitHub Release 资产：
  - Android：https://github.com/leteyu/chadian-native-v5/releases/download/v5.0.0/chadianwangle-v5.0.0-native-signed.apk
  - HarmonyOS：https://github.com/leteyu/cha-dian-wang-le
- 站点全部使用相对路径，可直接部署在任意子路径下。
