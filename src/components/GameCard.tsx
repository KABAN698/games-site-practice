import { games } from "../data/game"

export function GameCard() {
 
  return (
    <div>
        {games.map((game) => (
            <div key={game.id}>
                {game.title}
            </div>
        ))}
    </div>
  )
}


