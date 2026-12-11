import { BrowserRouter, Routes, Route} from 'react-router-dom'
import './App.css'
import { CatalogPage } from "./pages/CatalogPage"
import { HomePage } from "./pages/HomePage"
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'

function App() {
 
  return (
    <div>
      <BrowserRouter>
          <Navbar/>
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path="/catalog" element={<CatalogPage />} />
        </Routes>
          <Footer/>
      </BrowserRouter>
    </div>
  )
}

export default App
