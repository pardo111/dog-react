import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { RandomDog } from './pages/RandomDog.jsx'
import { DogBreeds } from './pages/DogBreeds.jsx'
import { Home } from './pages/Home.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/random" element={<RandomDog />} />
        <Route path="/breeds" element={<DogBreeds />} />
        <Route path="/" element={<Home />} />

      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
