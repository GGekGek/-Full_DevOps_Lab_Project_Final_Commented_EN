import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Header from './components/Header'
import CompaniesPage from './pages/CompaniesPage'
import StudentsPage from './pages/StudentsPage'
import OffersPage from './pages/OffersPage'

function App() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch('/api')
      .then((res) => res.json())
      .then((data) => setMessage(data.message || JSON.stringify(data)))
  }, [])

  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
        <Link to="/">Home</Link>
        <Link to="/greeting">Greeting</Link>
        <Link to="/companies">Companies</Link>
        <Link to="/students">Students</Link>
        <Link to="/offers">Offers</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Header />} />
        <Route path="/greeting" element={<p>{message}</p>} />
        <Route path="/companies" element={<CompaniesPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/offers" element={<OffersPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
