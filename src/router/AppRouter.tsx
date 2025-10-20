import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import LandingPage from '../pages/LandingPage'
import Products from '../pages/Products'
export default function AppRouter() {
  return (
    <Router>
      <div className='mt-18 p-2'>
        <Routes>
            <Route path="/" element={<LandingPage/>} />
            <Route path="/products" element={<Products/>} />
        </Routes>
      </div>
    </Router>
  )
}
