import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'

import Accueil from './pages/Accueil.jsx'
import Chaine from './pages/Chaine.jsx'
import Jour from './pages/Jour.jsx'
import Duo from './pages/Duo.jsx'
import Lien from './pages/Lien.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/chaine" element={<Chaine />} />
        <Route path="/jour" element={<Jour />} />
        <Route path="/duo" element={<Duo />} />
        <Route path="/lien" element={<Lien />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
