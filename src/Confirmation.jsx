import React from "react";
import { useLocation, Link } from "react-router-dom";

export default function OrderConfirmation() {
  const { state } = useLocation();

  if (!state) return <p>No order data found.</p>;

  return (
    <div className="max-w-xl mx-auto p-6 text-center">
      <h2 className="text-3xl font-bold mb-4 text-green-600"> Order Placed!</h2>
      <p className="mb-4">Thank you, {state.address.name}!</p>
      <p>We will deliver your items to:</p>
      <p className="font-semibold mb-2">
        {state.address.street}, {state.address.city} - {state.address.zip}
      </p>

      <p className="mb-4">Payment Method: <strong>{state.paymentMethod.toUpperCase()}</strong></p>
      <h3 className="text-xl font-semibold mb-2">Items:</h3>
      <ul className="text-left mb-4">
        {state.items.map((item) => (
          <li key={item.id}>
             {item.title}×{item.quantity} = ₹{item.quantity * item.price}
          </li>
        ))}
      </ul>

      <h3 className="text-xl font-bold mb-6">Total Paid: ₹{state.total}</h3>

      <Link to="/" className="text-blue-600 underline">
        Back to Home
      </Link>
    </div>
  );
}
