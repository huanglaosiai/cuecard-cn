# CueCard 个人简体中文版

这份分支只增加简体中文资源和个人侧载配置，提词、语音跟读、画中画和相机相关代码保持上游实现。个人版使用独立 Bundle ID：

```text
com.cuecard.personal.zh
```

它可以和 App Store 版并存。个人版首次启动是空白数据，不会迁移 App Store 版稿件或设置。

## 构建

Windows 电脑不带 Xcode，因此通过 GitHub Actions 构建设备版未签名 IPA：

1. 将此仓库推送到自己的 GitHub 仓库。
2. 打开 Actions → `Build Personal iOS IPA` → `Run workflow`。
3. 等待 `cuecard-personal-ios` artifact 完成，下载其中的 `CueCard-Personal-unsigned.ipa` 和 `SHA256SUMS.txt`。

工作流不需要 Firebase 密钥。个人构建不启用 Analytics/Crashlytics；核心功能不依赖这些服务。公开仓库的标准 GitHub-hosted runner 使用 GitHub Actions 免费额度，私有仓库要留意账户额度和超额设置。

## 首次安装

推荐使用官方 SideStore/iLoader 路线：

1. Windows 安装 Apple 官方 iTunes（或 Apple Devices）和官方 [iLoader](https://github.com/nab138/iloader/releases)。
2. iPhone 连接 Windows，信任电脑，在 iLoader 中登录自己的 Apple 账户并安装 SideStore。
3. 在 iPhone 上信任开发者并打开“开发者模式”；安装并连接 [LocalDevVPN](https://docs.sidestore.io/docs/installation/prerequisites)。
4. 在 SideStore 的 My Apps 中先刷新 SideStore，再导入 `CueCard-Personal-unsigned.ipa`。
5. 保持 App Store 版 CueCard 不动；个人版会以独立图标和独立数据空间安装。

SideStore 官方说明仍将其标为 public beta；免费账户每次签名通常只有 7 天，并受同时安装数量和每周 App ID 数量限制。SideStore 会尝试后台刷新，但不能保证每次成功。安装、更新或刷新时通常需要 Wi‑Fi 和 LocalDevVPN。若当前 SideStore 版本无法登录，先查看其官方发布页的修复版本；不要使用来路不明的重打包 IPA。

备用方案是 [AltStore Classic + AltServer](https://faq.altstore.io/altstore-classic/altserver)。它需要 Windows 上的 AltServer 在后台运行，并与 iPhone 处于同一 Wi‑Fi 或通过 USB 连接，适合 SideStore 刷新失败时恢复。

## 后续更新

始终使用同一个 Bundle ID `com.cuecard.personal.zh` 更新 IPA。不要先删除个人版，否则会删除它的本地稿件；本阶段个人版从空白开始，但后续建议定期使用 CueCard 自带的 TextPack 导出备份。更新前在 SideStore 中直接替换或更新现有个人版，App Store 版不会受到影响。

如果免费签名已过期，使用相同 Apple 账户重新刷新或重新导入 IPA；必要时先恢复 SideStore，再导入 CueCard 个人版。Apple 免费个人团队的 App ID、设备和配置文件均有 7 天限制，长期完全无人值守不可保证。

## 本地化维护

四个 `.xcstrings` 目录都包含 `zh-Hans`：主应用、权限提示、Widget 和 Apple Watch。翻译校验可在仓库根目录运行：

```powershell
node tools/validate-xcstrings.cjs
```

该检查会验证缺失资源、复数结构和格式占位符。`tools/translation-cache.json` 只保存公开界面文本的翻译缓存，不包含 Apple 账户、Firebase 密钥或个人稿件。
