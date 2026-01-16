import './App.css'
import { AuthProvider } from './context/AuthProvider'
import { CartProvider, useCart } from './context/CartContext'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import { Button } from './components/ui/button'
import { ShoppingCart } from 'lucide-react'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import PrivateRoute from './lib/PrivateRoute'
import { ThemeToggle } from './components/ThemeToggle'

function Header() {
  const { token, logout } = useAuth()
  const { totalItems } = useCart();

  return (
    <div className="w-full flex justify-center gap-4 p-4 border-b mb-4 relative items-center">
      <div className="absolute right-4 top-4 flex items-center gap-2">
        {token && (
          <Button asChild variant="outline" size="icon" className="relative">
            <Link to="/cart">
              <ShoppingCart className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </Button>
        )}
        <ThemeToggle />
      </div>
      <Button asChild variant="outline">
        <Link to="/">Home</Link>
      </Button>
      <Button asChild variant="outline">
        <Link to="/about">About</Link>
      </Button>
      {token && (
        <Button asChild variant="outline">
          <Link to="/products">Products</Link>
        </Button>
      )}

      {token ? (
        <Button onClick={logout} variant="destructive">Logout</Button>
      ) : (
        <Button asChild variant="outline">
          <Link to="/login">Login</Link>
        </Button>
      )}
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={
              <PrivateRoute>
                <Products />
              </PrivateRoute>
            } />
            <Route path="/cart" element={
              <PrivateRoute>
                <Cart />
              </PrivateRoute>
            } />
            <Route path="/checkout" element={
              <PrivateRoute>
                <Checkout />
              </PrivateRoute>
            } />
            <Route path="/login" element={<Login />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
