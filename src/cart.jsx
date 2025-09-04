import React, { useContext } from "react";
import { CartContext } from "./CartContext.jsx";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cartItems, updatedquantity } =
    useContext(CartContext);

  const totalprice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your Cart is Empty</p>
      ) : (
        <ul className="space-y-4">
          {cartItems.map((item) => (
            <li key={item.id} className="flex gap-4 items-center border p-4 rounded">
              <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
              <div className="flex-1">
                <h2 className="font-semibold">{item.title}</h2>
                <p>${item.price}</p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() =>
                      updatedquantity(item.id, Math.max(1, item.quantity - 1))
                    }
                    className="bg-red-500 text-white px-2"
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() =>
                      updatedquantity(item.id, item.quantity + 1)
                    }
                    className="bg-green-500 text-white px-2"
                  >
                    +
                  </button>
          
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6">
        <h2 className="text-xl font-bold">Total Price: ${totalprice.toFixed(2)}</h2>
        {cartItems.length > 0 && (
          <Link
            to="/Checkout"
            className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded"
          >
            Go to Payment Process
          </Link>
        )}
      </div>
    </div>
  );
}
