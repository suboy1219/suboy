# 项目打包前检查清单

**帮助入口 · 检测新版本 · README/截图**

> 适用范围：Suboy 名下全部自有发布项目。当前清单覆盖 19 个应用项目（Suboy 工具箱 15 个，加上 MouseBridge、PhoneDesk、SiteVault、SO Decompiler），并单列微信小游戏《方格心跳》和 Suboy 作品集站点。新增项目必须在“逐项目检查表”中追加一行，完成同样两项门禁，完成 README/截图时效检查，并把正式产物归档到项目根目录的 `dist/`。
>
> 基线日期：2026-12-08。门禁状态以各项目最新 Release 标签/当前源码为准；无 Release 的项目按当前分支核验。`dist/` 列的是本机现场状态，不等于最新 Release 上传文件；最终结论必须以打包产物实测为准。
>
> 硬性规则：**帮助里找不到当前项目的 GitHub 地址，或没有可用的“检测新版本”，不得打包发布。** 两项都通过才能进入发布流程。
>
> 产物规则：**正式安装包、发布压缩包、扩展包/APK 等最终文件及校验文件必须统一保存到项目根目录的 `dist/`；上传到 Release 的文件必须直接取自该目录，不得在测试后重新构建替换。**
>
> 最新包规则：**每次发布后，必须把本次最新正式包统一放到项目根目录 `dist/`（多端项目放对应客户端子目录），`dist/` 顶层应能直接找到当前发布文件；旧版本移入 `dist/archive/` 或清理，不得把最新包留在 `bin/`、`release/`、桌面或其他临时目录。**
>
> 文档规则：**README 必须反映最近一次用户可见功能变更；README、帮助文档和商店介绍中的截图、GIF、界面图必须与当前版本一致，过期图片必须重做或移除。本地检出落后时先拉取，只同步 README 与效果图；本轮不打包时不得用旧 `dist/` 验收。README/效果图修改完成后必须提交并 push 到当前远端分支，只留在本地不算完成。**

## 1. 两项硬性门禁

### 门禁 A：帮助必须能到达项目 GitHub 仓库

- [ ] 应用内存在用户能找到的“帮助”“关于”或“设置”入口。Windows 托盘程序、窗口程序、VS Code 扩展、Chrome 扩展和 Android 应用都按各自习惯提供入口。
- [ ] 入口中至少有一项可点击并打开当前项目仓库：`https://github.com/suboy1219/<repo>`。
- [ ] 优先使用独立的 **GitHub 项目主页** 菜单项；如果使用“使用说明”，目标必须是 `<repo>#readme`，不能只打开个人主页、作品集官网或第三方页面。
- [ ] 关于对话框只显示纯文本 URL 不算完成。必须有可点击入口；打开浏览器失败时，应提示并显示可手动复制的完整 URL。
- [ ] 链接必须是当前项目仓库，检查仓库名大小写、连字符和账号名，不能是旧仓库、占位地址或 `localhost`。
- [ ] 必须使用打包后的程序实际点击验证；源码里出现 URL 字符串不代表用户能在界面里找到它。
- [ ] README 中有仓库地址不能替代应用内入口。用户安装后应当无需回到项目网页就能找到源码仓库。

**判定标准：** 从打包产物打开帮助，系统浏览器实际打开正确的 GitHub 仓库页面，记为通过。

### 门禁 B：必须提供“检测新版本”

- [ ] 菜单、托盘或设置页中有用户可触发的 **检测更新** 或 **检查更新…**。名称可以随平台调整，但必须让用户明确知道这是检查版本。
- [ ] 当前版本从程序集、扩展 manifest、`package.json` 或构建配置在运行时读取，不在界面手写固定版本号。
- [ ] 更新源必须是当前项目的 GitHub 正式发布版：
  `https://api.github.com/repos/suboy1219/<repo>/releases/latest`
  或等价的 GitHub `releases/latest` 地址。仓库名必须与门禁 A 一致。
- [ ] 只比较正式发布版；草稿、预发布标签和无效标签不能被当作新版本。
- [ ] 版本按数值比较，不能按字符串比较。例如 `1.10.0` 必须大于 `1.9.0`。
- [ ] 至少覆盖以下四种结果：
  - 有新版本：显示最新版本号并给出打开发布页的入口。
  - 已是最新：明确显示“当前已是最新版本”。
  - 没有正式发布版：明确显示暂无正式版，不能误报“已是最新”。
  - 网络失败、超时、GitHub 限流或返回异常：显示可理解的错误提示，不能崩溃、卡死或误报“已是最新”。
