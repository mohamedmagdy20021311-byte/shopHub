import { useContext } from "react";
import { ProductContext } from "../context/ProductsContext";
import ItemCard from "../components/ItemCard";
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { Link } from "react-router-dom";

const Favourite = () => {
  const { allProducts, toggleProducts } = useContext(ProductContext);
  const p = localStorage.getItem("favProducts")
  console.log(p)
  const favProducts = allProducts.filter((p) => p.favorite === true);

  return (
    <div className="pt-5">
      <h1 className="text-3xl text-center font-bold mb-6 text-reverse lg:text-5xl">My Favorites</h1>
      
      {favProducts.length > 0 ? <div className="flex flex-col  gap-4 justify-center sm:grid sm:grid-cols-2 xl:grid-cols-3">
        {
          favProducts.map((product) => (
            <ItemCard 
              key={product.id}
              id={product.id} 
              {...product} 
              fav={product.favorite} 
              onFavToggle={toggleProducts} 
            />
          ))
}
        </div>
         : (
          <div className=" w-[90%] mx-auto bg-header h-40 md:h-60 xl:h-80 mt-10 rounded-2xl flex flex-col gap-5 md:gap-7 xl:gap-9 justify-center items-center">
            <p className="text-3xl md:text-5xl xl:text-7xl font-bold text-gray-900">
              No favorite yet <FavoriteBorderIcon  className='  size-10! rounded-full'/>
            </p>
            <Link to="/">
              <button className=" bg-checked-button text-checked-button-text px-5 py-3 rounded-xl md:text-2xl xl:text-3xl cursor-pointer">start shop</button>
            </Link>

          </div>
        )}
      </div>
    
  );
};

export default Favourite;
