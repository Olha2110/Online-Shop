/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  updateQuantity,
  clearCart,
  applyDiscount,
} from "../../app/cartSlice";
import { Link } from "react-router-dom";
import { useState } from "react";
import Quantity from "../Quantity";

const container = css`
  margin: 0 auto;
  padding: 20px 40px;
  gap: 32px;
`;

const wrapper = css`
  display: flex;
  flex-direction: space-between;
  gap: 32px;
  margin: 0 auto;
`;

const cartContainer = css`
  display: flex;
  width: 50%;
  flex-direction: column;
`;

const orderDetails = css`
  background: #f5f5f5;
  padding: 20px;
  width: 50%;
  border-radius: 10px;
`;

const headerContainer = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  margin-bottom: 40px;
`;

const headingStyle = css`
  font-size: 64px;
  font-weight: bold;
  white-space: nowrap;
  margin: 40px 20px 40px 0;
`;

const line = css`
  flex-grow: 1;
  margin-top: 8px;
  height: 1px;
  background: #ddd;
`;

const backButton = css`
  background: white;
  font-family: "Montserrat", sans-serif;
  border: 1px solid #ddd;
  padding: 8px 16px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
  color: #777;
  font-weight: 500;
  text-decoration: none;

  &:hover {
    background: #f5f5f5;
    border-color: #bbb;
  }
`;

const cartItem = css`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  border: 1px solid #ddd;
  border-radius: 10px;
  margin-bottom: 16px;
`;

const itemImage = css`
  width: 200px;
  object-fit: cover;
  border-radius: 8px;
`;

const itemDetails = css`
  flex: 1;
  font-size: 20px;
  color: #282828;
  font-weight: 500;
  margin-left: 15px;
  padding: 32px 32px;
`;

const quantityControls = css`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  button {
    border: none;
    background: #ddd;
    padding: 5px 10px;
    cursor: pointer;
  }
`;

const itemName = css`
  padding: 0 0 32px 0;
`;

const itemPrice = css`
  font-size: 18px;
  font-weight: bold;
`;

const removeButton = css`
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #282828;
  padding: 38px;
`;

const inputStyle = css`
  font-family: "Montserrat", sans-serif;
  font-size: 20px;
  width: 100%;
  padding: 16px 32px;

  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 5px;
`;

const orderButton = css`
  font-family: "Montserrat", sans-serif;
  width: 100%;
  padding: 16px 32px;
  background: blue;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 20px;
  cursor: pointer;
`;

const orderTitle = css`
  font-size: 40px;
  color: #282828;
  padding-bottom: 24px;
`;

const itemsQuantity = css`
  font-size: 40px;
  color: #8b8b8b;
  font-weight: 500;
  padding-bottom: 18px;
`;

const priceContainer = css`
  display: flex;
  justify-content: space-between;
  margin-bottom: 32px;
`;

const total = css`
  font-size: 40px;
  color: #8b8b8b;
  padding-bottom: 18px;
  font-weight: 500;
`;

const price = css`
  font-size: 64px;
  color: #282828;
  font-weight: 700;
`;

const cartNumbersContainer = css`
  display: flex;
  justify-content: space-between;
`;

const quantityContainerStyle = css`
  display: flex;
  align-items: center;
`;

const quantityButtonStyle = css`
  width: 58px;
  height: 58px;
  font-size: 20px;
  color: #8b8b8b;
  border: 1px solid #ddd;
  background: white;
  margin: 0;
  cursor: pointer;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  &:hover {
    background: #f5f5f5;
  }
`;

const quantityInputStyle = css`
  width: 80px;
  height: 58px;
  border: 1px solid #ddd;
  text-align: center;
  font-size: 20px;
  font-weight: 600;
  color: #282828;
`;

const priceContainerStyle = css`
  display: flex;
  align-items: center;
  font-size: 40px;
  font-weight: bold;
`;

const oldPriceStyle = css`
  text-decoration: line-through;
  color: #8b8b8b;
  font-size: 40px;
  margin-left: 32px;
  font-weight: 500;
`;

const discountBadgeStyle = css`
  background: #0d50ff;
  color: white;
  font-size: 20px;
  padding: 4px 8px;
  margin: 0 0 36px 16px;
  border-radius: 5px;
