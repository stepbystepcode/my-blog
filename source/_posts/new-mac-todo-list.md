---
title: Mac新机器配置清单
date: 2024-08-04 21:44:55
tags:
  - mac
  - 开发环境
categories:
  - 开发环境
excerpt: "给新 Mac 装软件总怕漏掉什么？这份程序员自用清单按场景从终端、IDE、浏览器一路排到效率工具和系统微调，照着配省心不少。"
description: "给新 Mac 装软件总怕漏掉什么？这份程序员自用清单按场景从终端、IDE、浏览器一路排到效率工具和系统微调，照着配省心不少。"
---
作为一个程序员，我来分享一下我的装机经历。

# 网络工具
# 原神，启动！
安装原神并启动（上网助手），这个不细说。
zerotier（局域网内网穿透）
proxyman（抓包）

# homebrew
[官网](https://brew.sh/)
Mac所有软件之母，重要性不言而喻。
安装homebrew包管理器
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

使用brew安装htop(进程管理器)、git(版本控制软件)、nvm（nodejs版本控制）、ffmpeg（音视频处理工具）、neofetch（系统信息查看工具）、eza（ls替代品）、neovim（代码编辑器）、fzf（搜索工具）、ranger（vim模式的文件资源管理器）、miniforge（python虚拟环境控制，配合mamba使用）
```bash
brew install htop nvm ffmepg neofetch exa neovim fzf ranger
```
# IDE
## Jetbrains 全家桶
[官网](https://www.jetbrains.com/)

安装jetbrains全家桶（toolbox、pycharm、idea、clion、datagrip、webstorm、android studio）
## vscode
[官网](https://code.visualstudio.com/)
Vscode-insiders（IDE）
## Xcode
Xcode（IOS开发）(App Store下载)

[官网](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
WeChat Devtools（微信小程序开发）
[官网](https://typora.io/)
Typora（markdown书写）
Microsoft Office 365三件套(App Store下载)

# 终端工具
## termius
[官网](https://termius.com/)
安装Termius（ssh连接工具）

## iterm2
[官网](https://iterm2.com/)
安装iterm2，并安装zsh、oh-my-zsh、.zshrc配置与iterm2的快捷键，字体字号主题等配置


# 音视频
[官网](https://obsproject.com/download)
OBS（录屏、直播串流工具）
INNA（视频播放器）(App Store下载)
剪映专业版、Pr、Ps、Ae、Me、Au、Ai、达芬奇（音视频创作）
NetEaseMusic（网易云音乐）
Bilibili（看视频）

# 通讯
WeChat
QQ
Telegram
WeCom
Feishu
TencentMeeting

# 浏览器 & 下载工具

Motrix多线程下载工具
Arc，mac最好用的浏览器(强烈推荐)
BaiduNetDisk
Firefox
Chrome

# 效率工具
Floder Peek（标题栏文件夹快捷方式）
Logitech G HUB罗技鼠标键盘宏管理软件
KeyboradHolder（键盘输入法默认切换工具）
Snipaste（截图贴图）
Raycast，并下载插件，配置快捷键

# 其他工具
Bitwarden（密码管理）
Android File Transfer（安卓手机文件管理）
Docker Desktop（容器管理）
Apifox、Postman（接口调试）
MongoDB Compass（MongoDB数据库管理）
Parallels Desktop（虚拟机）
Todesk、向日葵（远程控制）

# 其他设置
## 关闭鼠标自然滚动
Settings -> Mouse -> Scroll direction: Natural
```bash
# do not open previous previewed files (e.g. PDFs) when opening a new one
defaults write com.apple.Preview ApplePersistenceIgnoreState YES

# show Library folder
chflags nohidden ~/Library

# show hidden files
defaults write com.apple.finder AppleShowAllFiles YES

# show path bar
defaults write com.apple.finder ShowPathbar -bool true
killall Finder;
```