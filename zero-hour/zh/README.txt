零时协议 ZERO HOUR · HTML5 通用发行包（IAA 纯广告合规版）
==========================================================

这个包可直接上传到以下 HTML5 游戏平台：
- itch.io（HTML5 游戏，zip 上传，勾选 "This file will be played in the browser"）
- CrazyGames / Newgrounds / Game Jolt / Lumio 创作中心
- B站 Toy / 小红书小工具 / 小黑盒工坊 / TapTap 小游戏（国内免软著快审通道）

特性：
- 完全离线运行，无外部 CDN，无后端依赖，无充值/内购/第三方收款代码
- 全部角色、武器、皮肤、永久装备用免费游戏内 CR 信用点解锁升级
- 死亡每局可看激励视频免费复活 1 次（平台可注入广告 SDK：window.ZH_REWARD_AD = cb => {...}）
- 含隐私政策页 privacy.html（可公开访问，用于提交审核）

上传要求：
- itch.io：把整个目录压缩为 zip（index.html 必须在压缩包根目录），游戏页面勾选 HTML5，
  封面用 store/promo_1280x720.png，简介用 store/promo_copy.json 的英文文案。
- 国内平台：若需要挂在指定路径，确保 index.html、src/、vendor/ 三者相对路径不变。
- 广告接入：需要真实激励视频收益时，在各平台开发者后台创建广告位，
  并在 index.html 的 ZH_IAA_MODE 脚本后注入对应平台的广告 SDK 与 ZH_REWARD_AD 回调。

在线试玩地址（部署后填入平台表单）：
见交付说明中的 zero-hour-html5 链接。
