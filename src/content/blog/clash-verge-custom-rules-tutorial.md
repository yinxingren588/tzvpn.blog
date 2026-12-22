---
title: "Clash 分流规则编写实战：RULE-SET、DOMAIN-SUFFIX 与 GEOIP 详解"
description: "手把手教你读懂并定制 Clash/Mihomo 分流规则，实现国内直连不卡顿、特定 AI 与流媒体精准走指定地区节点。"
pubDate: 2026-12-05
category: "使用指南"
tags: ["Clash", "分流规则", "YAML", "Mihomo"]
featured: false
readingTime: "6 分钟"
---

很多用户直接使用机场下发的默认规则时，常会遇到“某个国内小众网站误走了代理导致变慢”或“某个新出的 AI 工具误走了直连打不开”的问题。学会几条核心规则语法，就能自己精准微调。

## 1. 规则匹配原则：从上到下，命中即停

Clash 规则引擎会按照 `rules:` 列表**从第一行往下依次匹配**，只要命中某一条规则就会立即停止并执行对应策略。因此，**自定义补充规则一定要放在通用规则（如 `GEOIP,CN` 和 `MATCH`）的最上方**！

## 2. 最常用的 5 种规则类型

```yaml
rules:
  # 1. 精确域名匹配（最高优先级）
  - DOMAIN,api.openai.com,AI节点组

  # 2. 域名后缀匹配（最常用，覆盖所有子域名）
  - DOMAIN-SUFFIX,anthropic.com,AI节点组
  - DOMAIN-SUFFIX,bilibili.com,DIRECT

  # 3. 域名关键词匹配（谨慎使用，避免误伤）
  - DOMAIN-KEYWORD,github,代理节点组

  # 4. 引用外部规则集（Mihomo / Clash Meta 推荐）
  - RULE-SET,steam_cn,DIRECT

  # 5. 兜底规则（必须放在最后一行）
  - GEOIP,CN,DIRECT
  - MATCH,代理节点组
```

## 3. 避坑小技巧

- **避免在 `GEOIP,CN` 前触发不必要 DNS 解析**：如果仅通过域名即可判断归属（如 `DOMAIN-SUFFIX`），尽量用域名规则处理，或者在 `GEOIP,CN` 中加上 `no-resolve` 参数（`GEOIP,CN,DIRECT,no-resolve`），可以显著减少国内网页的首屏解析延迟。
- **善用 `REJECT` 屏蔽已知追踪域名**：将常见广告/遥测规则集指向 `REJECT`，能进一步提升浏览清爽度。
