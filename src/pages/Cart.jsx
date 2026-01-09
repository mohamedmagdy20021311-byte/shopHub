import { useContext } from "react"
import { CartProductContext } from "../context/CartProductContext"
import { Link } from "react-router-dom"
const Cart = () => {
  const {cartProducts,removeFromCart} = useContext(CartProductContext)
 
  return (
    <div>
            <h1 className="text-3xl text-center font-bold mb-6 text-reverse lg:text-5xl">My Cart</h1>
      {/* id,productName,src,numberOfStars,price,star */}
      {cartProducts.length === 0 ? <div className=" w-[90%] mx-auto bg-header h-40 md:h-60 xl:h-80 mt-10 rounded-2xl flex flex-col gap-5 md:gap-7 xl:gap-9 justify-center items-center">
            <p className="text-3xl md:text-5xl xl:text-7xl font-bold text-gray-900">
              No products in cart yet
            </p>
            <Link to="/">
              <button className=" bg-checked-button text-checked-button-text px-5 py-3 rounded-xl md:text-2xl xl:text-3xl cursor-pointer">start shop</button>
            </Link>

          </div>:<div className="flex flex-col  gap-4 justify-center sm:grid sm:grid-cols-2 xl:grid-cols-3">
        {cartProducts.map((product)=>{
          return(
            <div key={product.id} className=" my-4 text-card-text bg-card w-[95%] relative  h-96 mx-auto rounded-lg pt-2">
              <img src={product.src} className="bg-cover  bg-center mx-auto h-3/5"/>
                    <div className=" w-4/5 mx-auto my-2  py-1">
        <p className="text-2xl font-semibold ">{product.productName}</p>
        <div className=" flex gap-.5  ">
                {Array.from({length:product.numberOfStars}).map((_,i)=>{
                            return (
                            <img src={product.star} key={i} />
                            )
                        })}
            
        </div>
        <div className=" mt-2 flex justify-between items-center font-semibold  ">
            <span className="text-2xl text-button-text font-bold">{product.price}</span>
            <button onClick={()=>removeFromCart(product.id)}  className=" bg-checked-button text-checked-button-text px-4 py-1 rounded-xl cursor-pointer ">remove from cart</button>
        </div>

        </div>

            </div>
          )
        })}


      </div>
}
      </div>
)}

export default Cart
