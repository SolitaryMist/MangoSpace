import { Sparkles, ArrowDown, Compass } from "lucide-react";
import { MANGO_GAMES } from "@/data/games";
import { Navbar } from "@/components/Navbar";
import { GameCard } from "@/components/GameCard";
import { RandomPlayButton } from "@/components/RandomPlayButton";
import { MangoLogo } from "@/components/MangoLogo";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="hero-kicker">
                <Sparkles size={17} strokeWidth={2.4} />
                <span>MANGO × AI CREATIVE PLAYGROUND</span>
              </div>

              <h1 className="hero-title">
                欢迎来到芒果的
                <br />
                <span className="hero-title-accent">奇妙 AI 游戏屋</span>
              </h1>

              <p className="hero-desc">
                这里是小创作者 <strong>Mango</strong> 和 AI 伙伴一起天马行空、共同搭出来的小小游乐场！
                不用下载，点开卡片就能在浏览器里走进暖暖的三层三角屋，或者闯进星空下的 3D 古石迷宫。
              </p>

              <div className="hero-cta-row">
                <a href="#games" className="btn btn-mango btn-lg" id="hero-explore-btn">
                  <Compass size={19} strokeWidth={2.4} />
                  <span>逛逛作品展厅</span>
                  <ArrowDown size={17} strokeWidth={2.4} />
                </a>
                <RandomPlayButton
                  id="hero-random-btn"
                  label="随便挑一个玩"
                  className="btn btn-cream btn-lg"
                />
              </div>

              <div className="hero-stamps" aria-label="展厅概览">
                <div className="stamp-item">
                  <span className="stamp-num">{MANGO_GAMES.length}</span>
                  <span className="stamp-label">个原创小游戏</span>
                </div>
                <div className="stamp-item">
                  <span className="stamp-num">100%</span>
                  <span className="stamp-label">浏览器直接开玩</span>
                </div>
                <div className="stamp-item">
                  <span className="stamp-num">∞</span>
                  <span className="stamp-label">持续生长的脑洞</span>
                </div>
              </div>
            </div>

            <div className="hero-art-wrap">
              <div className="hero-art-card">
                <svg
                  className="sticker-float sticker-star-1"
                  width="44"
                  height="44"
                  viewBox="0 0 44 44"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M22 3L26.8 16.2L40 21L26.8 25.8L22 39L17.2 25.8L4 21L17.2 16.2L22 3Z"
                    fill="#FFD670"
                    stroke="#3D2618"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                </svg>

                <div className="hero-art-img-box">
                  <img
                    src="/images/mango-mascot.jpg"
                    alt="戴着抹茶绿贝雷帽、拿着魔法画笔的小芒果吉祥物插画"
                    className="hero-art-img"
                  />
                </div>

                <div className="hero-art-caption">
                  <span>🎨 小创作者 Mango 的灵感画板</span>
                  <span style={{ fontFamily: "var(--font-latin)", color: "#E25D36" }}>
                    EST. 2026
                  </span>
                </div>

                <svg
                  className="sticker-float sticker-sparkle-2"
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="20"
                    cy="20"
                    r="16"
                    fill="#FF8599"
                    stroke="#3D2618"
                    strokeWidth="2.4"
                  />
                  <path
                    d="M14 20.5L18.2 24.5L26.5 15.5"
                    stroke="#FFFDF9"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Games Gallery */}
        <section className="section-block" id="games">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Game Arcade</span>
              <h2 className="section-title">芒果的作品展厅</h2>
              <p className="section-subtitle">
                每一张卡片都是一扇传送门——选一个你喜欢的奇幻世界，立刻出发探险吧！
              </p>
            </div>

            <div className="games-grid">
              {MANGO_GAMES.map((game) => (
                <GameCard key={game.slug} game={game} />
              ))}
            </div>

            {/* Coming Soon Slot */}
            <div className="coming-soon-card" id="coming-soon-slot">
              <div className="coming-soon-left">
                <div className="coming-soon-icon">
                  <MangoLogo size={38} />
                </div>
                <div>
                  <h3 className="coming-soon-title">下一颗灵感芒果正在酝酿中…</h3>
                  <p className="coming-soon-text">
                    Mango 的新点子随时会发芽！下一次也许是太空甜品店、会说话的小动物森林，或者一场新的解谜大冒险。
                  </p>
                </div>
              </div>
              <span className="coming-soon-badge">NO. 03 · COMING SOON</span>
            </div>
          </div>
        </section>

        {/* Co-Creation Story Band */}
        <section className="story-band" id="story">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">How It&apos;s Made</span>
              <h2 className="section-title">一颗小脑洞，是怎么变成游戏的？</h2>
              <p className="section-subtitle">
                当孩子的想象力遇上 AI，每一个“要是有个这样的世界就好了”都能真的玩起来。
              </p>
            </div>

            <div className="story-steps">
              <article className="story-step-card">
                <span className="story-step-num step-color-1">01</span>
                <h3 className="story-step-title">画出天马行空的点子</h3>
                <p className="story-step-desc">
                  想要三层三角形屋顶的小房子、想在院子里养鸭子、想在星空迷宫里藏三枚圣印——所有故事都从 Mango 的奇思妙想开始。
                </p>
              </article>

              <article className="story-step-card">
                <span className="story-step-num step-color-2">02</span>
                <h3 className="story-step-title">和 AI 伙伴一起搭积木</h3>
                <p className="story-step-desc">
                  一边描述喜欢的颜色、房间和机关，一边和 AI 反复试玩、调整镜头与手感，把脑海里的画面一点点变成可以互动的代码。
                </p>
              </article>

              <article className="story-step-card">
                <span className="story-step-num step-color-3">03</span>
                <h3 className="story-step-title">住进 MangoSpace 分享快乐</h3>
                <p className="story-step-desc">
                  把每一份用心完成的小作品收藏进这间温暖的线上展厅，邀请爸爸妈妈、好朋友和每一位路过的旅人一起来玩！
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <MangoLogo size={34} />
            <p className="footer-note">
              <strong>MangoSpace</strong> · 由 Mango 的想象力与 AI 共同点亮 ✨
            </p>
          </div>

          <div className="footer-links">
            <a
              href="https://github.com/SolitaryMist/WarmHome"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              暖暖小屋 GitHub
            </a>
            <a
              href="https://github.com/SolitaryMist/StoneDomeMaze"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              石穹迷境 GitHub
            </a>
            <a
              href="https://github.com/SolitaryMist/MangoSpace"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              MangoSpace 仓库
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
