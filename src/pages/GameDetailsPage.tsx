import { useParams, Link } from "react-router-dom";
import { games } from "../data/game";

export function GameDetailsPage() {
  const { id } = useParams();
  const game = games.find((item) => item.id === Number(id));

  if (!game) {
    return (
      <div className="game-details">
        <h2>Игра не найдена</h2>
        <Link to="/catalog" className="btn-primary">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="game-details">
      <Link to="/catalog" className="back-link">
            Назад в каталог
      </Link>

      <div className="game-details-content">
        <img
          src={game.poster}
          alt={game.title}
          className="game-details-poster"
        />

        <div className="game-details-info">
          <h1 className="game-details-title">{game.title}</h1>
          <span className="game-year">{game.year}</span>
          <p className="game-details-description">{game.description}</p>
        </div>
      </div>
    </div>
  );
}
