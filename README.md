# dsh-deepsearch

把《星际穿越》（Interstellar）的星空、海面和宇航员铺成 DeepSeek Harness（DSH）Web GUI 的背景。界面本体保持当前主题，只是聊天区与侧栏会变成半透明，让壁纸透出来；浅色主题叠浅色蒙版，深色主题叠深色蒙版，文字仍然可读。这也是作者对《星际穿越》的热爱与致敬。

![在 DSH 插件市场中启用 dsh-deepsearch 后的背景效果](assets/screenshot-1.jpg)

## 作者的话

做这个插件，是因为我真的很喜欢《星际穿越》。那片星空、海面和宇航员，是我看完电影后一直留在心里的画面。希望把它放进 DSH 的每一天，提醒自己保持好奇，继续向更远的地方探索。

## 效果

- **全界面背景**：壁纸以固定层的方式铺在整个 Web GUI 后面，`cover` 裁切填充，不拉伸。
- **主题自适应**：浅色主题下主画布和侧栏变成半透明的乳白色；深色主题下变成半透明的深蓝黑色。切换 DSH 浅色 / 深色主题时自动跟随，不需要重载。
- **只透明化“画布”**：只覆盖 `--dsw-alias-bg-base` 和 `--dsw-specific-sidebar-fill` 两个画布类颜色；卡片、输入框、菜单、弹窗、气泡等抬起的表面保持当前主题不透明，避免正文透进浮层。
- **可读性蒙版**：壁纸上叠加一层随主题变化的柔和渐变，在底部和太阳高亮区域更明显。
- **纯本地**：图片以 WebP data URL 内嵌进客户端模块，不依赖网络、CDN 或本地服务器，也不读取会话内容。

![dsh-deepsearch 壁纸原图](assets/background.jpg)

## 背景浓淡调节

在 DSH 的 **设置 → 星际背景** 里拖动「背景浓度」滑块（0–100%）：

- 向左：界面更柔和、更淡；
- 向右：壁纸更清晰、更浓；
- 也可以点「柔和 / 标准 / 清晰」三个预设；
- 修改立即生效，并保存在本机（localStorage），重启后保留。

默认值是 50%，也就是上面效果图里的样子。设置项只改变画布和侧栏的半透明程度，不会改动卡片、输入框和弹层。

## 水印处理

- 去掉了右下角的抖音号水印（“抖音号：heywo0ds”），用周围的海浪纹理做了带羽化的纹理替换，不是简单涂黑或模糊。
- 右上角的 **INTERSTELLAR** 是影片标题/海报构图的一部分，保留了下来；如果希望背景上不出现任何文字，可以在这个基础上继续去掉标题。
- 成品图同时保存为 [background.jpg](assets/background.jpg)（1920×1080）与 [background.webp](assets/background.webp)（客户端实际内嵌的版本）。

## 安装与启用

从 GitHub 安装（按实际 profile 名称调整）：

```powershell
dsh plugin --profile desktop add github:Chenhongbo01/dsh-deepsearch
```

也可以在 DSH 的 **插件** 页添加本地目录，或执行 `dsh plugin add ./dsh-deepsearch`。安装后插件会出现在「插件」页；停用 `dsh-deepsearch` 即可恢复原背景，无需删除文件。

## 实现

- `index.js`：Host 半边，只负责插入插件行，不执行任何逻辑。
- `client.js`：Client 半边，通过 `window.__ModuleLoader__.load` 注册；在 `ctx.effect` 中：
  1. 在 `<html>` 上设置 `data-dsh-deepsearch` 作用域属性；
  2. 向 `<head>` 插入一段样式，让 `html`、`body` 透明，并把 `--dsw-alias-bg-base` / `--dsw-specific-sidebar-fill` 改成当前主题下的半透明色；
  3. 在 `document.body` 末尾挂一个 `aria-hidden` 的固定定位背景层 `#dsh-deepsearch-backdrop`，并把内嵌的 WebP 设为它的 `background-image`。
  4. 卸载 / 热重载时移除背景层与样式，并恢复 `<html>` 属性。
- 另外通过 `settings.section` 插槽注册「星际背景」设置页，滑块值写入 `localStorage` 的 `dsh-deepsearch.strength`，并映射到当前浅色 / 深色主题的半透明透明度。
- `assets/background.webp`：内嵌进 `client.js` 的图片资源。
- `src/client.template.js`：客户端源码模板。
- `scripts/build-client.mjs`：构建脚本，把 WebP 转成 data URL 后替换模板里的占位符，生成 `client.js`。

修改外观后重新构建：

```powershell
cd C:\Users\36366\Documents\创造\dsh-deepsearch
node scripts/build-client.mjs
```

然后在本机 DSH 的「插件」中停用再启用 `dsh-deepsearch` 让新代码生效。

## 兼容性与验证范围

- 目标运行版本：DSH `0.3.0-rc.4`（`engines.dsh: ^0.3.0-rc.4`），作用于 Desktop Web 视图。
- 已在 DSH `0.3.0-rc.4` Desktop 的**浅色主题**下实际启用并确认：壁纸在侧栏与聊天区背景透出、文字仍可读、输入框/卡片保持不透明。
- **深色主题**使用同一套 CSS 的 `body[data-ds-dark-theme]` 分支，按颜色和对比度推算应当成立，但当前会话没有单独切换到深色主题截图确认。
- 不修改 DSH 的主题偏好，不写配置，不发网络请求。

## 已知取舍

- 壁纸包含明亮的左侧太阳和较复杂的海面纹理；在窄窗口或较长的侧栏里，文字背后可能会看到较明显的画面纹理。若觉得干扰，可以在「设置 → 星际背景」里把背景浓度调低。
- 背景浓度有设置页和滑块；更换壁纸、修改暗角等其余外观仍需改模板并重新构建。
- 设置页、插件管理页等界面仍由宿主主题绘制，背景是否透出取决于宿主自身的表面样式。

## 版权说明

- 插件代码采用 MIT 许可，见 [LICENSE](LICENSE)。
- 壁纸来自作者提供的图片，画面出自电影《星际穿越》，版权归原权利人所有，**不在 MIT 许可覆盖范围内**；本仓库不主张图片版权，若原权利人认为使用不当，可通过 Issues 联系替换或移除。
