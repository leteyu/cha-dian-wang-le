# 「差点忘了」官方网站

纯静态、零构建、零外部 CDN 依赖的「差点忘了」官方展示站。线上地址：

**https://leteyu.github.io/cha-dian-wang-le/**

- 用户协议：https://leteyu.github.io/cha-dian-wang-le/agreement.html
- 隐私政策：https://leteyu.github.io/cha-dian-wang-le/privacy.html

## 当前内容

- 展示 **HarmonyOS NEXT 版 v3.4.2**（`com.chadianwang.reminder`，API 24+）与 **Android 版 v5.0.1**（`com.chadianwangle.app`，Android 8.0+）两个平台
- 可交互手机演示（对齐最新版界面）：暖纸感画布、六色装帧卡片、四槽液态玻璃胶囊 Dock（卡包 / 清单 / 全部 / 工具）、「全部」弹出切换卡片状态菜单、「工具」弹出快捷操作菜单、清单搜索与多选、今日到期 / 48h 临近 / 考试 / 已逾期 / 已置顶筛选、只看作业 / 考试、上滑完成与撤销、快速新建、重置
- 6 张最新真机截图（`assets/shots/`，640×1515）：前 4 张为 HarmonyOS NEXT 新版界面（卡包、全部卡片清单、切换卡片状态菜单、快捷操作菜单），后 2 张为 Android 新版界面（任务清单、卡包）；点击可放大预览（Lightbox）
  - 说明：Android 两张截图来自已发布的 Android 版 v5.0.1（`com.chadianwangle.app`），下载区提供同一版本的签名 APK；另有纯原生 Java 卡片堆版（`com.chadianwangle.v5`）的 v5.0.1 在 `leteyu/chadian-native-v5` 仓库发布
- 核心能力 Bento、设计语言（暖纸画布 / 六色装帧卡片 / 四槽胶囊 Dock 与弹性菜单）、双平台版本动态、下载区、常见问题
- 浅色 / 深色主题切换（`localStorage: cdwl-theme`）、移动端抽屉菜单、滚动 Reveal 动效
- 协议页与隐私政策已覆盖 HarmonyOS NEXT 与 Android 两个版本，更新日期 2026-12-22

## 目录结构

```text
cha-dian-wang-le-website/
├── index.html                     # 官网首页（含可交互手机演示）
├── styles.css                     # 暖纸感画布 + 六色装帧卡片 + 四槽胶囊 Dock + 浅/深色自适应主题样式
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
│   └── shots/                     # 最新真机截图（640×1515 JPEG）
│       ├── harmony-deck.jpg           # HarmonyOS · 卡包：优先处理逾期任务、7 日趋势
│       ├── harmony-list.jpg           # HarmonyOS · 全部卡片清单（考试 + 逾期作业）
│       ├── harmony-status-menu.jpg    # HarmonyOS · 切换卡片状态菜单（已置顶/已逾期/考试日程/即将截止/今日到期/全部）
│       ├── harmony-quick-menu.jpg     # HarmonyOS · 快捷操作菜单（同步学习通/新建卡片/7 日趋势/25m 专注）
│       ├── android-list.jpg           # Android · 任务清单（学习通安全验证、全部分类/作业/考试）
│       └── android-deck.jpg           # Android · 卡包（已逾期 11 天，待核对作业）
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
  - Android：https://github.com/leteyu/cha-dian-wang-le-android/releases/download/v5.0.1/chadianwangle-v5.0.1-signed.apk（v5.0.1 · 165 KB · SHA-256 `93e1cbdc…05ae`）
  - Android 原生版（纯原生 Java 卡片堆）：https://github.com/leteyu/chadian-native-v5/releases/download/v5.0.1/chadianwangle-v5.0.1-native-signed.apk
  - HarmonyOS：https://github.com/leteyu/cha-dian-wang-le
- 站点全部使用相对路径，可直接部署在任意子路径下。
