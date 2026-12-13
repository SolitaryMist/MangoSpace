"use client";

import { useRouter } from "next/navigation";
import { Shuffle } from "lucide-react";
import { MANGO_GAMES } from "@/data/games";

interface RandomPlayButtonProps {
  label?: string;
  className?: string;
  id?: string;
}

export function RandomPlayButton({
  label = "随便玩一个",
  className = "btn btn-cream",
  id = "btn-random-play",
}: RandomPlayButtonProps) {
  const router = useRouter();

  const handleRandomPlay = () => {
    const pick = MANGO_GAMES[Math.floor(Math.random() * MANGO_GAMES.length)];
    router.push(`/play/${pick.slug}`);
  };

  return (
    <button
      id={id}
      type="button"
      onClick={handleRandomPlay}
      className={className}
    >
      <Shuffle size={17} strokeWidth={2.4} />
      <span>{label}</span>
    </button>
  );
}
