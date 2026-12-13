import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MANGO_GAMES, getGameBySlug } from "@/data/games";
import { ArcadePlayer } from "@/components/ArcadePlayer";

interface PlayPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return MANGO_GAMES.map((game) => ({
    slug: game.slug,
  }));
}

export async function generateMetadata({ params }: PlayPageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    return {
      title: "找不到作品 · MangoSpace",
    };
  }

  return {
    title: `${game.title} (${game.englishTitle}) · MangoSpace 在线试玩`,
    description: game.description,
  };
}

export default async function PlayGamePage({ params }: PlayPageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    notFound();
  }

  const otherGames = MANGO_GAMES.filter((item) => item.slug !== game.slug);

  return <ArcadePlayer game={game} otherGames={otherGames} />;
}
