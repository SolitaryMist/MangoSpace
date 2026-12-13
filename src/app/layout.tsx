import type { Metadata } from "next";
import { Fredoka, Noto_Sans_SC, ZCOOL_KuaiLe } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const zcoolKuaiLe = ZCOOL_KuaiLe({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-zcool",
  display: "swap",
});

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MangoSpace · 芒果的奇妙 AI 游戏游乐场",
  description:
    "欢迎来到 MangoSpace！这里收藏了小创作者 Mango 和 AI 一起构思、一起搭建的原创小游戏：《暖暖小屋》与《石穹迷境》，打开浏览器就能直接开玩！",
  keywords: ["MangoSpace", "Mango", "AI 游戏", "暖暖小屋", "石穹迷境", "独立小游戏"],
  openGraph: {
    title: "MangoSpace · 芒果的奇妙 AI 游戏游乐场",
    description:
      "小创作者 Mango 和 AI 共创的原创网页游戏展厅，即点即玩《暖暖小屋》与《石穹迷境》。",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${fredoka.variable} ${zcoolKuaiLe.variable} ${notoSansSC.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
