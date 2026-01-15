import { Children, createContext, useEffect } from "react";
import { useState } from "react"
 import { toast } from 'sonner'; // استيراد أداة الـ toast


// eslint-disable-next-line react-refresh/only-export-components
export const ProductContext = createContext([])


const ProductsProvider = ({children}) => {
     const [allProducts,setAllProducts] = useState(()=>{
        return localStorage.getItem("favProducts")? JSON.parse(localStorage.getItem("favProducts")):[]
     })


const toggleProducts = (id) => {
  setAllProducts((prevProducts) => {
    const updatedProducts = prevProducts.map((item) => {
      if (item.id === id) {
        // إظهار التوستر بناءً على الحالة الجديدة
        if (!item.favorite) {
          toast.success('تمت الإضافة للمفضلة ❤️');
        } else {
          toast.error('تم الحذف من المفضلة');
        }
        return { ...item, favorite: !item.favorite };
      }
      return item;
    });
    return updatedProducts;
  });
};
 useEffect(()=>{
    localStorage.setItem("favProducts",JSON.stringify(allProducts))
 },[allProducts])
  return (
    <ProductContext.Provider value={{allProducts,toggleProducts}}>{children}</ProductContext.Provider>
  )
}

export default ProductsProvider

