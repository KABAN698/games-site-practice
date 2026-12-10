import { Link } from 'react-router-dom'

export function Navbar() {
    return (
        <div>
            <nav className='navbar'>
                <Link className="nav-link" to="/">Главная страница</Link>
                <Link className="nav-link" to="/catalog">Каталог игр</Link>
            </nav>
        </div>
    )
}