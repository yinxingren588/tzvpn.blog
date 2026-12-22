---
title: "DoH、DoT 与 ECH 加密握手：全面提升日常上网的抗嗅探能力"
description: "传统明文 DNS 与 TLS SNI 极易暴露访问记录。了解 DoH/DoT 加密域名解析与 ECH 技术的原理及开启方法。"
pubDate: 2026-12-14
category: "隐私安全"
tags: ["DoH", "DoT", "ECH", "TLS加密", "隐私安全"]
featured: false
readingTime: "5 分钟"
---

即使网站本身使用了 HTTPS 加密，你的浏览器在建立连接前的两个步骤——**DNS 域名解析** 和 **TLS 握手时的 SNI 字段**——在传统网络下依然是明文传输的。

## 1. 为什么明文 DNS 不安全？

当你输入一个网址时，系统需要向 DNS 服务器询问该域名对应的 IP。传统的 UDP 53 端口 DNS 查询没有任何加密，本地网络中的任何中间设备都能看到你正在访问哪个域名。

### 解决方案：DoH 与 DoT

- **DoH（DNS over HTTPS）**：将 DNS 查询封装在标准 HTTPS（443 端口）加密流量中，混入正常网页流量里，极难被识别或劫持。常用公共地址：`https://dns.cloudflare.com/dns-query`。
- **DoT（DNS over TLS）**：使用独立的 853 端口进行 TLS 加密传输，适合在路由器或 Android 系统“私人 DNS”中直接配置（如 `1dot1dot1dot1.cloudflare-dns.com`）。

## 2. 什么是 ECH（Encrypted Client Hello）？

在 HTTPS 建立连接的 `ClientHello` 阶段，浏览器通常会明文发送你想要访问的域名（即 **SNI**）。**ECH** 技术允许客户端把真实的 SNI 信息也加密起来，使中间链路只能看到外层代理或 CDN 的通用域名，从而大幅提升隐私性。

## 3. 日常配置建议

1. 在 Chrome / Edge / Firefox 浏览器设置中开启 **“使用安全 DNS（DoH）”**。
2. 在代理客户端中开启 **TUN 模式** 与 **Fake-IP / Redir-Host** 配合加密上游 DNS，防止本地运营商劫持解析结果。
3. 定期配合 `ipleak.net` 复查是否存在 DNS 或 WebRTC 泄漏。
