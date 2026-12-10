import { Link } from 'react-router-dom'

export function Navbar() {
    return (
        <div>
            <nav>
                <Link to="/">Главная страница</Link>
                <Link to="/catalog">Каталог игр</Link>
            </nav>
        </div>
    )
}