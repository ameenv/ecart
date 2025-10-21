
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Landing from './pages/Landing'
import WishList from './pages/WishList'
import Cart from './pages/Cart'
import View from './pages/View'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/wishlist' element={<WishList />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/view/:id' element={<View />} />
      </Routes>
    </>
  )
}

export default App
