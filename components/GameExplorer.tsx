"use client"

import { useMemo, useState } from "react";
import type { Game } from "@/data/games";
import {useLocalStorage} from "@/hooks/useLocalStorage";
import GameCard from "@/components/GameCard";

type sortBy = "rating" | "title"

export default function GameExplorer() {
    const [query, setQuery] = useState("");
    const [genre, setGenre] = useState("all");
    const [sortBy, setSortBy] = useState("rating");
    const [onlyFavorites, setOnlyFavorites] = useState(false);

const [favorites, setFavorites] = useLocalStorage<number[]>("gamehub:favorites", []);


  return (
    <div>
        
    </div>
  )
}
