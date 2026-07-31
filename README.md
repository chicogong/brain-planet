# 脑力星球（Brain Planet）

[kids.aimake.cc](https://kids.aimake.cc) 是一个免费、免登录、无广告、支持离线使用的儿童益智小游戏集合。

## 当前产品

- 17 款独立小游戏，涵盖数字、逻辑、观察、反应、语言、音乐与情绪识别玩法。
- 自由探索模式和 14 关星际航线。
- 游戏记录、徽章与星光币只保存在当前浏览器。
- 家长页展示本机游戏启动次数和类型分布，不评估、诊断或承诺提升孩子的能力。
- 支持安装为 PWA；首次加载并缓存后可离线打开部分内容。

## 数据边界

`gameStats` 统计的是游戏开始次数，不是能力测评结果。产品文案不得使用百分位排名、注意力缺陷干预、全脑开发等没有测量依据或医疗含义的表述。

## 技术结构

- Next.js 16 / React 19 / Tailwind CSS 4
- Zustand + `localStorage` 本地记录
- Recharts 展示游戏类型分布
- Framer Motion 负责交互动效

## 本地开发与验证

```bash
npm install
npm run dev
npm run lint
npm run build
```

## 产品原则

No Ads · No Login · No Tracking · Local First · Privacy First
