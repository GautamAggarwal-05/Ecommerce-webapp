"use client";
import { useCart } from "../context/cartcontext";

export default function CartPage() {
  const {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    decreaseQuantity,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center mt-20 h-full bg-white">
        <img
          src="https://img.freepik.com/premium-vector/modern-design-concept-no-product-found-cart-design_637684-219.jpg?semt=ais_hybrid&w=740&q=80"
          alt="Cart is Empty"
          className="w-96"
        />
        <p className="text-gray-500 mt-4 text-lg">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6"> 
      <h1 className="text-3xl font-bold mb-6">🛒 Your Cart</h1>

      <div className="space-y-6">
        {cartItems.map((item) => (
          <div
          key={item.id}
          className="flex justify-between items-center border rounded-xl p-4 bg-white shadow-sm hover:shadow-md transition"
          > 
          <div className="flex gap-4 items-center w-full">
            <img
              src={item.image}
              alt={item.title}
              className="w-24 h-24 object-contain border rounded-lg"
            />

            <div className="flex-1">
              <h2 className="font-medium text-lg text-gray-800">
                {item.title}
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                ₹ {item.price}
              </p>

              <div className="mt-4 flex items-center gap-6">
                <div className="flex items-center border rounded-md overflow-hidden">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="px-3 py-1 text-gray-600 hover:bg-gray-100 text-lg"
                  >
                    −
                  </button>

                  <span className="px-4 py-1 text-sm font-medium border-x bg-gray-50">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => addToCart(item)}
                    className="px-3 py-1 text-gray-600 hover:bg-gray-100 text-lg"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-sm text-gray-500 hover:text-red-600 transition"
                >
                  Remove
                </button>
              </div>
            </div>

            <div className="text-right font-medium text-gray-800">
              ₹ {Math.floor(item.price * item.quantity)}
            </div>
          </div>
        </div>

        ))}
      </div>

      <div className="mt-10 border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <button
          onClick={() => clearCart()}
          className="text-red-500 underline hover:text-red-700"
        >
          Clear Cart
        </button>

        <div className="bg-gray-100 p-6 rounded-xl shadow w-full md:w-96">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          <div className="flex justify-between text-lg font-medium mb-2">
            <span>Total Items</span>
            <span>
              {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
          </div>

          <div className="flex justify-between text-lg font-bold">
            <span>Total Bill</span>
            <span>
              ₹
              {Math.floor(cartItems.reduce(
                (acc, item) => acc + item.price * item.quantity,
                0
              ))}
            </span>
          </div>

          <button className="mt-6 w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
