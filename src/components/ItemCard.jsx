import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import IconButton from '@mui/material/IconButton';
import { useContext } from 'react';
import { CartProductContext } from '../context/CartProductContext';

const ItemCard = ({productName,price,numberOfStars,src,star,fav,onFavToggle,id}) => {
  const {cartProducts,addToCart} = useContext(CartProductContext)
  function handleAddToCart(){
    addToCart({id,productName,src,numberOfStars,price,star})
  }
  console.log(cartProducts);
  
  return (
    <div className=" my-4 text-card-text bg-card w-[95%] relative  h-96 mx-auto rounded-lg pt-2">
        <IconButton onClick={() => onFavToggle(id)} className='  text-icon! absolute! right-0 top-0'>
          {fav?<FavoriteIcon  className='  size-10! rounded-full'/>:<FavoriteBorderIcon  className='  size-10! rounded-full'/>}
        </IconButton>
        <img src={src} alt="" className=" bg-cover  bg-center mx-auto h-3/5" />
        <div className=" w-4/5 mx-auto my-2  py-1">
        <p className="text-2xl font-semibold ">{productName}</p>
        <div className=" flex gap-.5  ">
                {Array.from({length:numberOfStars}).map((_,i)=>{
                            return (
                            <img src={star} key={i} />
                            )
                        })}
            
        </div>
        <div className=" mt-2 flex justify-between items-center font-semibold  ">
            <span className="text-2xl text-button-text font-bold">{price}</span>
            <button onClick={handleAddToCart} className=" bg-checked-button text-checked-button-text px-4 py-1 rounded-xl cursor-pointer ">Add to cart</button>
        </div>

        </div>
    </div>
  )
}

export default ItemCard
