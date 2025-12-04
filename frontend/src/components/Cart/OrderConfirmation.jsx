/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

const modalBackground = css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const modalContent = css`
  background: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
`;

const OrderConfirmation = ({ onClose }) => {
  return (
    <div css={modalBackground} onClick={onClose}>
      <div css={modalContent} onClick={(e) => e.stopPropagation()}>
        <h2>Congratulations! </h2>
        <p>
          Your order has been successfully placed on the website. A manager will
          contact you shortly to confirm your order.
        </p>
        <button onClick={onClose}>OK</button>
      </div>
    </div>
  );
};

export default OrderConfirmation;
