import { Link } from 'react-router-dom'

type NavbarProps = {
  search: string
  setSearch: (value: string) => void
}

export function Navbar({ search, setSearch }: NavbarProps) {
  return (
    <nav className='navbar'>
      <Link className="nav-link" to="/">Главная страница</Link>
      <Link className="nav-link" to="/catalog">Каталог игр</Link>

      <input
        type="text"
        className="search-input"
        placeholder="Поиск игры..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </nav>
  )
}
