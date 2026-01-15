import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Favourite from "./pages/Favourite"
import Cart from "./pages/Cart"
import Header from "./components/Header"
import { Toaster } from "sonner"



function App() {

  return (
    <>
    <Toaster position="top-right" toastOptions={{classNames:{toast:"!w-fit !p-4"}}}  richColors duration={1500} />
     <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/fav" element={<Favourite/>}/>
        <Route path="/cart" element={<Cart/>}/>
      </Routes>
    </>
  )
}

export default App
