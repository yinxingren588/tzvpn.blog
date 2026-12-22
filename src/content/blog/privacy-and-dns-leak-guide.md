---
title: "如何检测并防止 DNS 泄漏与 WebRTC 隐私暴露"
description: "即使开启了全局代理，本地 DNS 请求或浏览器 WebRTC 仍可能暴露真实网络位置。本文介绍检测方法与修复方案。"
pubDate: 2026-12-20
category: "隐私安全"
tags: ["DNS泄漏", "WebRTC", "隐私保护", "DoH"]
featured: false
readingTime: "5 分钟"
---

很多用户以为只要连接了 VPN 或开启了系统代理，所有网络流量就一定经过加密隧道。实际上，**DNS 查询泄漏** 和 **WebRTC IP 暴露** 是最容易被忽视的两个安全盲区。

## 什么是 DNS 泄漏？

当你访问一个域名时，系统会先向 DNS 服务器查询对应的 IP 地址。如果代理客户端没有接管系统的 DNS 请求，这些查询就会直接发送到本地运营商（ISP）的 DNS 服务器，从而暴露你的访问意图。

### 如何自检？

1. 在浏览器访问常用的 DNS 泄漏检测网站（如 `ipleak.net` 或 `dnsleaktest.com`）。
2. 观察检测结果中出现的 DNS 服务器归属地：如果出现了你本地运营商的节点，说明存在 DNS 泄漏。

### 修复方案

- **启用 TUN 模式（虚拟网卡）：** 让客户端接管所有系统级 UDP 53 端口的 DNS 流量。
- **配置加密 DNS（DoH / DoT）：** 在客户端或路由器中将上游 DNS 替换为 `https://dns.cloudflare.com/dns-query` 或 `https://dns.google/dns-query`。

## 什么是 WebRTC 暴露？

WebRTC 是浏览器用于实时音视频通信的技术。为了建立点对点连接，它可能会绕过浏览器的 HTTP/SOCKS5 代理设置，直接探测并上报本机真实的局域网或公网 IP。

### 防护建议

- 在 Chromium 内核浏览器中，可在设置或扩展程序中限制 WebRTC 仅使用代理接口。
- 在 Firefox 中，可在 `about:config` 中将 `media.peerconnection.enabled` 设为 `false`（注意：这会禁用网页语音/视频通话功能）。

定期进行基础的泄漏检测，是保障个人网络隐私的良好习惯。
