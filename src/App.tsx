import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { DemoPage } from './pages/DemoPage'
import { HomePage } from './pages/HomePage'
import { RoomPage } from './pages/RoomPage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sala/:codigo" element={<RoomPage />} />
        <Route path="/demo" element={<DemoPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
