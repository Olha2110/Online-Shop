import { useState } from "react";
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

const containerStyle = css`
  display: flex;
  align-items: center;
  border: 1px solid #ccc;
  border-radius: 5px;
  overflow: hidden;
  width: 120px;
`;

const buttonStyle = css`
  width: 40px;
  height: 40px;
  border: none;
  background-color: #f0f0f0;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  &:hover {
    background-color: #dcdcdc;
  }
`;

const inputStyle = css`
  width: 40px;
  height: 40px;
  text-align: center;
  font-size: 18px;
  border: none;
  outline: none;
  background-color: white;
`;

const Quantity = ({ itemId, initialQuantity = 1, onQuantityChange }) => {
  const [quantity, setQuantity] = useState(initialQuantity);

  const handleIncrease = () => {
    setQuantity((prev) => {
      const newQuantity = prev + 1;
      onQuantityChange(itemId, newQuantity);
      return newQuantity;
    });
  };

  const handleDecrease = () => {
    setQuantity((prev) => {
      const newQuantity = prev > 1 ? prev - 1 : 1;
      onQuantityChange(itemId, newQuantity);
      return newQuantity;
    });
  };

  const handleInputChange = (e) => {
    let value = parseInt(e.target.value, 10);
    if (isNaN(value) || value < 1) value = 1; 
    setQuantity(value);
    onQuantityChange(itemId, value);
  };

  return (
    <div css={containerStyle}>
      <button css={buttonStyle} onClick={handleDecrease}>
        -
      </button>
      <input
        type="number"
        value={quantity}
        onChange={handleInputChange}
        css={inputStyle}
      />
      <button css={buttonStyle} onClick={handleIncrease}>
        +
      </button>
    </div>
  );
};

export default Quantity;
