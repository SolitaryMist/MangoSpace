"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Maximize2,
  RotateCcw,
  Gamepad2,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import type { MangoGame } from "@/data/games";
import { MangoLogo } from "./MangoLogo";
import { GitHubIcon } from "./GitHubIcon";

interface ArcadePlayerProps {
  game: MangoGame;
  otherGames: MangoGame[];
}

export function ArcadePlayer({ game, otherGames }: ArcadePlayerProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [game.slug]);

  const handleRestart = () => {
    setIsLoaded(false);
    setReloadKey((prev) => prev + 1);
  };

  const handleFullscreen = async () => {
    const el = stageRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await el.requestFullscreen();
      }
    } catch {
      // Fallback: open game directly in a new tab if fullscreen is blocked
      window.open(game.playUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleIframeLoad = () => {
    setIsLoaded(true);
    try {
      iframeRef.current?.contentWindow?.focus();
    } catch {
      // Ignore focus restriction
    }
  };

  return (
    <div className="arcade-page">
      <header className="arcade-topbar">
        <div className="container arcade-topbar-inner">
          <div className="arcade-left">
            <Link href="/" className="btn btn-cream btn-sm" id="arcade-back-home">
              <ArrowLeft size={16} strokeWidth={2.4} />
              <span>返回游乐场</span>
            </Link>

            <div className="arcade-title-group">
              <h1 className="arcade-game-title">{game.title}</h1>
              <span className="arcade-game-badge">{game.orderLabel}</span>
            </div>
          </div>

          <div className="arcade-controls-bar">
            <button
              type="button"
              onClick={handleRestart}
              className="btn btn-cream btn-sm"
              id="arcade-restart-btn"
            >
              <RotateCcw size={15} strokeWidth={2.3} />
              <span>重新开始</span>
            </button>
            <button
              type="button"
              onClick={handleFullscreen}
              className="btn btn-mango btn-sm"
              id="arcade-fullscreen-btn"
            >
              <Maximize2 size={15} strokeWidth={2.3} />
              <span>全屏游玩</span>
            </button>
            <a
              href={game.playUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-cream btn-sm"
              id="arcade-newtab-btn"
              title="在新标签页独立打开"
            >
              <ExternalLink size={15} strokeWidth={2.2} />
              <span>独立窗口</span>
            </a>
            <a
              href={game.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-cream btn-sm"
              id="arcade-github-btn"
            >
              <GitHubIcon size={15} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </header>

      <main className="container arcade-stage-section">
        <div ref={stageRef} className="arcade-frame-shell" id="arcade-stage">
          <div
            className={`arcade-loading-overlay ${isLoaded ? "is-hidden" : ""}`}
            aria-hidden={isLoaded}
          >
            <div className="mango-bounce">
              <MangoLogo size={64} />
            </div>
            <p className="arcade-loading-text">正在打开《{game.title}》的奇妙世界…</p>
          </div>

          <iframe
            key={reloadKey}
            ref={iframeRef}
            src={game.playUrl}
            title={`${game.title} - MangoSpace 在线试玩`}
            className="arcade-iframe"
            allow="fullscreen; pointer-lock"
            onLoad={handleIframeLoad}
          />
        </div>

        <div className="arcade-tip-strip">
          <span>
            💡 <strong>小贴士：</strong>点击游戏画面任意位置即可开始键盘操控；按右上角「全屏游玩」体验更沉浸！
          </span>
          <span>{game.genre}</span>
        </div>

        <section className="arcade-info-grid" aria-label="游戏介绍与操作指南">
          <div className="info-panel">
            <h2 className="info-panel-title">
              <Gamepad2 size={22} color="#E25D36" />
              <span>操作指南</span>
            </h2>
            <div className="controls-list">
              {game.controls.map((ctrl) => (
                <div key={ctrl.keys} className="control-row">
                  <span className="control-kbd">{ctrl.keys}</span>
                  <span className="control-action">{ctrl.action}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="info-panel">
            <h2 className="info-panel-title">
              <Sparkles size={22} color="#F29400" />
              <span>作品亮点</span>
            </h2>
            <ul className="highlights-list">
              {game.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {otherGames.length > 0 && (
          <section className="other-games-bar" aria-label="去玩 Mango 的其他作品">
            {otherGames.map((other) => (
              <div key={other.slug} className="other-game-preview">
                <img
                  src={other.coverImage}
                  alt={other.title}
                  className="other-game-thumb"
                />
                <div>
                  <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#987A66" }}>
                    换个世界继续玩 · {other.orderLabel}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.25rem",
                      color: "var(--ink-cocoa)",
                    }}
                  >
                    {other.title}
                  </div>
                </div>
              </div>
            ))}
            <Link
              href={`/play/${otherGames[0].slug}`}
              className="btn btn-tangerine"
              id="arcade-next-game-btn"
            >
              去玩《{otherGames[0].title}》
            </Link>
          </section>
        )}
      </main>
    </div>
  );
}
