import { GameCard } from "../components/GameCard"

type CatalogPageProps = {
  search: string
}

export function CatalogPage({ search }: CatalogPageProps) {
  return (
    <div>
      <h2 className="catalog-game">Каталог игр</h2>
      <GameCard search={search} />
    </div>
  )
}
