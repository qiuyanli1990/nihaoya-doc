# XGO-Duck × Agora ConvoAI 展示网站

独立的静态网页，不依赖原项目代码，也不需要联网（Mermaid 已下载到 `vendor/`）。

## 打开

直接双击 `index.html`，或在本目录起一个本地服务（推荐，视频拖动更顺畅）：

```bash
cd ~/xgo-duck-showcase
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

## 放入视频素材

页面里预留了 6 个视频位。把视频按下面的文件名放进 `assets/videos/`，刷新页面就会自动播放；没放的位置会显示黄色虚线占位框。

| 视频位 | 文件名 | 建议内容 |
|---|---|---|
| 01 | `assets/videos/01-demo.mp4` | 主演示：从「小鸭小鸭」到「找到啦」，30–90 秒，横屏 |
| 02 | `assets/videos/02-device.mp4` | 端上实拍：起立、转头、ToF 避障，可配终端日志 |
| 03 | `assets/videos/03-find.mp4` | 寻物全过程：鸭子视角 + 第三人称拼接 |
| 04 | `assets/videos/04-behind-the-scenes.mp4` | 幕后花絮：调试与翻车合集 |
| 05 | `assets/videos/05-closing.mp4` | 结尾彩蛋 / 团队介绍 |
| 06 | `assets/videos/06-lab.mp4` | duck-lab：3D 工作室 / 回放 / 自动评测录屏 |

建议用 H.264 编码的 MP4（浏览器兼容性最好）。手机拍的 `.mov` 可以这样转：

```bash
ffmpeg -i input.mov -c:v libx264 -crf 23 -preset medium -c:a aac -movflags +faststart assets/videos/01-demo.mp4
```

想换文件名或加更多视频位：在 `index.html` 里复制一个 `<div class="video-slot" data-src="...">` 块，改 `data-src` 即可。竖屏视频可以加 `portrait` 类：`class="video-slot portrait"`。

## 目录

```
index.html            页面（12 个章节，循序渐进）
css/style.css         hackathon 风格样式
js/main.js            Mermaid 配置、视频位、滚动效果、首屏终端动画
vendor/mermaid.min.js 流程图渲染库（离线）
assets/official/      XGO-Duck 官方图片和视频（© 陆吾智能，来源 xgorobot.com/duck.html）
assets/project/       项目自己的照片（调试现场、鸭子视角）
assets/videos/        ← 你的视频素材放这里
```

## 修改图表

流程图都是 `index.html` 里 `<pre class="mermaid">` 中的 Mermaid 文本，直接改文字即可。语法参考 <https://mermaid.js.org/>。
第 03 章的大架构图是手写的 HTML/CSS（`.arch`），在 `index.html` 里改对应的 `.box`。

## 内容来源

- 端上实现：`nihaoya/`（duck-control、convo、client）
- 云端实现：`hackday-duck` 分支 `feat/realtime-tasks`（`server/` duck-server、`lab/` duck-lab、`tools/duck_sim/`，提交 0963fcd，2026-12-18）
- 官方素材：陆吾智能 XGO-Duck 产品页，版权归原作者，仅用于项目展示
- 首屏终端里的对话是**示意**，字段名与实际协议一致
