export interface GameControl {
  keys: string;
  action: string;
}

export interface MangoGame {
  slug: string;
  orderLabel: string;
  title: string;
  englishTitle: string;
  subtitle: string;
  tagline: string;
  description: string;
  mangoNote: string;
  genre: string;
  viewMode: string;
  tags: string[];
  coverImage: string;
  playUrl: string;
  repoUrl: string;
  accentColor: string;
  accentSoft: string;
  highlights: string[];
  controls: GameControl[];
}

export const MANGO_GAMES: MangoGame[] = [
  {
    slug: "warm-home",
    orderLabel: "NO. 01",
    title: "暖暖小屋",
    englishTitle: "Warm Home",
    subtitle: "三层方屋三角顶 · 广阔草坪与两位好邻居",
    tagline: "住进阳光洒满的三层三角屋，和邻居一起在草坪上探险吧！",
    description:
      "一座可以自由探索与互动的三层三角形小房子！楼上有阁楼仓库与温馨卧室，楼下有客厅、沙发、电视与厨房。走出家门，左边是游乐场、露营大帐篷和可爱的鸭子池塘，右边住着青顶茶室的邻居小晴，还有住在同款三层小屋里的邻居小宇。",
    mangoNote:
      "我想有一座暖暖的三层小房子，屋顶是三角形的，院子里要有小鸭子池塘，还可以随时去邻居家串门、爬上烟囱看风景！",
    genre: "治愈探索 · 过家家沙盒",
    viewMode: "2D 横版镜头跟随",
    tags: ["自由探索", "三层小屋", "邻居互动", "治愈画风"],
    coverImage: "/images/cover-warm-home.jpg",
    playUrl: "/games/warm-home/index.html",
    repoUrl: "https://github.com/SolitaryMist/WarmHome",
    accentColor: "#D96B43",
    accentSoft: "#FFF0E5",
    highlights: [
      "三层可互动空间：阁楼仓库、温馨卧室、客厅与厨房任你逛",
      "户外小天地：游乐场、露营大帐篷与鸭子池塘等你打卡",
      "两位可爱邻居：去小晴的青顶茶室喝茶，或找小宇一起玩耍",
      "丝滑镜头跟随：支持键盘漫步、点击寻路，还可切换全景视角",
    ],
    controls: [
      { keys: "WASD / 方向键", action: "控制小人自由移动" },
      { keys: "鼠标点击", action: "点击画面任意位置自动走过去" },
      { keys: "E 键", action: "与家具、物品或邻居互动" },
      { keys: "右上角按钮", action: "切换全景视图 / 暂停游戏" },
    ],
  },
  {
    slug: "stone-dome-maze",
    orderLabel: "NO. 02",
    title: "石穹迷境",
    englishTitle: "Stone Dome Maze",
    subtitle: "第一人称 3D 立体迷宫密室逃脱",
    tagline: "仰望暮色星空，穿梭古石高墙，集齐三枚圣印走出神秘迷宫！",
    description:
      "一场充满奇思妙想的第一人称 3D 立体石穹迷宫大冒险！头顶是浪漫的暮色苍穹，脚下是古老的石砖回廊。迷宫的每一处死胡同里都藏着意想不到的奇物、密码卷轴与机关宝箱——集齐日轮、月纹、星辰三枚封印圣物，开启石穹大门成功逃脱！",
    mangoNote:
      "这次我想做一个真的可以走进里面看的 3D 迷宫！抬头能看到天空，拐角里藏着小秘密和宝箱，找到太阳、月亮和星星就可以通关！",
    genre: "3D 冒险 · 密室解谜",
    viewMode: "第一人称 3D 探索",
    tags: ["3D 立体视角", "迷宫解谜", "收集三圣印", "双难度挑战"],
    coverImage: "/images/cover-stone-dome-maze.jpg",
    playUrl: "/games/stone-dome-maze/index.html",
    repoUrl: "https://github.com/SolitaryMist/StoneDomeMaze",
    accentColor: "#D48C2E",
    accentSoft: "#FFF6E0",
    highlights: [
      "沉浸式 3D 场景：Three.js 打造古石高墙、暖光灯笼与暮色苍穹",
      "惊喜死胡同探索：每条岔路都可能藏有奇物、密码卷轴与机关宝箱",
      "收集三枚圣印：集齐日轮、月纹、星辰圣印解锁最终石穹大门",
      "双规模难度：提供标准迷宫 (7×7) 与深层迷宫 (9×9) 自由挑战",
    ],
    controls: [
      { keys: "WASD", action: "在 3D 迷宫中前后左右移动" },
      { keys: "方向键 / 鼠标拖动", action: "自由转动视角环顾四周" },
      { keys: "E 键 / 鼠标左键", action: "调查奇物、打开宝箱与拾取圣印" },
      { keys: "P 键", action: "暂停游戏或查看状态" },
    ],
  },
];

export function getGameBySlug(slug: string): MangoGame | undefined {
  return MANGO_GAMES.find((game) => game.slug === slug);
}
