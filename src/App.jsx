
import { Route, Routes } from 'react-router-dom'
import { NavBar } from './components/NavBar/NavBar'
import { Pokes } from './pages/Products'
import { PokeDetail } from './pages/PokeInfo'
import './App.css'

function App() {
  

  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<h1>Bienvenido</h1>} />
        <Route path="/pokemon" element={<Pokes />} />
        <Route path="/pokemon/:id" element={<PokeDetail />} />
      </Routes>
    </>
  )
}

export default App