`;

const discountButton = css`
  width: 100%;
  background: #fff;
  font-color: #0d50ff;
  font-family: "Montserrat", sans-serif;
  font-size: 20px;
  font-weight: bold;
  padding: 10px 12px;
  border-radius: 5px;
  margin: 10px 0;
`;

const modalStyle = css`
  position: fixed;
  width: 28%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: #0d50ff;
  color: white;
  padding: 32px;
  text-align: left;
  border-radius: 20px;
`;

const modalTitle = css`
  display: flex;
  justify-content: space-between;
  font-size: 40px;
`;

const modalButton = css`
  background: none;
  border: none;
  padding: 5px 0 20px 20px;
`;

const overlayStyle = css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const modalText = css`
  font-size: 20px;
  font-weight: 500;
  padding-bottom: 24px;
`;

const BASE_URL = "http://localhost:3333";

const CartFilled = ({ items, totalQuantity, totalPrice, onOrder }) => {
  const discount = useSelector((state) => state.cart.discount);
  const dispatch = useDispatch();

  const handleDiscount = () => {
    if (discount === 0) {
      dispatch(applyDiscount());
    }
  };

  const cartItems = useSelector((state) => state.cart.items);
  const cartTotalPrice = useSelector((state) =>
    state.cart.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )
  );

  const discountedTotalPrice = cartTotalPrice * (1 - (discount || 0) / 100);

  const [showModal, setShowModal] = useState(false);

  const handleQuantityChange = (id, newQuantity) => {
    dispatch(updateQuantity({ id, type: "manual", quantity: newQuantity }));
  };

  const handleOrder = () => {
    setShowModal(true);
    setTimeout(() => dispatch(clearCart()), 800);
  };

  return (
    <div css={container}>
      <div css={headerContainer}>
        <h2 css={headingStyle}>Shopping cart</h2>
        <div css={line}></div>
        <Link to="/all-products" css={backButton}>
          Back to the store
        </Link>
      </div>
      <div css={wrapper}>
        <div css={cartContainer}>
          {items.map((item) => (
            <div key={item.id} css={cartItem}>
              <img
                src={`${BASE_URL}${item.image}`}
                alt={item.name}
                css={itemImage}
              />
              <div css={itemDetails}>
                <p css={itemName}>{item.name}</p>
                <div css={cartNumbersContainer}>
                  <Quantity
                    itemId={item.id}
                    initialQuantity={item.quantity}
                    onQuantityChange={handleQuantityChange}
                  />
                  <div css={priceContainerStyle}>
                    {typeof item.price === "number" && (
                      <span>${item.price.toFixed(2)}</span>
                    )}
                    {typeof item.oldPrice === "number" && (
                      <span css={oldPriceStyle}>
                        ${item.oldPrice.toFixed(2)}
                      </span>
                    )}
                    {typeof item.discount === "number" && (
                      <span css={discountBadgeStyle}>-{item.discount}%</span>
                    )}
                  </div>
                </div>
              </div>
              <button
                css={removeButton}
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                ✖
              </button>
            </div>
          ))}
        </div>
        <div css={orderDetails}>
          <h3 css={orderTitle}>Order details</h3>
          <p css={itemsQuantity}>
            {totalQuantity} {totalQuantity === 1 ? "item" : "items"}
          </p>

          <div css={priceContainer}>
            <p css={total}>Total</p>
            <p css={price}>${discountedTotalPrice.toFixed(2)}</p>
          </div>
          <input type="text" placeholder="Name" css={inputStyle} />
          <input type="text" placeholder="Phone number" css={inputStyle} />
          <input type="email" placeholder="Email" css={inputStyle} />
          <button
            css={discountButton}
            onClick={handleDiscount}
            disabled={discount > 0}
          >
            {discount > 0 ? "Discount applied" : "Apply 5% discount"}
          </button>
          <button css={orderButton} onClick={handleOrder}>
            Order
          </button>
        </div>
      </div>
      {showModal && (
        <div css={overlayStyle} onClick={() => setShowModal(false)}>
          <div css={modalStyle} onClick={(e) => e.stopPropagation()}>
            <div css={modalTitle}>
              <h2 css={modalTitle}>Congratulations!</h2>
              <button css={modalButton} onClick={() => setShowModal(false)}>
                <img src="src/assets/img/close.svg"></img>{" "}
              </button>
            </div>
            <p css={modalText}>
              Your order has been successfully placed on the website.
            </p>
            <p css={modalText}>
              A manager will contact you shortly to confirm your order.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartFilled;
