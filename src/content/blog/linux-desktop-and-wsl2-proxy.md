---
title: "Windows WSL2 与 Linux 桌面端代理网络打通指南"
description: "解决 Windows 下 WSL2 子系统无法连接宿主机代理端口的问题，对比传统 NAT 模式与 Mirrored 镜像网络模式。"
pubDate: 2026-11-24
category: "使用指南"
tags: ["WSL2", "Linux", "开发者网络", "TUN模式"]
featured: false
readingTime: "5 分钟"
---

在 Windows 11/10 上使用 **WSL2（Windows Subsystem for Linux）** 进行开发时，很多开发者发现宿主机已经开了代理，但 WSL2 终端里的 `curl`、`apt` 或 `git` 却依然连不上 `127.0.0.1:7890`。

## 为什么 `127.0.0.1` 在 WSL2 中不生效？

在默认的 NAT 网络模式下，WSL2 相当于一台拥有独立虚拟内网 IP 的虚拟机。WSL2 里的 `127.0.0.1` 指向的是 Linux 子系统自己，而不是 Windows 宿主机。

## 三种高效解决方法

### 方法一：开启 WSL2 镜像网络模式（Windows 11 推荐）

在 Windows 用户目录（`C:\Users\你的用户名\.wslconfig`）中新建或编辑配置：

```ini
[wsl2]
networkingMode=mirrored
dnsTunneling=true
autoProxy=true
```

保存后在 PowerShell 执行 `wsl --shutdown` 重启子系统。开启 `mirrored` 模式后，WSL2 与宿主机共享回环地址，直接就能访问 `127.0.0.1` 且自动同步系统代理！

### 方法二：在代理客户端开启 TUN 模式 + 允许局域网连接

如果在宿主机客户端中开启了 **TUN 虚拟网卡模式**，WSL2 的出站流量通常可直接由宿主机虚拟网卡接管（无需手动设环境变量）。

### 方法三：传统 NAT 模式动态获取宿主机 IP

```bash
HOST_IP=$(ip route show | grep -i default | awk '{ print $3}')
export http_proxy="http://${HOST_IP}:7890"
export https_proxy="http://${HOST_IP}:7890"
```

使用此方法时，记得在 Windows 代理客户端中勾选 **“允许局域网连接（Allow LAN）”**，并在防火墙放行对应端口。
