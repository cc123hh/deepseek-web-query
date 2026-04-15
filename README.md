# DeepSeek Web Query

[![Install](https://img.shields.io/badge/Install-Tampermonkey-brightgreen)](https://raw.githubusercontent.com/cc123hh/deepseek-web-query/main/auto-fill.user.js)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.4.0-orange)](CHANGELOG.md)

> 通过 URL 参数自动填写 DeepSeek 聊天内容，并控制「深度思考」和「智能搜索」开关。

## 功能

- 从 URL 参数 `q` 读取问题，自动填入输入框并发送
- 从 URL 参数 `t` 控制「深度思考」开关（1=开启，0=关闭）
- 从 URL 参数 `s` 控制「智能搜索」开关（1=开启，0=关闭）
- 堆叠式消息提示（渐入 + 上划消失），不干扰浏览

## 安装

1. 安装浏览器扩展 [Tampermonkey](https://www.tampermonkey.net/)
2. 点击上方绿色「Install」徽章，或直接访问 [auto-fill.user.js](https://raw.githubusercontent.com/cc123hh/deepseek-web-query/main/auto-fill.user.js)
3. Tampermonkey 将自动提示安装，点击确认即可

## 使用方法

访问以下格式的 URL（参数可任意组合）：

```
https://chat.deepseek.com/?q=什么是RAG&t=1&s=0
```

| 参数 | 含义         | 值        | 说明                |
|------|--------------|-----------|---------------------|
| `q`  | 查询内容     | 字符串    | 必需，自动填入并发送 |
| `t`  | 深度思考     | `1` 或 `0`| 1=开启，0=关闭      |
| `s`  | 智能搜索     | `1` 或 `0`| 1=开启，0=关闭      |

**示例**：
- `?q=你好&t=1` → 开启深度思考，发送“你好”
- `?q=AI&s=1` → 开启智能搜索，发送“AI”
- `?q=hello` → 仅发送，不改变开关状态

## 注意事项

- 脚本仅在 `https://chat.deepseek.com/*` 下生效
- 如果页面加载较慢，脚本会自动等待输入框出现（最长 5 秒）
- 开关按钮如果已经是目标状态，不会重复点击

## 自定义

如需修改选择器或提示样式，编辑 `auto-fill.user.js` 中的 `waitEl` 函数和 `showMsg` 样式即可。

## 更新日志

详见 [CHANGELOG.md](CHANGELOG.md)

## 贡献

欢迎提交 Issue 或 Pull Request。

## 许可证

[MIT](LICENSE)