- [ ] 检测期间菜单项应禁用或显示“正在检测更新…”，避免重复点击。
- [ ] 请求应设置合理超时，建议约 10 秒；检测失败不能阻塞主界面。
- [ ] 发现新版本后默认只打开发布页，不静默下载、不静默覆盖用户文件。
- [ ] 如果提供启动时自动检查，必须允许在设置中关闭；自动检查失败不得打断启动。
- [ ] 商店自动更新可以作为补充，但不能替代用户可触发的版本检查。尤其是手动安装、解压运行或未上架商店的版本，必须提供明确的 GitHub 发布页入口。

**判定标准：** 在打包产物上依次验证“有新版、已最新、无正式版、网络失败”四种情况，均有明确反馈，记为通过。

## 2. 各平台检查重点

| 平台 | 帮助入口通常位置 | 更新检测注意事项 |
| --- | --- | --- |
| Windows 窗口程序 | 标题栏“帮助”、菜单栏、托盘右键菜单 | 当前版本从程序集读取；网络请求不能阻塞 UI；检测失败要提示 |
| Windows 托盘程序 | 托盘右键菜单 → 帮助 | 菜单打开时不要重复发请求；检测中允许取消或禁用重复点击 |
| VS Code 扩展 | 侧栏帮助按钮、命令面板、扩展菜单 | 商店自动更新不能替代手动检测；关于页应含仓库地址 |
| Chrome 扩展 | 扩展弹窗、设置页底部、关于区域 | 解压加载的扩展不会随商店更新；必须提供 GitHub 发布页入口 |
| Android 应用 | 设置页、关于页、右上角菜单 | 检查更新需要网络权限时，先确认与“离线/零权限”产品说明是否冲突 |
| 多端项目 | 每个实际发布的客户端分别检查 | Android 通过不代表 VS Code、Windows 或浏览器端也通过 |
| 微信小游戏 | 游戏内设置、帮助中心 | 更新由微信后台/体验版管理；仍应在帮助中提供 GitHub 仓库和版本说明，不能只依赖平台审核 |
| 静态网站/作品集 | 页脚、关于区域 | 无应用版本检测；发布前检查页面链接、构建产物、GitHub Pages 缓存和旧版文案 |

## 3. README 与截图时效

**文档检查不通过，不得发布。**

### 3.1 检查最近的功能变更

- [ ] 以最近一次 Release/tag 为基线，查看当前分支的提交和改动：
  ```powershell
  $lastTag = git describe --tags --abbrev=0
  git log --oneline "$lastTag..HEAD"
  git diff --stat "$lastTag..HEAD"
  ```
  没有 tag 时，以上一次 README 更新、上次 Release 日期或当前分支起点为基线，并在记录中写明。
- [ ] 找出用户可见的变化：新增/删除功能、菜单或按钮改名、快捷键、默认行为、安装/升级步骤、权限与隐私说明、系统要求、价格/许可证。
- [ ] 有变化时更新 README 的功能列表、使用步骤、截图、FAQ、已知限制和版本/下载链接；没有变化时也确认现有说明仍然准确。
- [ ] README 中的版本号、安装命令、下载地址必须与本次 Release 和 `dist/` 产物一致，不能保留上一版文案。
- [ ] 检查 README 中是否仍有过期承诺（例如已移除的“零权限/不联网”、旧平台支持、旧价格），与当前实现冲突时以当前版本为准并修正。

### 3.2 检查 README 中的图片

- [ ] 列出 README、帮助文档和商店介绍引用的图片/GIF：
  ```powershell
  rg -n -g "*.md" '!\[|<img|\.gif|\.png|\.jpg|\.jpeg|\.webp' .
  rg --files -g "*.png" -g "*.gif" -g "*.jpg" -g "*.jpeg" -g "*.webp"
  ```
- [ ] 逐张确认引用文件存在、相对路径大小写正确、GitHub 页面能正常显示，不是占位图、破图或旧版截图；同时检查未被引用的历史图片，过期文件应删除或归档。
- [ ] 图片中的窗口、菜单、按钮、版本号、主题、语言和当前打包产物一致；最近改过界面或操作流程时，必须用当前正式版本重新截图/录制，不能继续用旧图。
- [ ] 重做图片时使用与 README 承诺一致的尺寸、主题和语言；更新文件名或图片链接，删除旧图，避免仓库里同时保留多版。
- [ ] 截图和 GIF 不得包含测试账号、私人路径、令牌、聊天内容或其他敏感信息；更新 alt 文本和图注。
- [ ] 确实无法重做的图片，先从 README 移除或明确标注“旧版示意”，并在发布记录说明原因；不得把过期图片当作当前界面发布。

