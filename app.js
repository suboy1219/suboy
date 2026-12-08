"use strict";

(() => {
  const english = document.documentElement.lang === "en";
  const translations = window.SuboyEnglish;
  const labels = english ? translations.ui : {
    featuresTitle: "它能帮你做什么",
    requirementsTitle: "使用与获取",
    sourceLabel: "查看源码与说明",
    results: "找到 {count} 个工具",
    query: "，关键词：{query}",
    detailLabel: "了解{name}的详情"
  };
  const preferenceKey = "suboy-language";
  const languageLinks = [...document.querySelectorAll("[data-language]")];
  languageLinks.forEach(link => link.addEventListener("click", () => {
    // Navigation still works when browser storage is disabled or unavailable.
    try { window.localStorage.setItem(preferenceKey, link.dataset.language); } catch {}
    if (window.location.hash) link.hash = window.location.hash;
  }));
  try {
    // Only an explicit, previously selected preference changes the landing page.
    // Direct English URLs remain English; ?lang=zh always opens the Chinese page.
    if (!english && new URLSearchParams(window.location.search).get("lang") !== "zh" && window.localStorage.getItem(preferenceKey) === "en") {
      const destination = new URL(document.querySelector('[data-language="en"]').getAttribute("href"), window.location.href);
      destination.hash = window.location.hash;
      window.location.replace(destination.href);
      return;
    }
  } catch {}

  const grid = document.querySelector("#tool-grid");
  const cards = [...grid.querySelectorAll(".tool-card")];
  const filters = [...document.querySelectorAll(".filter")];
  const search = document.querySelector("#tool-search");
  const empty = document.querySelector("#empty-state");
  const status = document.querySelector("#results-status");
  const dialog = document.querySelector("#tool-dialog");
  const content = document.querySelector("#dialog-content");
  let category = "all";
  let opener = null;

  // Content is based on the projects' README files. Image sources are noted in each detail.
  const details = english ? translations.details : {
    "mouse-bridge": {
      "features": [
        "一套键鼠通过局域网控制另一台电脑；鼠标从指定的左、右、上、下边缘切出，键盘自动跟随，滑回相邻边缘或按 Ctrl + Alt + Space 返回。",
        "在一台电脑复制文件或文件夹，到另一台用 Ctrl + V / Cmd + V 粘贴；文件通过已有 TLS 连接分块传输，支持进度日志、取消和重名处理。",
        "首次使用一次性配对码，后续通过 TLS 双向证书与证书固定验证设备；Windows 托盘可修改并保存切出方向。",
        "Windows 托盘和 macOS 菜单栏提供开机启动开关、GitHub 项目主页、使用说明与检测更新；开机启动默认关闭。"
      ],
      "requirements": "当前为 v0.3.5 预览版，仅支持 Windows 作主机，Windows / macOS 作客户端；macOS 主机尚未实现。Releases 提供 Windows x64 自包含 EXE，无需另装 .NET；本次未附 macOS .app，需在 Mac 上使用 .NET 10 SDK 与 Xcode Command Line Tools 构建，并授予辅助功能权限，应用尚未签名公证。首次使用按 README 在同一可信局域网配对，不要将端口暴露到公网。尚不支持文本 / 图片剪贴板同步、自动发现、自动更新或多客户端调度；跨平台输入与唤醒仍需真机验证，文件复制粘贴不等于跨屏拖放。",
      "caption": "项目 README 提供的概念界面示意，非实机截图；不含真实桌面、账号、IP 地址或文件数据。"
    },
    "side-compare": {
      "features": [
        "左右目录递归扫描，按名称配对并逐行对齐；相同、内容不同、仅左侧存在、仅右侧存在用不同颜色与斜线标出，文件夹可逐级展开。",
        "同大小文件一律流式逐字节比较，不依赖修改时间；可在自动限速与全速模式间切换，状态栏显示扫描进度、差异统计和读取失败数。",
        "双击两侧都有的文件打开行级对比：自动定位首处差异，滚动条刻度标出全部差异，支持词级高亮、忽略空白或大小写、F7 跳转和 Alt + ← / → 复制差异块。",
        "二进制文件自动切换只读十六进制视图；支持自定义比对类型、过滤规则与恢复项、目录状态颜色，并记住最近目录、窗口大小和速度模式。"
      ],
      "requirements": "Windows 10 / 11 x64，基于 .NET 10。Releases 提供含运行时的 win-x64 压缩包，解压运行 SideCompare.exe 即可，无需另装 .NET；也可在命令行传入两个目录或两个文件直接对比。程序完全本地运行，不联网、无账号与遥测，设置保存在本机 %APPDATA%\\SideCompare\\settings.json。目录扫描默认只读，只有在文件对比窗口点击复制箭头并确认后才会写入另一侧。单文件内容对比上限 256 MB，符号链接和目录联接不递归；界面目前为简体中文。",
      "caption": "项目 README 中的实际运行截图，已裁去下方空白；左右目录按名称对齐，路径与文件均为演示数据。"
    },
    "market-monitor": {
      "features": [
        "指数与个股分开管理，支持美股 / 港股自选、排序、别名与本地缓存；各端配置独立保存。",
        "手动和定时刷新，显示报价来源、原始时间与偏旧状态；失败或旧响应保留原报价和源时间。",
        "Android、VS Code 和浏览器预览提供历史曲线与逐日记录；Android 和 VS Code 支持本机目标价提醒。",
        "Windows 提供置顶、系统托盘、贴边收起和明暗主题；Android 另有可调整大小的桌面组件。"
      ],
      "requirements": "Android 7.0+ 提供签名 ARM64 APK；Windows 提供未签名的 x64 便携 EXE；VS Code 1.95+ 可从扩展商店安装 hkle.market-monitor-vscode。下载入口按平台列出对应版本。HarmonyOS NEXT、微信小程序和浏览器目前为源码预览，需开发工具与本地配置，未提供公共在线行情站点。各端功能不同，暂不跨设备同步；界面目前主要为中文。公开行情受网络、上游和交易时段影响，报价与提醒仅供信息参考。",
      "caption": "项目视频素材中的实际浏览器演示界面，左右展示指数与个股；明确使用演示数据，不代表实时行情。"
    },
    "luma-switch": {
      features: ["自动、亮色、暗色、原色四种模式；自动模式跟随系统，按 Alt + Shift + D 可快速切换当前网站。", "按视口颜色判断网页原生明暗，只在该反色时应用反转；智能区域补偿会单独还原原生深色侧栏、页头和大色块。", "整页只反色一次，内嵌表单和支付框不会叠出黑底黑字；图片、视频和 Canvas 保持原色。", "可为单个网站保存独立设置，配置存放在 chrome.storage.sync；不含分析、广告或遥测代码。"],
      requirements: "Chrome 111 及以上（Manifest V3）。项目尚未上架 Chrome 应用商店，请按 README 打开 chrome://extensions，启用开发者模式后加载已解压的扩展程序。受保护的 chrome:// 页面、Chrome 应用商店和内置 PDF 查看器无法修改；依赖 WebGL、复杂合成层或背景极不均匀的页面，可能需要手动选择外观。扩展界面目前为简体中文。",
      caption: "项目 README 中的亮色与暗色演示图，左右并排。演示页为虚构内容，不包含真实账号、网址、支付或浏览数据。"
    },
    "cmd-dock": {
      features: ["每个标签和分屏拥有独立的 shell 进程，可混用 cmd、Windows PowerShell 和已安装的 PowerShell 7。", "左右、上下嵌套分屏，支持拖拽调整；Ctrl + F 实时搜索，Ctrl + H 查看命令历史。", "目录书签、输出留档、亮暗主题与可配置字体，把常用操作留在同一个窗口。"],
      requirements: "Windows 10 1809 及以上，x64。Releases 提供自带运行时版本，以及需要 .NET 10 Desktop Runtime 的精简版本。",
      caption: "项目提供的演示截图，使用示例目录和文字。"
    },
    "droid-studio-lite": {
      features: ["实时查看 Logcat，按级别、tag、关键词和 pid 过滤，支持暂停、复制、导出与断线自动重连。", "浏览设备目录，新建文件夹、上传和下载文件，双击文本文件即可编辑；无权限目录会明确提示。", "多标签编辑本地和设备文件，支持语法高亮、查找替换与 Ctrl + S 保存；设备文件写回时保留原权限位。"],
      requirements: "目前在 Windows 10 / 11 上验证与打包。需本机可用的 adb，并在设备上开启 USB 调试、授权本机。获取与构建步骤见项目 README；设备文件读写受 Android 权限限制，编辑器上限 8 MB。",
      caption: "应用内演示模式截图，设备序列号、型号、第三方包名、内网 IP 与产品相关日志已替换或隐藏。"
    },
    "codex-chat-history": {
      features: ["按天分组查看本机 Codex 会话，以聊天气泡展示消息、思考摘要、工具调用与记录中包含的用户截图；工具调用和思考默认折叠。", "面板内查找与跨会话全文搜索，命中后跳到对应消息；可导出 Markdown、打开原始 JSONL 或跳转本地文件。", "一键在 Codex 中继续对话；已归档会话可取消归档后打开。监听记录更新，跟随 VS Code 明暗主题，所有解析在本地完成。"],
      requirements: "需 VS Code 和本机 Codex 会话记录，按项目 README 构建或安装 VSIX。默认读取 CODEX_HOME 或 ~/.codex，可配置其他目录。继续对话依赖 Codex 扩展或 CLI；仅主动还原已归档会话时会调用 codex unarchive 修改归档状态。加密的思考内容无法显示。",
      caption: "项目用内置虚构会话生成的演示截图，不包含真实聊天内容、账号或本机路径。"
    },
    "codex-taskbar": {
      features: ["托盘数字显示 5 小时剩余额度；悬浮胶囊同时显示 5 小时和每周两项余量。", "状态条可拖动，靠近屏幕边缘时收成贴边小条；点击查看剩余比例、重置时间和更新时间。", "每 60 秒自动刷新，支持手动刷新、显示或隐藏状态条，以及开机自启。"],
      requirements: "Windows x64。下载自包含版本后可直接运行。使用前需先在本机登录 Codex，工具复用本机已有登录态；展示的是剩余额度。",
      caption: "项目界面预览；图中额度为示例，不代表访客的实时用量。"
    },
    "project-dock": {
      features: ["从 VS Code、Cursor、Unity、Visual Studio 和资源管理器的窗口标题中识别项目，自动归组。", "可手动拖动窗口调整归属，拖动分组改变顺序；手动规则会保存，重启后继续生效。", "Alt + F2 呼出或收起（可自定义）。点击窗口即可切换，点击面板外自动收起。"],
      requirements: "Windows 桌面工具。获取方式与构建步骤见项目 README；自行构建需要 .NET 10 SDK。当前面板固定显示在主屏右下角。",
      caption: "项目提供的演示截图，项目名和窗口标题均为示例内容。"
    },
    "quick-dock": {
      features: ["默认用 Alt + 鼠标中键呼出，面板跟随光标出现，自动避让屏幕边缘；可自定义鼠标快捷键。", "添加程序、快捷方式、文档、文件夹或网址，也能扫描已安装软件和 Windows 商店应用后批量加入。", "支持数字键 1–9、方向键和 Enter 启动；可按最近使用排序，并选择开机自启。"],
      requirements: "Windows 桌面工具。获取方式与构建步骤见项目 README；精简版需要 .NET 10 Desktop Runtime，自包含版本自带运行时。",
      caption: "项目提供的快速启动器界面预览。"
    },
    "select-trans": {
      features: ["在浏览器、Word、记事本等任意 Windows 应用中选中文字，按默认的 Ctrl + Alt + T 即可翻译；热键可在设置中更换。", "悬浮卡片不抢焦点，原文与译文左右并排、等高并同步滚动；按 Esc、点击窗外或再次翻译时关闭。", "自动识别源语言，目标语言可选，内置深色、浅色、暖纸、雾蓝四套弹窗主题；托盘支持翻译剪贴板、暂停热键和开机自启。", "接口地址留空时使用无需 Key 的 MyMemory 免费接口，也可配置自己的翻译接口；百度等需要 APP ID 的服务同样支持。"],
      requirements: "Windows 10 / 11。仓库当前未提供现成 Release，请按 README 使用 .NET 10 SDK 构建并运行 dist\\SelectTrans.exe；非自包含的约 300 KB 单文件需要 .NET 10 Desktop Runtime，也可发布自包含版本。默认 MyMemory 免费额度有限。只有触发翻译时才会把选中文字发送到所配置的接口，程序不含遥测或云同步。API Key 以明文保存在本机 %APPDATA%\\SelectTrans\\settings.json；取词会短暂使用系统剪贴板，部分游戏、终端、远程桌面和提权窗口可能取不到，未签名版本首次运行可能触发 SmartScreen。应用界面目前为简体中文。",
      caption: "项目 README 中的演示图，使用虚构示例文本和空配置，不包含真实账号、接口地址或 API Key。"
    },
    "desk-note": {
      features: ["Alt + F3 随时呼出或收起，快捷键可更换；呼出时聚焦，切回其他软件后取消置顶。", "停止输入约 0.6 秒自动保存，失焦和退出时也会保存；Ctrl + S 可立即保存。", "支持亮暗主题、可拉伸窗口和多行纯文本，每个非空行作为独立条目显示不同底色。"],
      requirements: "Windows 10 / 11 x64。Releases 提供含运行时的完整包，以及依赖 .NET 10 Desktop Runtime 的精简包。内容保存在本机 note.txt 中，可自行备份。",
      caption: "按应用布局绘制的亮暗主题界面示意，使用公开示例文字，并非实机截图。"
    },
    "eye-guard": {
      features: ["工作与休息时长可自定义，默认专注 45 分钟、休息 5 分钟；全屏休息遮罩覆盖所有显示器，可配置是否允许跳过。", "可选开启 20-20-20 微提醒，每 20 分钟提示远眺 20 秒；蓝光过滤通过显卡 Gamma Ramp 调整色温。", "常驻托盘，支持暂停、立即休息、今日用眼统计和开机自启；设置保存在本机。"],
      requirements: "Windows + .NET Framework 4.x，约 86 KB 的单文件程序，无需安装。HDR、部分显卡驱动及远程桌面可能无法应用蓝光过滤；强制结束后如颜色未恢复，可运行 eye-guard.exe --reset。",
      caption: "项目文档中的实际主面板截图，展示休息倒计时与今日统计。"
    },
    "lag-lens": {
      features: ["每秒采样 CPU、物理磁盘和内存，在内存中保留最近 60 秒，支持暂停后逐帧回看。", "按进程名聚合资源占用，列出 Top 5 应用；点击应用可在资源管理器中定位程序。", "自动记录冻结和持续高压，托盘图标按负载变色；不主动弹窗打断工作。"],
      requirements: "Windows 10 / 11 x64，发布压缩包已包含 .NET 运行时。无需管理员权限。结论用于辅助排查，需结合当时的曲线和负载查看。",
      caption: "使用模拟数据演示卡顿场景，不包含真实使用记录或本机路径。"
    },
    "dev-clean": {
      features: ["扫描内置白名单中的系统与应用缓存，展示体积、风险等级和所需权限，按类别查看。", "覆盖 npm、pnpm、pip、NuGet、Gradle、Cargo、Unity 等开发工具链缓存。", "清理前展示路径、大小与风险；高风险项目需要额外确认，完成后列出结果和失败原因。"],
      requirements: "Windows x64。Releases 提供自包含单文件，无需另装 .NET。部分系统项需要管理员权限；清理前请阅读项目说明，确认每个勾选项的影响。",
      caption: "内置演示模式截图，磁盘容量和缓存数据均为虚构示例。"
    },
    "screen-ruler": {
      features: ["支持横向和纵向刻度，拖动 A、B 测量线查看距离，可切换毫米和英寸读数。", "以 0.1 mm 或 1 mm 步进微调测量线；支持银行卡、硬币及实际屏幕尺寸等校准方式。", "校准结果保存在本机，测量时屏幕保持常亮，不联网、不申请运行时权限。"],
      requirements: "Android 7.0（API 24）及以上，下载 APK 安装。建议第一次用银行卡或硬币校验；系统 DPI 和显示缩放会影响精度。0.1 mm 是调节步长，不代表测量精度。当前安装包使用项目的 debug 签名。",
      caption: "通过 Robolectric 渲染真实 Android 布局生成的项目截图。"
    }
  };

  function updateResults() {
    const query = search.value.trim().normalize("NFKC").toLocaleLowerCase();
    let count = 0;
    cards.forEach(card => {
      const text = `${card.textContent} ${card.dataset.id} ${card.dataset.keywords} ${translations.search[card.dataset.id]}`.normalize("NFKC").toLocaleLowerCase();
      const matches = (category === "all" || category === card.dataset.category) && text.includes(query);
      card.hidden = !matches;
      if (matches) count++;
    });
    grid.classList.toggle("is-filtered", category !== "all" || Boolean(query));
    grid.hidden = count === 0;
    empty.hidden = count !== 0;
    status.textContent = labels.results.replace("{count}", String(count)) + (query ? labels.query.replace("{query}", search.value.trim()) : "");
    filters.forEach(button => {
      const active = button.dataset.filter === category;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function resetResults() {
    category = "all";
    search.value = "";
    updateResults();
    search.focus();
  }

  filters.forEach(button => button.addEventListener("click", () => {
    category = button.dataset.filter;
    updateResults();
  }));
  search.addEventListener("input", updateResults);
  document.querySelector("#reset-search").addEventListener("click", resetResults);
  document.querySelector(".toolbar").hidden = false;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function openDetails(card, trigger) {
    const info = details[card.dataset.id];
    if (!info || dialog.open) return;
    opener = trigger;
    content.replaceChildren();

    const header = element("div", "dialog-header");
    const titleRow = card.querySelector(".card-title-row").cloneNode(true);
    const oldTitle = titleRow.querySelector("h3");
    const title = element("h2", "", oldTitle.textContent);
    title.id = "dialog-title";
    oldTitle.replaceWith(title);
    const description = element("p", "dialog-description", card.querySelector(".card-description").textContent);
    description.id = "dialog-description";
    header.append(titleRow, description);

    const figure = element("figure", "dialog-image");
    const screenshot = card.querySelector(".card-visual img").cloneNode();
    screenshot.loading = "eager";
    figure.append(screenshot);
    const caption = element("p", "image-caption", info.caption);

    const body = element("div", "dialog-details");
    const list = element("ul", "dialog-features");
    info.features.forEach(text => {
      const item = element("li");
      const check = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      check.classList.add("icon");
      check.setAttribute("aria-hidden", "true");
      const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
      use.setAttribute("href", "#i-check");
      check.append(use);
      item.append(check, element("span", "", text));
      list.append(item);
    });
    const actions = element("div", "dialog-actions");
    const download = card.querySelector(".download-link").cloneNode(true);
    download.className = "button button-dark";
    const source = card.querySelector(".source-link").cloneNode(true);
    source.className = "";
    source.append(document.createTextNode(labels.sourceLabel));
    source.removeAttribute("aria-label");
    actions.append(download, source);
    body.append(element("h3", "", labels.featuresTitle), list, element("h3", "", labels.requirementsTitle), element("p", "requirements", info.requirements), actions);
    content.append(header, figure, caption, body);
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add("modal-open");
  }

  if (typeof dialog.showModal === "function") {
    cards.forEach(card => {
      const button = card.querySelector(".detail-button");
      button.hidden = false;
      button.setAttribute("aria-label", labels.detailLabel.replace("{name}", card.querySelector("h3").textContent));
      button.setAttribute("aria-haspopup", "dialog");
      button.addEventListener("click", () => openDetails(card, button));
    });
    dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
    // Only close when both ends of a pointer click are on the backdrop.
    let backdropPressed = false;
    function outsideDialog(event) {
      const rect = dialog.getBoundingClientRect();
      return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    }
    dialog.addEventListener("pointerdown", event => { backdropPressed = event.target === dialog && outsideDialog(event); });
    dialog.addEventListener("click", event => {
      if (backdropPressed && event.target === dialog && outsideDialog(event)) dialog.close();
      backdropPressed = false;
    });
    dialog.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    });
  }

  document.addEventListener("keydown", event => {
    const target = event.target;
    const typing = target instanceof Element && Boolean(target.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])"));
    if (event.key === "/" && !typing && !dialog.open && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      search.focus();
    }
    if (event.key === "Escape" && target === search && search.value) {
      search.value = "";
      updateResults();
    }
  });
})();
