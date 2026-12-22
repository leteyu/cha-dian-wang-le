# 差点忘了 · 官网仓库

「差点忘了」的纯静态官网，无构建步骤、无外部框架和 CDN 依赖（原生 HTML + CSS + JS）。

- 线上地址：https://leteyu.github.io/cha-dian-wang-le/
- 双端源码与 Release：https://github.com/leteyu/cha-dian-wang-le-app
- 隐私政策：https://leteyu.github.io/cha-dian-wang-le/privacy.html · 用户协议：https://leteyu.github.io/cha-dian-wang-le/agreement.html

## 技术与功能

- **零构建纯静态**：`index.html`、`styles.css`、`app.js` 直接由 GitHub Pages 托管，推送到 `main` 自动触发 `.github/workflows/pages.yml` 部署。
- **双端切换与交互演示**：支持 `双端 / Android / 鸿蒙` 参数切换、`⌘K` 跨标签搜索（技术实现 + FAQ）、浅色/深色主题记忆，以及与 7 日图联动的本地待办演示列表。
- **移动端适配**：桌面端三栏布局，平板与手机端自动切为抽屉侧边栏与单列布局，适配 `viewport-fit=cover` 安全区。

## 下载链接

- Android v5.0.3（gh-proxy.com 加速）：https://gh-proxy.com/https://github.com/leteyu/cha-dian-wang-le-app/releases/download/v5.0.3/chadianwangle-v5.0.3-signed.apk
- Android v5.0.3（GitHub 直链，174 KB，SHA-256 `5ea8bff8…c5b5`）：https://github.com/leteyu/cha-dian-wang-le-app/releases/download/v5.0.3/chadianwangle-v5.0.3-signed.apk
- HarmonyOS NEXT v3.4.3：https://github.com/leteyu/cha-dian-wang-le-app/tree/main/harmonyos （不分发预签名 HAP，需用 DevEco Studio 自构，华为应用市场筹备中）
