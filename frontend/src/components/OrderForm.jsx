import React, { useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";

const OrderForm = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const cartProducts = useSelector((state) => state.products.carts);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3333/order/send", {
        name,
        phone,
        email,
        products: cartProducts,
      });
      alert("Order successfully placed!");
    } catch (error) {}
  };

  return (
    <div>
      <h2>Order Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Send Order</button>
      </form>
    </div>
  );
};

export default OrderForm;
