# VIGOHOME 营销站（未来住家）

基于 vigohomegroup.com 与 myvigohome.com 两家官网，重构出的第三个网站 —— **纯营销/获客导向**：让客户 1 分钟内发出询价，打通全部社媒 + 直播入口，并用**官网真实实拍图**展示工程案例与客户案例。

## 目录结构

```
D:\vigohome-marketing\
├── index.html      首页（真实展厅照片背景 + 工程案例 + 客户案例图墙）
├── products.html   产品页（真实 24 品类 + 实拍图，逐类询价）
├── projects.html   工程案例 & 客户案例专页（★ 本次新增）
├── quote.html      询价页（表单 → 自动生成 WhatsApp / 邮件）
├── live.html       直播 & 社媒中心
├── contact.html    联系页
├── styles.css      共享样式
├── config.js       ★ 唯一要改的配置（品牌/联系/社媒/直播/24品类/工程案例/客户案例）
├── script.js       交互脚本
└── assets/img/     57 张官网真实实拍图（7.2MB）
    ├── hero/       展厅夜景 + 展厅内景
    ├── projects/   9 张工程案例实拍
    ├── clients/    4 张客户见证 + 18 张国际买家到访
    └── products/   24 张品类实拍
```

## 怎么用

1. 双击 `index.html` 即可预览（无需服务器，图片已全部本地化）。
2. 上线前**只需改 `config.js` 一个文件**，全站自动同步。

## 本次新增：工程案例 + 客户案例（真实图片）

- **工程案例**（`config.js` 的 `projects`，9 个）：坦桑尼亚私宅、银海湾度假村王子山会所、银海湾度假村大门、酒店、会所/度假村、商业楼、医院、学校、现代别墅 —— 全部来自 vigohomegroup.com 的 `/uploads/projects/` 实拍图。
- **客户案例**（`clients`，4 个）：塞内加尔客户信任故事、沙特达曼 22m 莫比乌斯环地标、科威特项目访谈、俄罗斯客户十年信任 —— 来自官网视频海报。
- **买家图墙**（`buyers`，18 张）：国际买家到访展厅实拍，来自官网 `/assets/img/gallery/`。

## ⚠️ 上线前必须核对（config.js）

以下社媒/直播链接中，`verified: false` 的为「待核实」占位，请逐条验证替换：

| 平台 | 当前占位链接 | 状态 |
|------|-------------|------|
| WhatsApp / Instagram / Facebook | （见 config.js） | ✅ 已从官网确认 |
| YouTube / TikTok / LinkedIn / X / Pinterest | @vigohome 推测地址 | ⚠️ 待核实 |

> 官网实际只露出 Instagram 与 Facebook 两个社媒号，其余为按品牌名推测的默认地址。

## 联系方式（已从官网提取，真实可用）

邮箱 chenhuifang@vigohomegroup.com · 电话 +86 757 86163988 · WhatsApp +86 180 9816 3459 · 佛山市禅城区石湾季华四路

## 询价表单怎么工作

静态站无后端，表单提交后自动拼装询价内容，通过 `wa.me` 预填进 WhatsApp（或 `mailto:` 邮件）送达 —— 真实可用。

## 关于「WiX 工具」

WiX（wix.com）是云端 SaaS 建站器，站点存在 Wix 服务器、无法导出 HTML 存到 D 盘。本项目用纯静态 HTML/CSS/JS 实现，离线可开、随时改、可一键部署。
