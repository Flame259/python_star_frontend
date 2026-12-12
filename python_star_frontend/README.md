# Python 星球 · Code Adventure

一个活泼卡通、游戏化风格的 Python 学习网站前端原型。

## 文件结构

- `index.html`：网站页面结构
- `style.css`：页面样式与响应式布局
- `app.js`：导航、课程、闯关、计划和 AI 助手演示交互

## 如何运行

1. 下载并解压 `python_star_frontend.zip`。
2. 进入 `python_star_frontend` 文件夹。
3. 双击 `index.html`，使用 Chrome、Edge 或 Firefox 打开。
4. 无需安装依赖，也无需启动服务器即可体验前端功能。

也可以使用 VS Code 安装 Live Server 插件后，右键 `index.html` 选择 `Open with Live Server`。

## 当前版本说明

这是纯前端原型。学习完成记录保存在浏览器 `localStorage` 中；代码运行和 AI 助手是演示交互，不是真实 Python 执行或在线大模型服务。

要建设为完整网站，后续需要接入 Django 后端、用户认证与数据库、隔离式 Python 执行沙箱，以及由后端代理调用的 AI 模型 API。不要把 AI API 密钥放在前端代码中。
