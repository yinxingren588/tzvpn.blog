---
title: "Shadowsocks 从 RC4 到 AEAD-2022：加密演进与安全性解析"
description: "回顾 Shadowsocks 协议从早期流密码到 AEAD 及 2022 新规范的演进历程，了解为什么老旧加密方式已被淘汰。"
pubDate: 2026-12-11
category: "协议解析"
tags: ["Shadowsocks", "AEAD", "SS2022", "加密算法"]
featured: false
readingTime: "5 分钟"
---

作为历史最悠久的轻量级代理协议之一，**Shadowsocks（SS）** 至今仍被许多高速专线机场（如飞猫云、飞V、灵动云等）广泛采用。但它内部的加密算法已经历了数次重大安全迭代。

## 1. 为什么早期流密码（RC4 / CFB）被淘汰？

早期 Shadowsocks 使用 `aes-256-cfb`、`rc4-md5` 等流密码，虽然加密了载荷内容，但**缺少消息完整性校验（MAC）**。攻击者可以通过主动篡改密文数据包并观察服务端响应（Padding Oracle / 重放探测）来识别代理流量。

## 2. AEAD 加密时代的到来

为了解决完整性校验问题，Shadowsocks 引入了 **AEAD（带关联数据的认证加密）** 算法，主要包括：

- `aes-128-gcm` / `aes-256-gcm`（适合支持 AES-NI 硬件指令集的 x86/ARM 处理器，性能极高）
- `chacha20-ietf-poly1305`（适合无 AES 硬件加速的入门级路由器或老旧移动设备）

AEAD 为每个数据块附加了认证标签，任何字节篡改都会在解密阶段被直接丢弃。

## 3. Shadowsocks-2022（SIP022）的改进

尽管 AEAD 解决了数据完整性问题，但传统 SS 在**抗重放窗口**与**协议握手特征**上仍有优化空间。**Shadowsocks-2022**（如 `2022-blake3-aes-128-gcm`）进一步引入了：

- 基于时间戳的严格抗重放机制；
- 更规范的固定头部格式与会话密钥派生；
- 更强的多用户识别与抗主动探测能力。

## 使用建议

在客户端配置 Shadowsocks 时，请务必避开所有非 AEAD 的老旧算法，优先使用 **AEAD** 或 **SS-2022** 规范；在专线（IEPL/IPLC）环境下，AEAD 配合硬件加速能以极低 CPU 占用跑满千兆带宽。
