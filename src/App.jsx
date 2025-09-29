import './App.css'
import { Routes, Route } from 'react-router-dom'
import TempoPage from './pages/TempoPage'

function App() {

  return (
    <Routes>
      <Route path="/" element={<TempoPage />} />
    </Routes>
  )
}

export default App
