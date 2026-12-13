import Link from "next/link";
import { Play } from "lucide-react";
import type { MangoGame } from "@/data/games";
import { GitHubIcon } from "./GitHubIcon";

interface GameCardProps {
  game: MangoGame;
}

export function GameCard({ game }: GameCardProps) {
  return (
    <article className="game-card" id={`game-card-${game.slug}`}>
      <Link
        href={`/play/${game.slug}`}
        className="game-cover-link"
        aria-label={`进入游玩 ${game.title}`}
      >
        <img
          src={game.coverImage}
          alt={`${game.title} 封面插画`}
          className="game-cover-img"
        />
        <span className="game-order-badge">{game.orderLabel}</span>
        <span className="game-mode-badge">{game.viewMode}</span>
      </Link>

      <div className="game-body">
        <div>
          <div className="game-title-row">
            <h3 className="game-title">{game.title}</h3>
            <span className="game-en-title">{game.englishTitle}</span>
          </div>
          <p className="game-subtitle">{game.subtitle}</p>
        </div>

        <p className="game-desc">{game.description}</p>

        <div className="game-mango-quote">
          <strong>Mango 的小想法：</strong>“{game.mangoNote}”
        </div>

        <div className="game-tags" aria-label="作品特色标签">
          {game.tags.map((tag) => (
            <span key={tag} className="game-tag">
              #{tag}
            </span>
          ))}
        </div>

        <div className="game-actions">
          <Link
            href={`/play/${game.slug}`}
            className="btn btn-tangerine btn-play-main"
            id={`play-btn-${game.slug}`}
          >
            <Play size={18} fill="currentColor" strokeWidth={2} />
            <span>立即开玩</span>
          </Link>
          <a
            href={game.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-cream"
            id={`repo-btn-${game.slug}`}
          >
            <GitHubIcon size={17} />
            <span>源码</span>
          </a>
        </div>
      </div>
    </article>
  );
}
