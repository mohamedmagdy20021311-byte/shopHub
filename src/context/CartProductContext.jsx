import { createContext, useEffect, useState } from "react"
// eslint-disable-next-line react-refresh/only-export-components
export const CartProductContext = createContext([])

const CartProductProvider = ({children}) => {
    const [cartProducts,setCartProducts] = useState(()=>{
        return localStorage.getItem("products") ? JSON.parse(localStorage.getItem("products")):[]
    })

    const addToCart = (item)=>{
        setCartProducts((prev)=>[...prev,item])

    }
    const removeFromCart=(id)=>{
        setCartProducts((prev)=>prev.filter((product)=>product.id !== id))
    }
    useEffect(()=>{
        localStorage.setItem("products",JSON.stringify(cartProducts))
    },[cartProducts])
  return (
    <CartProductContext.Provider value={{cartProducts,addToCart,removeFromCart}}>
        {children}
    </CartProductContext.Provider>
  )
}

export default CartProductProvider
