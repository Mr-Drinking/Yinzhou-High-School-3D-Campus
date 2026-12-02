# Yinzhou High School 3D Campus

## 这是什么

宁波市鄞州中学的三维校园，一个可以旋转、缩放的网页：红砖建筑群、钟楼、连廊校门、图书馆、科教中心、湖与田径场，光照默认同步宁波实时时间并按太阳高度角实时变化，可直接拖拽钟楼指针调节时间，并带地点导览与航拍实景。

整个场景由程序生成，建筑表面不贴照片。建筑的位置和尺寸在卫星影像上按米逐栋量取，屋顶和细部对照[鄞中电视台](https://b23.tv/V3yajiD) 2023–2026 年的航拍素材还原，并交叉参考了 2020 级 9 班祝琢越（`@暮风WindCarve`）制作的《[Minecraft鄞中工程](https://www.bilibili.com/video/BV11s4y1B7x5/)》（BV11s4y1B7x5）存档格局。这是非官方的示意模型，楼名、层数和细节难免有出入。

## 怎么看

- 在 [GitHub Pages](https://mr-drinking.github.io/Yinzhou-High-School-3D-Campus/) 上在线预览
- 离线单文件：到 [Releases](https://github.com/Mr-Drinking/Yinzhou-High-School-3D-Campus/releases/latest) 下载最新的离线 HTML 文件（`Yinzhou_High_School_3D_Campus_<版本号>.html`），双击打开，不依赖网络。
- 电脑：左键拖动旋转，右键拖动平移，滚轮缩放，双击放大。
- 手机和平板：单指拖动地图，双指捏合缩放、拧转旋转，双指并排上下滑调俯仰。左下角的「单指：拖动 / 旋转」可以把单指改成旋转视角。
- 时间与光照：场景默认同步宁波当地时间（UTC+8），按当地太阳高度角与方位实时变化；直接拖拽钟楼上的时针或分针即可调节时间（点右上角时间可快速飞至钟楼或恢复实时时间）。

## 怎么构建

需要 Python 3，不需要安装别的东西：

```powershell
python build.py
```

它把 `src/` 拼成两份成品：

- `index.html`：发布用的页面，引用 `vendor/three.r128.min.js` 和 `photos/`。
- `dist/Yinzhou_High_School_3D_Campus.html`：离线单文件，three.js 和实拍图都内嵌（传入版本号参数如 `python build.py <版本号>` 时，会同时更新默认文件并额外生成带 `_<版本号>` 后缀的发布文件）。

## 目录

| 路径 | 内容 |
| --- | --- |
| `src/` | 场景源码，按文件名顺序拼接 |
| `photos/` | 地点卡片里的实拍图 |
| `vendor/` | three.js r128 与子集化的 [Sarasa Ui PD](https://github.com/Mr-Drinking/Sarasa-Ui-PropDigits) 字体（WOFF2） |
| `tools/` | 交互测试、字体子集化与截图脚本 |
| `docs/` | 工作文档：源码结构、校园资料、测试与发布 |

## 权利

代码以 [GNU GPLv3](LICENSE) 许可发布；`photos/` 里的电视台实拍图以及文档与页面文案以 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) 发布；内嵌界面与建筑标注字体采用作者制作的 [Sarasa Ui PD](https://github.com/Mr-Drinking/Sarasa-Ui-PropDigits) 子集（[SIL Open Font License 1.1](https://scripts.sil.org/OFL)）。详见 [NOTICE.md](NOTICE.md)。
