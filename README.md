# 6.62607015.com · The Planck Constant

围绕普朗克常数的中英双语科普静态站点。域名 `62607015.com` + 主机名 `6`，合起来正是普朗克常数 `6.62607015 × 10⁻³⁴ J·s`。

A bilingual (中文 / English) static science site about the Planck constant.

## 内容结构 / Content

- **00 一串数字，一道分界线** — 常数概览
- **01 黑体辐射：经典物理的暗礁** — 瑞利-金斯公式、维恩近似、紫外灾变
- **02 量子假说：能量是一份一份的** — 1900-12-14，E = hν
- **03 普朗克辐射定律** — 按频率/波长的两种形式，两个极限退化
- **04 反过来定义一千克** — 2019 SI 改革，基布尔天平，h 被固定为精确值
- **05 h 的余波** — 光电效应、玻尔模型、德布罗意波、不确定原理、普朗克单位制

## 技术栈 / Stack

- 纯静态：`index.html` + `css/styles.css` + `js/i18n.js` + `js/main.js`
- 公式渲染：MathJax 3（CDN，SVG 输出）
- 字体：Space Grotesk / JetBrains Mono / Noto Sans SC（Google Fonts CDN）
- 双语：页首「中 / EN」切换，偏好存入 `localStorage`
- 背景：Canvas 粒子 + 量子波形动画，尊重 `prefers-reduced-motion`
- 响应式：桌面 / 平板 / 手机自适应，移动端折叠菜单

## 本地预览 / Local Preview

```bash
# 任意静态服务器即可
python -m http.server 8765
# 然后访问 http://localhost:8765
```

## 部署到 Cloudflare Pages / Deploy

本站为纯静态站点，无构建步骤。两种方式任选：

### 方式 A：直接上传（最简单）
1. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**
2. 把本项目根目录下的所有文件打包上传（包含 `index.html`、`css/`、`js/`、`_headers`）
3. 部署完成后绑定自定义域名（见下）

### 方式 B：Git 连接（推荐持续部署）
1. 把项目推到 GitHub/GitLab
2. Cloudflare Pages → **Create a project** → 连接仓库
3. 构建配置：
   - Framework preset：`None`
   - Build command：（留空）
   - Build output directory：`/`（根目录）
4. 每次 push 自动部署

### 自定义域名
站点最终访问地址为 `6.62607015.com`（域名 `62607015.com` + 主机名 `6`，合起来即普朗克常数）。在 Pages 项目 → **Custom domains** 中添加 `6.62607015.com` 这个完整子域即可，Cloudflare 会自动签发 SSL 证书。

## 文件说明 / Files

```
index.html        页面结构（含 MathJax 公式）
css/styles.css    深色科技感样式
js/i18n.js        全部中英文文案 + 切换数据
js/main.js        语言切换 / 滚动动画 / 粒子背景
_headers          Cloudflare Pages 安全头与缓存策略
```

## 备注

- 默认语言为中文，可在页首切换为 English，选择会被浏览器记住。
- 公式经 MathJax 渲染为 SVG，确保跨平台显示一致、严谨。
