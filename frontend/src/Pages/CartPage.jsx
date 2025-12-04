/** @jsxImportSource @emotion/react */
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../app/cartSlice";
import { useState, useEffect } from "react";
import CartEmpty from "../components/Cart/CartEmpty";
import CartFilled from "../components/Cart/CartFilled";
import OrderConfirmation from "../components/Cart/OrderConfirmation";
import { removeFromCart, updateQuantity } from "../app/cartSlice";

const CartPage = () => {
  const { items, totalQuantity, totalPrice } = useSelector(
    (state) => state.cart
  );
  const dispatch = useDispatch();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleOrder = () => {
    setOrderPlaced(true);
    dispatch(clearCart());
  };

  useEffect(() => {
    if (items.length === 0) {
      setOrderPlaced(false);
    }
  }, [items]);

  return (
    <div>
      {orderPlaced ? (
        <OrderConfirmation onClose={() => setOrderPlaced(false)} />
      ) : items.length === 0 ? (
        <CartEmpty />
      ) : (
        <CartFilled
          items={items}
          totalQuantity={totalQuantity}
          totalPrice={totalPrice}
          onOrder={handleOrder}
        />
      )}
    </div>
  );
};

export default CartPage;
