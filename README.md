# 🥭 MangoSpace · 芒果的奇妙 AI 游戏游乐场

一个用 **Next.js (App Router)** 打造的温暖可爱风个人游戏展厅，专门用来承载小创作者 **Mango** 和 AI 一起构思、一起搭建的原创网页小游戏。

## 当前收录作品

1. **暖暖小屋 (`WarmHome`)** — 三层方屋三角顶 · 广阔草坪与两位好邻居
   - 源码仓库：[SolitaryMist/WarmHome](https://github.com/SolitaryMist/WarmHome)
   - 在线游玩路径：`/play/warm-home`
2. **石穹迷境 (`StoneDomeMaze`)** — 第一人称 3D 立体迷宫密室逃脱
   - 源码仓库：[SolitaryMist/StoneDomeMaze](https://github.com/SolitaryMist/StoneDomeMaze)
   - 在线游玩路径：`/play/stone-dome-maze`

两个作品已打包为纯静态前端资源并内置在 `public/games/` 中，无需额外部署后端即可在站点内 **即点即玩、支持全屏与一键重开**。

## 本地运行

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 即可预览。

## 同步更新或添加新作品

- **同步最新游戏代码**：当 `WarmHome` 或 `StoneDomeMaze` 有新提交时，运行：
  ```bash
  npm run sync-games
  ```
- **添加 Mango 的第 3 个作品**：
  1. 在 `src/data/games.ts` 中新增一条作品配置；
  2. 将新作品的静态构建产物放到 `public/games/<slug>/`（或在 `scripts/sync-games.mjs` 中新增仓库）；
  3. 推送到 GitHub，Vercel 会自动重新部署！

## 部署到 Vercel

1. 访问 [vercel.com/new](https://vercel.com/new) 并使用 GitHub 登录；
2. 选择 `SolitaryMist/MangoSpace` 仓库；
3. Framework Preset 会自动识别为 **Next.js**，无需额外环境变量；
4. 点击 **Deploy**，约 1 分钟即可获得可分享的线上访问链接。
