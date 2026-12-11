import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import { CatalogPage } from "./pages/CatalogPage"
import { HomePage } from "./pages/HomePage"
import { GameDetailsPage } from "./pages/GameDetailsPage"
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'

function App() {
  const [search, setSearch] = useState('')

  return (
    <BrowserRouter>
      <Navbar search={search} setSearch={setSearch} />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage search={search} />} />
        <Route path="/catalog/:id" element={<GameDetailsPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
