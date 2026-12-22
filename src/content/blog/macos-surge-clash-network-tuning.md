---
title: "macOS 端代理网络调优：增强模式与终端接管实战"
description: "讲解 macOS 下系统代理与 Enhanced Mode（虚拟网卡增强模式）的差异，以及如何排查 DNS 缓存与端口冲突。"
pubDate: 2026-11-22
category: "使用指南"
tags: ["macOS", "增强模式", "DNS缓存", "Clash Verge"]
featured: false
readingTime: "5 分钟"
---

在 macOS 上使用代理工具时，很多用户会疑惑：**“我已经打开了系统代理，为什么终端 `brew`、`curl` 或某些桌面 App 还是直连？”** 这与 macOS 的网络架构机制有关。

## 1. 系统代理 vs 增强模式（TUN / Network Extension）

- **系统代理（System Proxy）**：仅修改 macOS `网络偏好设置` 中的 HTTP/HTTPS/SOCKS 代理选项。Safari、Chrome、Mail 等原生遵循系统代理的应用会走节点，但大量命令行工具、Electron 应用或底层进程会直接忽略它。
- **增强模式（Enhanced Mode / TUN）**：通过创建 `utun` 虚拟网卡或调用 macOS Network Extension，在系统路由表层面接管几乎所有 TCP/UDP 流量与 DNS 查询，无需给每个命令行工具单独配置环境变量。

## 2. 常见异常排查技巧

### 修改规则后网站依然走旧路线？刷新 macOS DNS 缓存

```bash
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
```

### 检查当前系统实际使用的 DNS 服务器

```bash
scutil --dns | head -n 30
```

如果开启增强模式后发现 DNS 仍指向路由器网关，检查客户端的 **DNS 劫持 / Fake-IP** 开关是否已启用，并确认没有与其他公司 VPN（如 Cisco AnyConnect、Tailscale）同时抢占默认路由。
