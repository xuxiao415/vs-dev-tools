# DevKit - VS Code 开发者工具集

[![Version](https://vsmarketplacebadges.dev/version-short/vs-dev-tools.devtools-vscode-extension.svg)](https://marketplace.visualstudio.com/items?itemName=vs-dev-tools.devtools-vscode-extension)
[![Installs](https://vsmarketplacebadges.dev/installs-short/vs-dev-tools.devtools-vscode-extension.svg)](https://marketplace.visualstudio.com/items?itemName=vs-dev-tools.devtools-vscode-extension)
[![Rating](https://vsmarketplacebadges.dev/rating-short/vs-dev-tools.devtools-vscode-extension.svg)](https://marketplace.visualstudio.com/items?itemName=vs-dev-tools.devtools-vscode-extension)
[![License](https://img.shields.io/github/license/xuxiao415/vs-dev-tools)](https://github.com/xuxiao415/vs-dev-tools/blob/main/LICENSE)

一个轻量级的 VS Code / Kiro 扩展，提供日常开发中常用的文本处理工具。选中文本，一键转换，结果直接替换。

## 功能一览

| 功能               | 说明                                                     |
| ------------------ | -------------------------------------------------------- |
| URL 编码 / 解码    | 对选中文本进行 URL 编解码                                |
| Base64 编码 / 解码 | 对选中文本进行 Base64 编解码                             |
| MD5 哈希           | 计算选中文本的 MD5 哈希值（32 位小写十六进制）           |
| JSON 格式化        | 将压缩的 JSON 格式化为 2 空格缩进的可读格式              |
| JSON 压缩          | 将格式化的 JSON 压缩为单行                               |
| JSON 转义          | 转义双引号、反斜杠、换行符等特殊字符                     |
| JSON 去转义        | 还原转义字符，自动去除首尾双引号                         |
| JSON Viewer        | 交互式树形视图浏览 JSON，显示 Array[n] 和 Object{n} 计数 |
| 时间戳 → 日期      | 将 Unix 时间戳转为 `YYYY-MM-DD HH:mm:ss`（UTC+8）        |
| 日期 → 时间戳      | 将日期字符串转为秒级 Unix 时间戳（UTC+8）                |
| Curl 命令运行      | 自动识别文件中的 curl 命令，点击 CodeLens 按钮在终端执行 |

## 使用方式

### 方式一：右键菜单

1. 在编辑器中选中文本
2. 右键打开上下文菜单
3. 找到 **DevKit** 子菜单
4. 选择需要的功能

> 只有选中文本时才会显示 DevKit 菜单。

### 方式二：命令面板

1. 按 `Cmd+Shift+P`（Mac）或 `Ctrl+Shift+P`（Windows/Linux）打开命令面板
2. 输入 `DevKit` 筛选命令
3. 选择需要的功能

### 方式三：快捷键

所有快捷键在选中文本时生效（JSON Viewer 除外）。正向操作用 3 键，逆向操作多加一个修饰键。

**Mac 快捷键：**

| 功能                          | 正向（⌥⌘ + 字母） | 逆向（⌃⌥⌘ + 字母） |
| ----------------------------- | ----------------- | ------------------ |
| URL 编码 / 解码               | `⌥⌘U`             | `⌃⌥⌘U`             |
| Base64 编码 / 解码            | `⌥⌘B`             | `⌃⌥⌘B`             |
| MD5 哈希                      | `⌥⌘M`             | —                  |
| JSON 格式化 / 压缩            | `⌥⌘J`             | `⌃⌥⌘J`             |
| JSON 转义 / 去转义            | `⌥⌘E`             | `⌃⌥⌘E`             |
| JSON Viewer                   | `⌥⌘V`             | —                  |
| 时间戳 → 日期 / 日期 → 时间戳 | `⌥⌘T`             | `⌃⌥⌘T`             |

**Windows / Linux 快捷键：**

| 功能                          | 正向（Ctrl+Alt + 字母） | 逆向（Ctrl+Alt+Shift + 字母） |
| ----------------------------- | ----------------------- | ----------------------------- |
| URL 编码 / 解码               | `Ctrl+Alt+U`            | `Ctrl+Alt+Shift+U`            |
| Base64 编码 / 解码            | `Ctrl+Alt+B`            | `Ctrl+Alt+Shift+B`            |
| MD5 哈希                      | `Ctrl+Alt+M`            | —                             |
| JSON 格式化 / 压缩            | `Ctrl+Alt+J`            | `Ctrl+Alt+Shift+J`            |
| JSON 转义 / 去转义            | `Ctrl+Alt+E`            | `Ctrl+Alt+Shift+E`            |
| JSON Viewer                   | `Ctrl+Alt+V`            | —                             |
| 时间戳 → 日期 / 日期 → 时间戳 | `Ctrl+Alt+T`            | `Ctrl+Alt+Shift+T`            |

> 助记规则：字母取功能首字母 — **U**rl、**B**ase64、**M**d5、**J**son、**E**scape、**V**iewer、**T**imestamp。

### JSON Viewer（树形视图）

JSON Viewer 在资源管理器侧边栏中以交互式树形结构展示 JSON 数据，帮助你快速浏览复杂 JSON 的结构，无需在原始文本中上下滚动。

![JSON Viewer](images/json_viewer.png)

**展示内容：**

- **Object 节点**：显示为 `key: Object{n}`，`n` 为属性个数，可点击展开
- **Array 节点**：显示为 `key: Array[n]`，`n` 为元素个数，可点击展开
- **字符串值**：带引号显示，如 `"model": "tts"`
- **数字 / 布尔 / Null 值**：直接显示，带类型图标区分
- **嵌套结构**：完全可展开，支持深层嵌套的对象和数组

**使用方式：**

- **自动识别**：选中 JSON 文本或打开 `.json` 文件时，树形视图自动更新
- **手动触发**：使用 `⌥⌘V`（Mac）或 `Ctrl+Alt+V` 打开并聚焦
- **Array 节点**显示元素个数：`Array[4]`
- **Object 节点**显示属性个数：`Object{6}`
- **点击**原始值可复制到剪贴板
- 支持**折叠全部**按钮

### Curl 命令运行（CodeLens）

插件会自动扫描所有打开的文件，识别其中的 curl 命令，并在命令上方显示 **▶ Run Curl** 按钮。

支持的 curl 命令格式：

**单行命令：**

```
curl https://api.example.com/users
```

**反斜杠续行：**

```
curl -X POST https://api.example.com/users \
  -H "Content-Type: application/json" \
  -d '{"name": "test"}'
```

**多行 JSON body（单引号包裹）：**

```
curl -X POST https://api.example.com/chat \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-4",
    "messages": [
      {"role": "user", "content": "hello"}
    ]
  }'
```

点击 **▶ Run Curl** 按钮后，完整命令会被合并为单行并发送到终端执行。

你也可以选中 curl 命令文本，然后通过命令面板执行 `DevKit: Run Curl`。

## 各功能详细说明

### URL 编码 / 解码

- **编码**：使用 `encodeURIComponent` 对特殊字符进行百分号编码
- **解码**：使用 `decodeURIComponent` 还原百分号编码
- 解码无效的 URL 编码字符串（如 `%ZZ`）时会提示错误

```
编码前：hello world&foo=bar
编码后：hello%20world%26foo%3Dbar
```

### Base64 编码 / 解码

- **编码**：将 UTF-8 文本转为 Base64 字符串
- **解码**：将 Base64 字符串还原为 UTF-8 文本
- 解码无效的 Base64 字符串（如 `!!!`）时会提示错误

```
编码前：Hello, World!
编码后：SGVsbG8sIFdvcmxkIQ==
```

### MD5 哈希

- 计算选中文本的 MD5 哈希值
- 输出 32 位小写十六进制字符串
- 使用 Node.js 内置 `crypto` 模块，无需额外依赖

```
输入：hello
输出：5d41402abc4b2a76b9719d911017c592
```

### JSON 格式化 / 压缩

- **格式化**：将单行 JSON 展开为 2 空格缩进的可读格式
- **压缩**：将多行 JSON 压缩为无多余空白的单行
- 输入无效 JSON 时会提示错误

```
压缩前：
{
  "name": "test",
  "value": 123
}

压缩后：{"name":"test","value":123}
```

### JSON 转义 / 去转义

- **转义**：将 `"`、`\`、`\n`、`\r`、`\t` 等特殊字符转为转义序列
- **去转义**：将转义序列还原为原始字符
- 去转义时，如果文本首尾有双引号会自动去除（适用于从 JSON 值中复制的字符串）
- 输入不含有效转义序列时会提示错误

```
转义前：{"name": "test"}
转义后：{\"name\": \"test\"}

去转义前："[{\"id\":\"123\"}]"
去转义后：[{"id":"123"}]
```

### 时间戳转换

- **时间戳 → 日期**：自动识别秒级（10 位）和毫秒级（13 位）时间戳
- **日期 → 时间戳**：输出秒级时间戳
- 所有转换使用 **UTC+8（东八区）** 时区
- 日期格式：`YYYY-MM-DD HH:mm:ss`

```
时间戳：1704067200
日期：  2024-01-01 08:00:00

毫秒时间戳：1704067200000
日期：      2024-01-01 08:00:00
```

## 安装

### 从 Marketplace 安装

在扩展视图中搜索 **Dev Kit**，或访问 [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=vs-dev-tools.devtools-vscode-extension) 安装。

### 从 VSIX 文件安装

1. 下载 `.vsix` 文件
2. 打开 VS Code / Kiro
3. `Cmd+Shift+P` → `Extensions: Install from VSIX...`
4. 选择下载的 `.vsix` 文件
5. 重新加载窗口（`Cmd+Shift+P` → `Developer: Reload Window`）

### 从源码构建

```bash
git clone https://github.com/xuxiao415/vs-dev-tools.git
cd vs-dev-tools
npm install
npm run package
```

## 技术栈

- TypeScript
- VS Code Extension API
- Node.js 内置 `crypto` 模块（MD5）
- 无第三方运行时依赖

## License

Apache-2.0
