/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { Link } from "react-router-dom";

const container = css`
  text-align: left;
  padding: 50px;
  margin: auto;
  position: relative;
`;

const headerContainer = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
`;

const headingWrapper = css`
  display: flex;
  align-items: center;
  flex-grow: 1;
`;

const heading = css`
  font-size: 64px;
  font-weight: bold;
  margin-right: 15px;
  white-space: nowrap;
  color: #282828;
`;

const separator = css`
  flex-grow: 1;
  height: 1px;
  background: lightgray;
`;

const backButton = css`
  font-size: 16px;
  color: #8b8b8b;
  border: 1px solid lightgray;
  padding: 8px 16px;
  border-radius: 5px;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s ease;
  &:hover {
    background: #e6e6e6;
  }
`;

const text = css`
  color: #282828;
  font-size: 20px;
  margin-bottom: 32px;
`;

const button = css`
  padding: 16px 56px;
  background: #0d50ff;
  color: white;
  font-size: 20px;
  font-weight: bold;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
`;

const CartEmpty = () => {
  return (
    <div css={container}>
      <div css={headerContainer}>
        <div css={headingWrapper}>
          <h2 css={heading}>Shopping cart</h2>
          <div css={separator}></div>
        </div>
        <Link to="/all-products" css={backButton}>
          Back to the store
        </Link>
      </div>
      <p css={text}>Looks like you have no items in your basket currently.</p>
      <Link to="/all-products" css={button}>
        Continue Shopping
      </Link>
    </div>
  );
};

export default CartEmpty;
