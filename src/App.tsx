
import './App.css'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { Button } from './components/ui/button'
import Home from './pages/Home'
import About from './pages/About'
import Posts from './pages/Posts'
import PostDetail from './pages/PostDetail'

function App() {


  return (
    <>
      <BrowserRouter>
        <div className="w-full flex justify-center gap-4 p-4 border-b mb-4">
          <Button asChild variant="outline">
            <Link to="/">Home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/about">About</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/posts">Posts</Link>
          </Button>
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/posts/:id" element={<PostDetail />} />

        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
