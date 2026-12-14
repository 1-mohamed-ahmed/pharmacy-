import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/useCart";

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();
  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <ShoppingBag size={60} className="text-gray-300 mb-5" />

        <h2 className="text-2xl font-bold text-gray-800">Your Cart Is Empty</h2>

        <p className="text-gray-500 mt-2">
          Start shopping and add your favorite products.
        </p>

        <Link
          to="/medicines"
          className="bg-green-600 text-white px-6 py-3 rounded-xl mt-6"
        >
          Browse Medicines
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white border rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-5"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-xl"
              />

              <div className="flex-1">
                <h3 className="font-bold text-lg">{item.name}</h3>

                <p className="text-green-600 font-semibold mt-2">
                  {item.price} EGP
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="p-2 bg-gray-100 rounded-lg"
                >
                  <Minus size={16} />
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="p-2 bg-gray-100 rounded-lg"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 p-2"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white border rounded-2xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-6">Order Summary</h2>

          <div className="flex justify-between mb-4 text-gray-600">
            <span>Subtotal</span>
            <span>{totalPrice} EGP</span>
          </div>

          <div className="flex justify-between mb-4 text-gray-600">
            <span>Delivery</span>
            <span>Free</span>
          </div>

          <hr className="my-5" />

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-green-600">{totalPrice} EGP</span>
          </div>

          <Link
            to="/checkout"
            className="block text-center bg-green-600 text-white py-3 rounded-xl mt-6 hover:bg-green-700"
          >
            Proceed To Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
