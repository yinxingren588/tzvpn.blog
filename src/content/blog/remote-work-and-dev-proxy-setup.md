---
title: "开发者终端与 Git / Docker 代理配置指南（全平台通用）"
description: "解决浏览器能打开海外网站但终端 git clone、npm、pip 或 Docker 拉取镜像依然超时的问题。"
pubDate: 2026-12-03
category: "使用指南"
tags: ["Git代理", "终端代理", "Docker", "开发者指南"]
featured: false
readingTime: "5 分钟"
---

很多开发者在刚配置好代理时会遇到一个经典现象：浏览器访问 GitHub 秒开，但在命令行执行 `git clone`、`npm install` 或 `docker pull` 时却一直卡住超时。这是因为多数终端工具默认**不会自动读取系统的图形界面代理设置**（除非开启了 TUN 模式）。

## 1. 临时在当前终端注入代理环境变量

假设你的本地客户端 HTTP 代理端口是 `7890`（请根据自己客户端实际端口调整）：

```bash
# macOS / Linux (Bash / Zsh)
export http_proxy="http://127.0.0.1:7890"
export https_proxy="http://127.0.0.1:7890"
export all_proxy="socks5://127.0.0.1:7890"
```

```powershell
# Windows PowerShell
$env:HTTP_PROXY="http://127.0.0.1:7890"
$env:HTTPS_PROXY="http://127.0.0.1:7890"
```

## 2. 为 Git 单独配置代理（推荐）

如果只想让 GitHub 走代理而不影响国内 Git 仓库（如 Gitee / 公司内网 GitLab），可以针对域名精确配置：

```bash
git config --global http.https://github.com.proxy http://127.0.0.1:7890
```

如需取消：

```bash
git config --global --unset http.https://github.com.proxy
```

## 3. Docker Desktop / Daemon 代理

Docker 拉取镜像是由后台守护进程（Daemon）发起的，单独在终端 `export` 环境变量往往无效。建议在 Docker Desktop 的 **Settings &rarr; Resources &rarr; Proxies** 中直接填入 `http://127.0.0.1:7890` 并重启引擎；或者直接开启客户端的 **TUN 虚拟网卡模式**，一劳永逸接管所有命令行与后台进程流量。
