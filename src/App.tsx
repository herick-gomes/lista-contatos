import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { LanguageProvider } from './i18n'
import Home from './pages/Home'
import Cadastro from './pages/Cadastro'

function App() {
  return (
    <LanguageProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/novo" element={<Cadastro />} />
      </Routes>
    </BrowserRouter>
    </LanguageProvider>
  )
}

export default App