### 3.3 记录

- [ ] 记录对比基线（上次 Release/tag）、最近功能变更摘要、更新的 README 段落、重做/删除的图片文件名和日期。

### 3.4 本地检出落后时的文档同步

- [ ] 打包前先确认本地工作区与远端：`git status -sb`、`git rev-parse HEAD`、`git ls-remote origin HEAD`。本地落后且工作区没有已跟踪文件修改时，用 `git pull --ff-only` 更新；有未提交修改或冲突时停止，先保存或确认，不得覆盖本地改动。
- [ ] 拉取后本轮只更新 README、帮助文档和效果图，不重新打包；不得把旧 `dist/` 当作当前版本继续验收或上传。
- [ ] 以最近一次 Release/tag 为基线，把拉取期间新增的用户可见功能补入 README 的功能列表、使用步骤、更新/权限说明、已知限制和版本/下载链接。
- [ ] 界面或操作流程发生变化时，用当前源码或正式版本重新生成相关截图/GIF；截图不得包含真实账号、用户名、私人路径、令牌、聊天内容、设备信息或其他敏感数据；同步更新 alt 文本和图注，删除或归档旧图。
- [ ] 在发布记录中写明拉取到的提交、更新的 README 段落、重做/删除的图片文件名和日期；本轮不打包时明确标注“仅文档同步，产物未重建”。
- [ ] README/效果图修改完成后必须提交并推送：只暂存 README、帮助文档、效果图和清单文件，不得带入 `dist/`、构建产物、临时文件或无关改动。
- [ ] 使用清晰的文档提交信息（例如 `docs: sync README and screenshots with latest release`），提交后 `git push` 到当前远端分支；推送前先确认 `git status` 只包含预期文件。
- [ ] 推送后运行 `git status -sb`，确认没有未提交的文档改动、分支没有 `ahead`；记录提交哈希、远端分支和推送结果。
- [ ] 推送失败（认证、权限、远端冲突）时停止并报告，不得只保留本地提交就宣称完成；远端有新提交时先 `git pull --ff-only` 再重试，禁止 force push。

## 4. 打包前执行顺序

0. **确认仓库存在**：帮助链接指向的 GitHub 仓库必须已公开可访问；仓库 404 时先创建仓库，不能进入打包验收。
1. **冻结版本号**：统一程序集、`csproj`、`package.json`、`manifest.json`、`build.gradle`、`versionCode`、`versionName` 和 Git tag。版本号不一致时停止打包。
2. **静态自检**：在项目根目录确认仓库地址和更新源存在，并且指向当前仓库。
   ```powershell
   # 将 <repo> 替换为当前项目仓库名
   rg -n "github\.com/suboy1219/<repo>" .
   rg -n "releases/latest" .
   ```
   静态命中只代表源码中可能有实现，不能代替界面实测。
3. **核对 README 与截图**：按第 3 节比较上次 Release/tag 以来的功能变更，更新 README 的功能、安装、权限和版本说明；逐张核对图片，界面有变化时用当前正式版本重做。本地检出落后时先按 3.4 拉取并同步文档；本轮不打包时停在文档同步，不得用旧 `dist/` 验收。文档同步完成后必须按 3.4 提交并推送；README 或截图未同步、未提交或未推送时不要进入打包。
4. **构建正式产物到 `dist/`**：按各项目 README 执行干净构建，把正式安装包、发布压缩包、扩展包/APK 等最终文件及校验文件统一放入项目根目录的 `dist/`；目录不存在时创建，多端项目按客户端建立子目录。本次最新正式包必须位于 `dist/` 顶层并可直接找到，旧版本移入 `dist/archive/` 或清理。不要使用开发环境中的旧缓存包，也不要把测试包与正式产物混放。
5. **固定验收文件**：`dist/` 中的文件名应包含项目/仓库名和版本号；同一版本重新构建时先清理或明确替换旧文件，避免上传错包。正式产物的门禁 A/B 实测和 Release 上传必须使用这一批文件，不得测试后再次构建替换；为验证“发现新版”而构造的低版本测试包单独存放，不进入正式 `dist/`，也不得上传。
6. **实测门禁 A**：从 `dist/` 中的正式产物打开帮助，点击 GitHub 入口，确认浏览器打开的是当前仓库。
7. **实测门禁 B**：在 `dist/` 中的同一正式产物上至少测试“已最新”和“网络失败”；再用低于最新正式版的测试包或测试注入验证“发现新版”。不要为了测试发布假的正式 Release。
8. **检查失败兜底**：模拟无网络、代理失败、GitHub 403/429、返回空 JSON 或无效标签，确认程序仍可正常使用。
9. **记录证据**：保存版本号、`dist/` 绝对路径、正式产物文件名、SHA-256、README/截图检查结果、帮助入口截图、更新检测结果和测试日期。
10. **发布后复验**：从 Release 下载最终产物，先核对文件名、大小和 SHA-256 与 `dist/` 中验收文件一致，再重新执行门禁 A 和 B。只验证本地构建目录不算完成。

