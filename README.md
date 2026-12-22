# 「差点忘了」官方网站

纯静态、零构建、零外部 CDN 依赖的「差点忘了」官方旗舰展示站。线上地址：

**https://leteyu.github.io/cha-dian-wang-le/**

- 双端源码 & 安装包仓库：**https://github.com/leteyu/cha-dian-wang-le-app**
- 统一 Release 下载：**https://github.com/leteyu/cha-dian-wang-le-app/releases/tag/v5.0.2**
- 用户协议：https://leteyu.github.io/cha-dian-wang-le/agreement.html
- 隐私政策：https://leteyu.github.io/cha-dian-wang-le/privacy.html

## 当前内容

- 展示统一仓库 [`leteyu/cha-dian-wang-le-app`](https://github.com/leteyu/cha-dian-wang-le-app) 下的 **HarmonyOS NEXT v3.4.2**（`com.chadianwang.reminder`，API 24+）与 **Android v5.0.1**（`com.chadianwangle.app`，Android 8.0+）双端旗舰版本
- **Apple Studio 冷画布 + 液态玻璃旗舰视觉**：冷调画布、柔和环境光场、六色流光液态玻璃卡片、微镜面高光与高对比排版
- **可交互手机演示**：支持 3D 流光卡包滑动、**轻点卡片 90° 展开详情（含四格快捷中心与五档进度条）**、上滑完成与撤销、四槽液态玻璃胶囊 Dock（卡包 / 清单 / 全部 / 工具）、状态菜单、快捷新建与重置
- **精选 3 张最新真机实拍截图**（`assets/shots/`）：3D 流光卡包、90° 丝滑卡片详情与全部卡片清单，钛金属玻璃画框三列排布，点击支持高清 Lightbox 放大预览
- 浅色 / 深色主题无缝切换（`localStorage: cdwl-theme`）、响应式导航与滚动 Reveal 动效

## 下载与获取（统一托管于 `cha-dian-wang-le-app`）

- **Android v5.0.2 签名 APK（国内加速）**：https://gh-proxy.com/https://github.com/leteyu/cha-dian-wang-le-app/releases/download/v5.0.2/chadianwangle-v5.0.2-signed.apk
- **Android v5.0.2 签名 APK（GitHub 直链）**：https://github.com/leteyu/cha-dian-wang-le-app/releases/download/v5.0.2/chadianwangle-v5.0.2-signed.apk（165 KB · SHA-256 `883ef777…2c35`）
- **HarmonyOS NEXT v3.4.2**：https://github.com/leteyu/cha-dian-wang-le-app/tree/main/harmonyos（不提供预签名 HAP，请拉取源码后使用 DevEco Studio 自行签名构建，或等待后续上架华为应用市场，敬请期待）

## 部署方式

本仓库已启用 GitHub Pages 的 **GitHub Actions** 部署：推送到 `main` 分支后，`.github/workflows/pages.yml` 自动发布仓库根目录。
