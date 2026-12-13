import Link from "next/link";
import { GitHubIcon } from "./GitHubIcon";
import { MangoLogo } from "./MangoLogo";
import { RandomPlayButton } from "./RandomPlayButton";

export function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar-pill" aria-label="主导航">
        <Link href="/" className="brand-link" id="nav-brand-home">
          <MangoLogo size={42} />
          <span className="brand-text">
            <span className="brand-title">MangoSpace</span>
            <span className="brand-sub">芒果的奇妙 AI 游戏屋</span>
          </span>
        </Link>

        <div className="nav-links">
          <a href="#games" className="nav-link" id="nav-link-games">
            作品展厅
          </a>
          <a href="#story" className="nav-link" id="nav-link-story">
            创作手记
          </a>
          <a
            href="https://github.com/SolitaryMist/MangoSpace"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
            id="nav-link-github"
          >
            GitHub
          </a>
        </div>

        <div className="nav-actions">
          <RandomPlayButton
            id="nav-random-play"
            label="随机开玩"
            className="btn btn-mango btn-sm"
          />
          <a
            href="https://github.com/SolitaryMist"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-cream btn-sm"
            aria-label="访问 GitHub 主页"
            id="nav-github-icon"
          >
            <GitHubIcon size={16} />
          </a>
        </div>
      </nav>
    </header>
  );
}
