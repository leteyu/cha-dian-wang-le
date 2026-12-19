# 「差点忘了」官方网站（HarmonyOS NEXT · v3.0.4）

纯静态、零构建、零外部 CDN 依赖的「差点忘了」官方展示站。可直接上传至 GitHub 并通过 **GitHub Pages** 立即访问，同时兼容根域名（`https://你的用户名.github.io/`）与项目子路径（`https://你的用户名.github.io/仓库名/`）。

## 目录结构

```text
cha-dian-wang-le-website/
├── index.html                     # 官网首页（含可交互 v3.0.4 手机演示）
├── styles.css                     # 纯色极简画布 + 浅/深色自适应主题样式
├── app.js                         # 主题切换、可交互卡包/列表、上滑完成与撤销逻辑
├── 404.html                       # 极简风格 404 页面
├── agreement.html                 # 用户协议（AGC 协议链接可直接指向本页）
├── privacy.html                   # 隐私政策
├── legal.css                      # 协议与隐私文档样式（与官网同一套主题）
├── .nojekyll                      # 禁用 Jekyll 处理，确保静态文件原样托管
├── assets/
│   └── app-icon.svg               # 极简矢量应用图标与浏览器 Favicon
├── .github/
│   └── workflows/
│       └── pages.yml              # GitHub Actions 自动部署工作流
└── README.md                      # 本文档
```

---

## 一键部署到 GitHub Pages（任选其一）

### 方式一：分支直接发布（最简单，网页拖拽上传也能用）

1. 在 GitHub 新建一个公开仓库（例如 `cha-dian-wang-le-website`）。
2. 将本文件夹内的**所有文件**（注意包含 `.nojekyll` 与 `.github/`）上传到仓库的 `main` 分支根目录：
   - **网页端**：在新建仓库页面点击 **uploading an existing file**，直接把文件夹内所有文件拖进去并提交。
   - **命令行**：
     ```bash
     cd cha-dian-wang-le-website
     git init
     git branch -M main
     git add .
     git commit -m "feat: publish Cha Dian Wang Le official website"
     git remote add origin https://github.com/<你的用户名>/<你的仓库名>.git
     git push -u origin main
     ```
3. 打开仓库的 **Settings → Pages**：
   - **Source** 选择 `Deploy from a branch`
   - **Branch** 选择 `main`，目录选择 `/ (root)`，点击 **Save**。
4. 等待约 30–60 秒，页面顶部会出现你的专属访问地址：
   - `https://<你的用户名>.github.io/<你的仓库名>/`

### 方式二：GitHub Actions 自动部署（已内置工作流）

1. 将本目录推送到仓库的 `main` 分支。
2. 打开仓库 **Settings → Pages**，将 **Source** 切换为 **`GitHub Actions`**。
3. 之后每次推送到 `main` 分支，内置的 `.github/workflows/pages.yml` 都会自动部署最新页面。

---

## 自定义仓库与下载链接

打开 `index.html`，搜索 `https://github.com/your-username/cha-dian-wang-le` 并替换为你的真实 GitHub 仓库或 Releases 地址即可。

## 本地预览

无需安装 Node.js 或任何依赖，直接双击 `index.html` 即可查看，或运行任意静态服务器：

```bash
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```
