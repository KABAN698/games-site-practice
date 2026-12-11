import { Link } from "react-router-dom"
import { games } from "../data/game"

type GameCardProps = {
  search: string
}

export function GameCard({ search }: GameCardProps) {
  const filteredGamesSearch = games.filter((game) => {
    return game.title.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <div className="games-grid">
      {filteredGamesSearch.map((game) => (
        <div key={game.id} className="game-card">
          <img src={game.poster} alt={game.title} className="game-poster" />
          <h2 className="game-title">{game.title}</h2>
          <span className="game-year">{game.year}</span>
          <p className="game-description">{game.description}</p>
          <Link className="more-details-link" to={`/catalog/${game.id}`}>
            Подробнее
          </Link>
        </div>
      ))}
    </div>
  )
}
