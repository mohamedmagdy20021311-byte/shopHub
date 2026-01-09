import ItemCard from "./ItemCard"
import { useContext, useState } from "react"
import { ProductContext } from "../context/ProductsContext"

const CardsContainer = () => {
    const {allProducts} = useContext(ProductContext)
    const {toggleProducts} = useContext(ProductContext)
    // بنخزن اسم الفئة المختارة فقط (الافتراضي هو الكل)
    const [activeCategory, setActiveCategory] = useState("all")

    // بنفلتر المصفوفة بناءً على الفئة المختارة "أثناء الرندر"
    const displayedProduct = activeCategory === "all" 
        ? allProducts 
        : allProducts.filter(p => p.Category === activeCategory)

    return (
        <div className=" ">
            <div className="flex justify-center gap-5 text-text mb-6">
                <button onClick={() => setActiveCategory("all")} className={`text-lg cursor-pointer ${activeCategory==="all"?"bg-checked-button text-checked-button-text":"bg-button text-button-text"}  px-5 py-3 rounded-xl`}>all</button>
                <button onClick={() => setActiveCategory("electronics")} className={`text-lg cursor-pointer ${activeCategory ==="electronics"?"bg-checked-button text-checked-button-text":"bg-button text-button-text"}  px-5 py-3 rounded-xl`}>electronics</button>
                <button onClick={() => setActiveCategory("fashion")} className={`text-lg cursor-pointer ${activeCategory==="fashion"?"bg-checked-button text-checked-button-text":"bg-button text-button-text"} px-5 py-3 rounded-xl`}>fashion</button>
            </div>

            <div className="flex flex-wrap gap-4 justify-center sm:grid sm:grid-cols-2 xl:grid-cols-3 w-full">
                {displayedProduct.map((product, i) => (
                    <ItemCard 
                        key={i}
                        id={product.id} 
                        productName={product.productName} 
                        price={product.price} 
                        src={product.src} 
                        star={product.star} 
                        numberOfStars={product.numberOfStars} 
                        fav={product.favorite}
                        onFavToggle={toggleProducts}

                    />
                ))}
            </div>
        </div>
    )
}

export default CardsContainer