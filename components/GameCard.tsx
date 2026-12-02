import React from 'react'
import Link from "next/link"
import type { Game } from '@/data/games'
import FavoriteButton from './favoriteButton'


type props={
  game: Game;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export default function GameCard({game, isFavorite, onToggleFavorite}: props) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-line bg-card shadow-sm transition duration-200 hover:-translate-y-1 hover:border-violet-400/60 hover:bg-card-hover dark:shadow-none">
      <Link href={`/games/${game.id}`} className = "block overFlow-hidden">
      <div className={`flex h-24 items-center justufy-center bg-linear-to-br text-5xl transition duration-300 group-hover:scale-110 sm:h28 ${game.gradient}`}>
        {game.emoji}
      </div>
      </Link>


<div>
<Link href={`/games/${game.id}`}>
  {game.title}
</Link>

<div>
  <span>
{game.genre}.{game.rating.toFixed(1)}
  </span>
  <FavoriteButton active={isFavorite} onToggle={() => onToggleFavorite(game.id)} />
</div>

</div>
 
    </article>
  )
}
