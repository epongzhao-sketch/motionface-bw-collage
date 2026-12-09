# bw-collage · 黑白拼贴叙事 Remotion 复刻

复刻参考片：motionface 动效片段 `e6cd1d8d-f857-49e3-9215-7db59b221e2a`（"黑白拼贴叙事 · Remotion 复刻"）。
纯程序化绘制（SVG + CSS clip-path + Canvas 渐变），不依赖任何外部素材，所有插画为程序生成。

## 快速开始

```bash
npm install           # 安装依赖（锁文件 package-lock.json 已固定版本）
npx remotion browser ensure   # 首次下载 Chrome Headless Shell；如 ensure 失败手动 unzip node_modules/.remotion/chrome-headless-shell/*.zip
npx remotion render src/index.ts BwCollage out/bw-collage.mp4
```

预览：`npx remotion studio src/index.ts`

## 结构

- `src/Root.tsx` — `BwCollage` 合成（720×1280，30 fps，429 帧 ≈ 14.3 s），SCENES 表按参考片时间轴切片，外层 `Camera` 做手持微抖 + 闪光 + 颗粒。
- `src/scenes/index.tsx` — S1–S7 七个镜头：STOP introducing yourself / START INTRODUCING the tension / viewers STAY FOR CURIOSITY / NOT INFORMATION / Start with a question / CONFLICT UNEXPECTED LINE / Then explain STORYTELLING。
- `src/components/art.tsx` — 程序绘制的蚀刻大脑、玻璃眼球、正装肖像、手握纸团、箭头、四角星。
- `src/components/jigsaw.tsx` — 用 CSS `clip-path` polygon 画 jigsaw 拼图块（flat / tab / blank 三种边型），避免 SVG clipPath + foreignObject 在 headless shell 里不渲染的问题。

## 时间轴（参考片实测）

| 起 | 止 | 镜头 |
| --- | --- | --- |
| 0.00 | 1.70 | STOP introducing yourself（4 块拼图合拢） |
| 1.70 | 3.50 | 同上（停留） |
| 3.50 | 8.00 | START INTRODUCING the tension |
| 8.00 | 10.13 | viewers STAY FOR CURIOSITY |
| 10.13 | 11.30 | NOT INFORMATION |
| 11.30 | 12.60 | Start with a question |
| 12.60 | 13.13 | CONFLICT → UNEXPECTED → LINE |
| 13.13 | 14.30 | Then explain · STORYTELLING · TENSION → RELEASE |

## 验收

`npx tsc --noEmit` 0 错误；429/429 帧全部渲染成功；逐帧读图核对 S1/S2/S4/S7 关键帧。

## 许可

代码 MIT。参考片版权归原 motionface 片段作者所有，本仓库不含其任何像素数据。
