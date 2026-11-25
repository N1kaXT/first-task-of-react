import GameExplorer from "@/components/GameExplorer";
import { games } from "@/data/games";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
     <header className="mb-10 text-center">
      <span className="mb-4 inline-block rounded-full bg-teal500/15 px-3 py-1 text-teal-700 dark:text-teal-300">
      Server Components
      </span>
      <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">Game</h1>
      <p className="mt-3 text-muted">
       {games.length} თამაში ერთ ადგილას. მოძებნე, გაფილტრე და შეინახე ფავორიტები.</p>
     </header>


     <GameExplorer games={games} />
    </div>
  );
}