## 5. 逐项目检查表

状态说明：

- **✅**：最新 Release 标签/当前源码中已发现完整入口或实现，仍需打包产物实测。
- **⚠️**：入口或实现存在，但有明确缺口，按“打包前动作”补齐后再测。
- **❌**：未发现对应入口或实现，打包前必须补齐；不适用项必须记录经确认的例外。

> `dist/` 归档与 README/截图时效检查是所有应用项目的通用要求，下表只列各项目的门禁缺口，不逐行重复。

| # | 项目 | 平台 | GitHub 仓库 | 帮助内 GitHub 入口（当前基线） | 检测新版本（当前基线） | 打包前动作 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | SideCompare | Windows | [side-compare](https://github.com/suboy1219/side-compare) | ✅ 使用说明 → `#readme`；关于中显示仓库 URL | ✅ 帮助 → 检测更新（GitHub API，10 秒） | 实测两项；清理 `dist/` 中旧 v0.1.2 zip |
| 2 | CmdDock | Windows | [cmd-dock](https://github.com/suboy1219/cmd-dock) | ✅ 帮助 → 使用说明 / 反馈问题 / GitHub 项目主页 / 关于 | ✅ 帮助 → 检测更新；启动自动检查可在设置关闭 | 实测两项及自动检查开关；重建 `dist/` 到 v1.1.3；README 与设置截图已更新，`dist/` 仍为 v1.1.1 |
| 3 | DevClean | Windows | [DevClean](https://github.com/suboy1219/DevClean) | ✅ 帮助 → 使用说明 / GitHub 项目主页 / 关于 | ✅ 帮助 → 检测更新（GitHub API，10 秒） | 实测两项；重建 `dist/` 到 v1.0.2；README 已补 GitHub 入口说明，`dist/` 仍为 v1.0.1 |
| 4 | Droid Studio Lite | Windows | [droid-studio-lite](https://github.com/suboy1219/droid-studio-lite) | ✅ 帮助 → 使用说明 / GitHub 项目主页 / 关于 | ✅ 帮助 → 检测更新（GitHub API，10 秒） | 实测两项；`dist/` 已含 v0.1.7 `index.html` 与 `assets/`，补版本记录；README 已含 0.1.7 功能 |
| 5 | Codex 聊天记录 | VS Code 扩展 | [codex-chat-history](https://github.com/suboy1219/codex-chat-history) | ✅ 帮助 → 使用说明 / GitHub 项目主页 / 访问官网 / 关于 | ✅ 命令面板/侧栏 → 检测更新（GitHub API，10 秒） | 实测两项；`dist/` 补 v1.3.3 VSIX；README 与演示截图已更新，`dist/` 最高仍为 v1.3.2 |
| 6 | Codex 托盘用量 | Windows 托盘 | [codex-taskbar](https://github.com/suboy1219/codex-taskbar) | ✅ 帮助 → 使用说明 / GitHub 项目主页 / 关于 | ✅ 帮助 → 检测更新（GitHub API，10 秒） | 实测两项；重建 `dist/` 到 v1.0.7；README、面板图和预览图已更新，`dist/` 仍为 v1.0.4 |
| 7 | ProjectDock | Windows 托盘 | [project-dock](https://github.com/suboy1219/project-dock) | ✅ 帮助 → 使用说明 / GitHub 项目主页 / 关于 | ✅ 帮助 → 检测更新（GitHub API，10 秒） | 实测两项；重建 `dist/` 到 v0.2.4；README 已补 GitHub 入口，`dist/` 仍为 v0.2.3 |
| 8 | QuickDock | Windows 托盘 | [quick-dock](https://github.com/suboy1219/quick-dock) | ✅ 帮助 → 使用说明 / GitHub 项目主页 / 关于 | ✅ 帮助 → 检测更新（GitHub API，10 秒） | 实测两项；重建 `dist/` 到 v1.0.3；README 已补 GitHub 入口，`dist/` 仍为 v1.0.2 |
| 9 | DeskNote | Windows 托盘 | [desk-note](https://github.com/suboy1219/desk-note) | ✅ 帮助 → 使用说明 / GitHub 项目主页 / 关于 | ✅ 帮助 → 检测更新（GitHub API，10 秒） | v1.6.1 已发布；`dist/` 的 `VERSION.txt` 仍为 v1.4.0、standalone EXE 为 1.6.0，重建到 v1.6.1；README 已同步 |
| 10 | EyeGuard 护眼卫士 | Windows 托盘 | [eye-guard](https://github.com/suboy1219/eye-guard) | ✅ 帮助 → 使用说明 / GitHub 项目主页 / 关于 | ✅ 帮助 → 检测更新（GitHub API，10 秒） | 实测两项；重建 `dist/` 到 v1.0.3；README 已补 GitHub 入口，`dist/` 仍为 v1.0.2 |
| 11 | LagLens | Windows 托盘 | [lag-lens](https://github.com/suboy1219/lag-lens) | ✅ 帮助 → 使用说明 / GitHub 项目主页 / 关于 | ✅ 帮助 → 检测更新（GitHub API，10 秒） | 实测两项；重建 `dist/` 到 v1.0.6；README 与托盘状态图已更新，`dist/` 的 `VERSION.txt` 仍为 v1.0.4 |
| 12 | SelectTrans 划词译 | Windows 托盘 | [SelectTrans](https://github.com/suboy1219/SelectTrans) | ✅ 帮助 → 使用说明 / GitHub 项目主页；打开失败会提示并复制 URL | ✅ 区分无正式版/已最新；10 秒超时；启动自动检查可在设置关闭 | v0.1.4 已为最新正式版；实测四态；清理 `dist/` 根目录 7 个 `.previous*.exe`；README 与截图已更新 |
| 13 | LumaSwitch | Chrome 扩展 | [lumaswitch](https://github.com/suboy1219/lumaswitch) | ✅ 弹窗和设置页 → GitHub 项目主页 | ✅ 检查更新按钮；四态、10 秒、无后台自动检查 | 实测 v1.0.7；`dist/` 补 v1.0.7 并清理 v1.0.2～v1.0.6 旧包；README 与设置图已更新 |
| 14 | Market Monitor 市场监控 | Android / Windows / VS Code / 浏览器预览 | [market-monitor](https://github.com/suboy1219/market-monitor) | ⚠️ Android、VS Code、浏览器预览已补；Windows 托盘仍无 | ⚠️ Android、VS Code、浏览器预览已补；Windows 仍无 | 补 Windows 端两项；按端实测；按平台建立 `dist/` 子目录；README 已补延长时段与鸿蒙常亮说明 |
| 15 | 屏幕直尺 | Android | [screen-ruler](https://github.com/suboy1219/screen-ruler) | ✅ 帮助 → 使用说明 / GitHub 项目主页 | ✅ 检查更新；四态、10 秒、仅手动 | 实测 v1.0.2；README 已改掉“零权限/不联网”旧文案并补签名升级提醒；`dist/` 补 v1.0.2 |
| 16 | MouseBridge | Windows / macOS | [MouseBridge](https://github.com/suboy1219/MouseBridge) | ✅ 托盘/菜单栏 → 帮助 → GitHub 项目主页 / 使用说明 / 关于 | ✅ 检测更新；四态、10 秒；`selftest` 覆盖 | 已有 v0.4.0 正式 Release，但 README 仍标“预览版、不是可发售版本”；确认应改为预发布或更新文档；完成 macOS 主机/安装器/许可证后再发布；清理 `dist/` 旧目录 |
| 17 | PhoneDesk | Windows / Android / macOS | [PhoneDesk](https://github.com/suboy1219/PhoneDesk) | ❌ 仅 macOS “关于”，无 GitHub/帮助入口 | ❌ 未发现检查更新；当前只有 tag，没有 GitHub Release | 三端补帮助/GitHub；补手动检查；创建 Release；`dist/` 已按 v0.8.0 分端归档，可复用 |
| 18 | SiteVault | Windows | [SiteVault](https://github.com/suboy1219/SiteVault) | ⚠️ 工作区已有帮助窗口与 GitHub 入口，但未提交 | ⚠️ `ReleaseUpdateChecker` 已存在，无 tag/Release | 提交当前工作区，冻结 v1.0.0，创建 Release；`dist/` 已有 exe 和 SHA，补版本记录 |
| 19 | SO Decompiler | Windows | [so-decompiler](https://github.com/suboy1219/so-decompiler) | ✅ 应用内有帮助 / GitHub 入口；仓库已公开 | ✅ 更新服务代码完整；无 tag/Release | 创建 v1.0.0 tag/Release；实测 A/B；`dist/` 已有 ZIP |

### 当前基线汇总

- **两项均已具备、可进入发布复测：14 个（不含 MouseBridge 预览版）**：SideCompare、CmdDock、DevClean、Droid Studio Lite、Codex 聊天记录、Codex 托盘用量、ProjectDock、QuickDock、DeskNote、EyeGuard、LagLens、LumaSwitch、屏幕直尺、SelectTrans。
- **部分通过：1 个**：Market Monitor（Android/VS Code/浏览器通过，Windows 端两项均缺）。
- **两项均缺：1 个**：PhoneDesk（三端均无应用内 GitHub/帮助/检测更新；只有 tag，无 Release）。
- **发布未就绪：2 个**：SiteVault（帮助/更新代码已在工作区，未提交、无 Release）、SO Decompiler（仓库已公开，代码和 ZIP 就绪，但无 tag/Release）。
- **预览版、暂不可发布：1 个**：MouseBridge（已有 v0.4.0 正式 Release，但 README 明确“不是可发售版本”；需先确认发布状态或改为预发布）。

> 这张表是检查起点，不是发布许可。每次打包前都要重新验证；项目源码变化后不能沿用上一次的勾选结果。

### 5.1 其他发布形态

下面两个项目不属于“应用 + GitHub Release”模式，但仍需纳入发布前检查，不能用应用门禁直接代替。

| 项目 | 形式 | 仓库 | 当前状态 | 发布前动作 |
| --- | --- | --- | --- | --- |
| 方格心跳（tank-battle） | 微信小游戏 | [tank-battle](https://github.com/suboy1219/tank-battle) | ⚠️ 游戏内帮助中心完整；帮助内未发现 GitHub 仓库入口；更新由微信后台/体验版管理，无手动检查 | 在设置/帮助中加 GitHub 仓库链接；把“微信后台/体验版更新”记录为经确认的平台例外；`build-wechat.bat` 上传后真机验收 |
| Suboy 工具箱 | 静态作品集站点（GitHub Pages） | [suboy](https://github.com/suboy1219/suboy) | ⚠️ 站点已更新到 16 个工具并加入 MouseBridge；PhoneDesk、SiteVault、SO Decompiler 尚未入站；站点本身无版本检测（B 不适用） | 决定剩余项目是否进入作品集；更新中英文卡片、截图和链接；运行 `python scripts/build_locales.py`；发布 Pages 后检查实际页面 |

> [cpg](https://github.com/suboy1219/cpg)（本清单所在仓库）是发布流程文档仓库，不发布应用，不纳入门禁 A/B。
>
> 规范源是本文件 `D:\github\cpg-github\RELEASE_CHECKLIST.md`；`D:\github\suboy\RELEASE_CHECKLIST.md` 已同步，后续修改后必须再次同步，避免站点仓库和规范源出现两套状态。

## 6. 更新检测的四类场景

| 场景 | 测试方法 | 通过标准 |
| --- | --- | --- |
| 已是最新 | 当前版本等于最新正式版 | 显示“当前已是最新版本”，不弹下载，不误报错误 |
| 发现新版 | 安装低于最新正式版的测试包，或使用测试注入版本 | 显示最新版本和当前版本，用户可选择打开发布页 |
| 没有正式版 | 临时模拟 GitHub 没有正式发布版 | 显示“暂无正式发布版”，不能显示“已是最新” |
| 网络/接口失败 | 断网、代理阻断、返回 403/429、超时、空响应或损坏 JSON | 显示可理解的错误提示；程序不崩溃、不卡死、不误报最新 |

补充要求：

- [ ] 连续点击检测更新不会产生多个并发请求或多层对话框。
- [ ] 检测期间窗口仍可操作；关闭应用时请求可以取消。
- [ ] 更新提示中的版本号、当前版本和发布页标签三者一致。
- [ ] 打开发布页前校验 URL 属于 `github.com/suboy1219/<repo>`，不打开任意外部地址。
- [ ] 不把预发布版、草稿版或无效标签当作正式更新。

## 7. 实现建议

1. **统一常量**：每个项目只保留一个 `ProjectUrl` 和一个 `LatestReleaseApi`，帮助菜单、关于页和更新服务都引用同一常量，避免一处改了另一处还是旧仓库。
2. **统一入口结构**：桌面端优先提供 `帮助 → GitHub 项目主页 / 使用说明 / 检测更新 / 关于`；移动端和扩展在“关于/设置”中提供同样的四项能力。
3. **关于页不要只放文本**：版本号、仓库地址和“检测更新”应当是可见、可点击的控件；纯文本 URL 容易在窄屏或复制困难时失效。
4. **自动更新与手动检查分离**：启动时自动检查可以有，但必须能关闭；手动“检测更新”始终保留。
5. **测试固定仓库名**：测试中断言更新 API 的仓库名和发布页 URL，防止复制项目模板后忘记替换仓库名。
6. **多端项目共享版本策略**：Market Monitor 这类多客户端项目要明确每个客户端的版本来源和更新方式，不能只在一个端实现就认为全项目通过。
7. **构建脚本统一输出**：构建/打包脚本直接写入项目根目录的 `dist/`，版本号和产物文件名由脚本生成，避免手工复制或在临发布前重新打包。
8. **README 与截图随版本更新**：每次 Release 前把 README 更新和截图重做纳入发布检查；至少比较上次 tag 以来的用户可见变更，避免代码已改、文档仍停留在旧界面。

## 8. 重点整改项

### 已完成，保留复测

- **LumaSwitch v1.0.7**：弹窗/设置页已补 GitHub 项目主页和“检查更新”；更新逻辑区分暂无正式版、已最新、发现新版和网络失败。打包后复测四态。
- **屏幕直尺 v1.0.2**：已补帮助、GitHub 项目主页、检查更新，并增加 `INTERNET` 权限；更新逻辑覆盖四态、10 秒超时、仅手动检查。README 已改掉“零权限/不联网”旧文案并补签名升级提醒。
- **SelectTrans v0.1.4**：已为最新正式版；更新检测区分“发现新版 / 已最新 / 暂无正式版”，打开 GitHub 失败时提示并复制完整 URL；设置页新增“启动时自动检查更新”，默认开、可关闭。`dist/v0.1.4/` 已生成 0.1.4 单文件并附带 SHA-256；实测前重启运行中的实例，并清理 `dist/` 根目录 7 个 `.previous*.exe`。

### Market Monitor 市场监控

- Android、VS Code、浏览器预览已补“设置 → 版本与帮助”、GitHub 链接和按平台检查更新；保留并按端复测。
- Windows 客户端 `apps/windows` 仍只有显示/贴边/置顶/退出；补“帮助 → GitHub 项目主页 / 检查更新”，或明确记录 Windows 端不发布。
- 按 Android、Windows、VS Code 分别建立 `dist/` 子目录，不能用 Android 通过代替其他客户端。

### PhoneDesk

- Windows、Android、macOS 三端都没有 GitHub/帮助/检查更新；至少每端加“关于/帮助 → GitHub 项目主页”，并补手动检查。
- 当前只有 tag `v0.8.0`，没有 GitHub Release；先创建正式 Release。
- `dist/release-v0.8.0/` 已有三端产物和 `PhoneDesk-v0.8.0-SHA256SUMS.txt`，补门禁后可复用。

### SiteVault

- Windows 端没有帮助/关于/检查更新；补两项，更新源使用 `https://api.github.com/repos/suboy1219/SiteVault/releases/latest`。
- 当前只有 `dist/SiteVault-win-x64/`，无 Git tag/Release；创建 v1.0.0 Release 并保留 SHA-256。

### SO Decompiler

- 帮助/更新代码已完整，仓库 `https://github.com/suboy1219/so-decompiler` 现已公开。
- 更新服务会把“仓库 404”和“没有正式版”区分开；现在创建 v1.0.0 tag/Release，再实测四态。
- `dist/SO-Decompiler-v1.0.0-win-x64.zip` 已存在，发布前补版本记录和 SHA-256。

### MouseBridge

- A/B 代码和 `selftest` 已覆盖四态；但 README 明确写明是预览版，macOS 主机、正式安装包、设备撤销 UI 和许可证未完成，暂不可发售。
- `releases/latest` 已返回 v0.4.0（非预发布），与 README 的“预览版”状态冲突；先确认应将其标记为预发布，还是更新 README 和发布策略，再实测四态。
- `dist/` 有多个历史目录，发布前只保留当前验收产物。

### 微信小游戏与站点

- **tank-battle**：在游戏内设置/帮助中增加 GitHub 仓库入口；把“微信后台/体验版更新”记录为经确认的平台例外；上传后真机验收，不以微信审核通过代替实际更新测试。
- **Suboy 工具箱**：站点已更新到 16 个工具并加入 MouseBridge；如果 PhoneDesk、SiteVault、SO Decompiler 要进入作品集，更新中英文卡片、截图和链接，运行 `python scripts/build_locales.py` 后发布 GitHub Pages。

## 9. 发布记录模板

每次打包复制一份填写，附在发布记录或 Release 草稿中：

```text
项目：
平台/发布形式：
仓库：https://github.com/suboy1219/<repo>
版本：
构建日期：

产物归档
- [ ] 项目根目录 dist/ 绝对路径：
- [ ] 正式产物文件名：
- [ ] SHA-256：
- [ ] Release 上传文件与 dist/ 验收文件一致：

README/截图
- [ ] 对比基线（上次 Release/tag）：
- [ ] 最近功能变更：
- [ ] README 已更新：
- [ ] 图片/GIF 已逐张核对：
- [ ] 过期图片已重做或移除：
- [ ] 文档改动提交哈希：
- [ ] 已 push 到远端分支并确认远端包含该提交：

门禁 A：帮助中的 GitHub 入口
- [ ] 应用内入口位置：
- [ ] 点击后打开的地址：
- [ ] 打开失败兜底：
- [ ] 打包产物实测截图/记录：

门禁 B：检测新版本
- [ ] 当前版本来源：
- [ ] 更新接口：
- [ ] 已是最新：
- [ ] 发现新版：
- [ ] 无正式版：
- [ ] 网络失败/超时/限流：
- [ ] 打包产物实测截图/记录：

结论：通过 / 不通过
测试人：
备注：
```

## 10. 发布阻断规则

出现以下任一情况，停止打包或停止发布：

- 帮助中没有当前项目的 GitHub 地址，或链接指向错误仓库。
- 帮助中只有 README 链接，但打开后不是当前项目页面。
- 没有“检测更新”，或只有商店自动更新而没有用户可触发的检查入口。
- 更新检测把网络失败误报为“已是最新”。
- 更新检测把预发布版当成正式版，或版本比较错误。
- 打包产物中的版本号与 Git tag、安装包版本不一致。
- GitHub 仓库不存在、未公开或帮助链接 404，导致用户无法到达源码仓库。
- 多端项目只验证了一个客户端，却按全项目通过处理。
- README 没有反映最近一次用户可见功能变更，或安装步骤、权限/隐私说明、版本说明与当前版本不一致。
- README/帮助/商店介绍中的截图、GIF 或界面图仍是旧版，或图片链接失效、显示占位图。
- README/效果图修改只留在本地，未提交或未推送；或文档提交中混入 `dist/`、构建产物和无关改动。
- 正式产物未放入项目根目录的 `dist/`，或 Release 上传文件与 `dist/` 中已验收文件不是同一份。
- 最新正式包未统一放在项目根目录 `dist/`（多端项目未放对应客户端子目录），`dist/` 顶层找不到当前发布文件，或最新包仍散落在 `bin/`、`release/`、桌面等其他目录。
- `dist/` 中混放测试包、旧版本或无法确认版本的包，导致无法判断实际发布文件。
- 本地 `dist/` 仍是旧版本，或与最新 Release 标签不一致，却直接用于验收或上传。
- 只在开发环境验证，未在实际安装包上验证。
- 微信小游戏或静态站点没有记录平台更新方式，或把平台审核通过当作更新验证完成。

**最低发布条件：门禁 A 通过 + 门禁 B 通过 + README/截图检查通过且已提交推送 + 正式产物已归档到 `dist/` + Release 产物复验通过。**
