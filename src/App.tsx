
import './App.css'
import { AuthProvider } from './context/AuthProvider'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import { Button } from './components/ui/button'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import Login from './pages/Login'
import PrivateRoute from './lib/PrivateRoute'





import { ThemeToggle } from './components/ThemeToggle'

function Header() {

  const { token, logout } = useAuth()

  return (
    <div className="w-full flex justify-center gap-4 p-4 border-b mb-4 relative">
      <div className="absolute right-4 top-4">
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
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={
            <PrivateRoute>
              <Products />
            </PrivateRoute>
          }
          />
          <Route path="/login" element={<Login />} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
