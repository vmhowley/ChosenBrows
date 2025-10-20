
import './App.css'
import AppRouter from './router/AppRouter'
import NavBar from './components/navigation/NavBar'
import { CartProvider } from './context/CartContext'
function App() {

  return (
    <>
    <CartProvider>
      <NavBar />
      <AppRouter />
      </CartProvider>
    </>
  )
}

export default App
