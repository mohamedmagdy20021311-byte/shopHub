import { useContext } from "react";
import { CartProductContext } from "../context/CartProductContext";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, ArrowLeft } from "lucide-react";

const Cart = () => {
  const { cartProducts, removeFromCart, updateQuantity, clearCart } = useContext(CartProductContext);

  // دالة مساعدة لتنظيف السعر وتحويله لرقم حقيقي
  const cleanPrice = (price) => {
    if (typeof price === "number") return price;
    if (typeof price === "string") {
      // حذف أي علامة $ أو مسافات وتحويل النص لرقم
      return parseFloat(price.replace(/[^\d.]/g, "")) || 0;
    }
    return 0;
  };

  // حساب المجموع الكلي
  const totalCartPrice = cartProducts.reduce((acc, product) => {
    const price = cleanPrice(product.price);
    const qty = Number(product.quantity) || 1;
    return acc + (price * qty);
  }, 0);

  return (
    <div className="min-h-screen bg-[#f9fafb] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 flex items-center gap-4">
            <ShoppingBag className="text-indigo-600 w-10 h-10" />
            Shopping Cart
          </h1>
          {cartProducts.length > 0 && (
            <button 
              onClick={clearCart}
              className="text-red-500 hover:text-red-700 font-semibold text-sm flex items-center gap-1 transition-colors bg-red-50 px-4 py-2 rounded-xl"
            >
              <Trash2 size={16} /> Clear All
            </button>
          )}
        </div>

        {cartProducts.length === 0 ? (
          <div className="bg-white rounded-[2.5rem] p-20 text-center shadow-sm border border-gray-100 flex flex-col items-center">
            <div className="bg-indigo-50 p-8 rounded-full mb-6">
              <ShoppingBag size={60} className="text-indigo-500" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-3">Your cart is empty</h2>
            <Link to="/" className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-lg active:scale-95">
              <ArrowLeft size={20} /> Back to Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Products List */}
            <div className="lg:col-span-2 space-y-5">
              {cartProducts.map((product) => {
                const itemPrice = cleanPrice(product.price);
                const itemQty = Number(product.quantity) || 1;
                const itemTotal = itemPrice * itemQty;

                return (
                  <div key={product.id} className="bg-white p-6 rounded-[2rem] flex flex-col md:flex-row items-center gap-6 shadow-sm border border-gray-50 hover:shadow-md transition-all">
                    <div className="w-32 h-32 bg-gray-50 rounded-2xl flex-shrink-0 p-3 border border-gray-100">
                      <img src={product.src} alt={product.productName} className="w-full h-full object-contain" />
                    </div>
                    
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-xl font-bold text-gray-800 mb-1">{product.productName}</h3>
                      <div className="flex justify-center md:justify-start gap-1 mb-3 text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i >= product.numberOfStars ? "text-gray-200" : ""}>★</span>
                        ))}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-indigo-600 font-black text-2xl">
                          ${itemTotal.toFixed(2)}
                        </span>
                        <span className="text-gray-400 text-xs font-medium">${itemPrice.toFixed(2)} per unit</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex items-center bg-gray-100 p-1.5 rounded-2xl border border-gray-200">
                        <button 
                          onClick={() => updateQuantity(product.id, 'minus')}
                          className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm hover:text-red-500 disabled:opacity-30"
                          disabled={itemQty <= 1}
                        >
                          <Minus size={18} />
                        </button>
                        <span className="font-bold text-xl w-12 text-center text-gray-700">{itemQty}</span>
                        <button 
                          onClick={() => updateQuantity(product.id, 'plus')}
                          className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm hover:text-indigo-600"
                        >
                          <Plus size={18} />
                        </button>
                      </div>
                      <button onClick={() => removeFromCart(product.id)} className="p-3 text-gray-300 hover:text-red-500 transition-colors">
                        <Trash2 size={24} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white sticky top-10 shadow-2xl">
                <h2 className="text-2xl font-bold mb-8 border-b border-slate-800 pb-5">Order Summary</h2>
                <div className="space-y-6">
                  <div className="flex justify-between text-slate-400">
                    <span className="text-lg">Subtotal</span>
                    <span className="text-white font-bold text-xl">${totalCartPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span className="text-lg">Shipping</span>
                    <span className="text-emerald-400 font-black uppercase text-sm">Free</span>
                  </div>
                  <div className="h-px bg-slate-800 my-8"></div>
                  <div className="flex flex-col gap-2">
                    <span className="text-slate-400 text-sm">Estimated Total</span>
                    <span className="text-5xl font-black text-white tracking-tight">${totalCartPrice.toFixed(2)}</span>
                  </div>
                </div>
                <button className="w-full bg-indigo-500 hover:bg-indigo-400 text-white font-black py-5 rounded-2xl mt-10 transition-all transform active:scale-95 flex items-center justify-center gap-3 shadow-xl text-lg">
                  Checkout Now <ArrowRight size={24} />
                </button>
                <div className="mt-8 flex items-center justify-center gap-3 text-slate-500 text-xs font-medium uppercase">
                  <ShieldCheck size={18} className="text-emerald-500" /> Secure SSL Encryption
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;