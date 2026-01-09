import { Children, createContext, useEffect } from "react";
import { useState } from "react"

// eslint-disable-next-line react-refresh/only-export-components
export const ProductContext = createContext([])


const ProductsProvider = ({children}) => {
     const [allProducts,setAllProducts] = useState(()=>{
        return localStorage.getItem("favProducts")? JSON.parse(localStorage.getItem("favProducts")):[]
     })
 const toggleProducts = (id)=>{
  setAllProducts((product)=>{
   return product.map((item)=>{
      return(
        item.id === id?{...item,favorite:!item.favorite}:item
      )
    })
  })

 }
 useEffect(()=>{
    localStorage.setItem("favProducts",JSON.stringify(allProducts))
 },[allProducts])
  return (
    <ProductContext.Provider value={{allProducts,toggleProducts}}>{children}</ProductContext.Provider>
  )
}

export default ProductsProvider

