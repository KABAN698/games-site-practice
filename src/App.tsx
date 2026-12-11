import { BrowserRouter, Routes, Route} from 'react-router-dom'
import './App.css'
import { CatalogPage } from "./pages/CatalogPage"
import { HomePage } from "./pages/HomePage"
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { GameDetailsPage } from './pages/GameDetailsPage'

function App() {
 
  return (
    <div>
      <BrowserRouter>
          <Navbar/>
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path='/catalog/:id' element={<GameDetailsPage />}/>
        </Routes>
          <Footer/>
      </BrowserRouter>
    </div>
  )
}

export default App
