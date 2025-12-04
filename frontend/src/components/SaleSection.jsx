/** @jsxImportSource @emotion/react */

import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { css } from "@emotion/react";
import { fetchAllProducts } from "../app/productsSlice";

const container = css`
  padding: 40px;
  margin: 80px auto;
`;

const header = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const title = css`
  font-size: 64px;
  font-weight: bold;
  white-space: nowrap;
  margin-right: 20px;
`;

const line = css`
  flex-grow: 1;
  height: 1px;
  background: #ddd;
`;

const allSalesButton = css`
  text-decoration: none;
  color: gray;
  font-size: 14px;
  border: 1px solid lightgray;
  padding: 5px 10px;
  border-radius: 5px;
  &:hover {
    background-color: lightgray;
  }
`;

const gridContainer = css`
  display: grid;
  margin-top: 40px;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
`;

const productCard = css`
  display: flex;
  border: 1px solid #ddd;
  flex-direction: column;
  text-decoration: none;
  color: black;
  border-radius: 10px;
  overflow: hidden;
  background: white;
  transition: transform 0.2s ease-in-out;
  &:hover {
    transform: scale(1.05);
  }
`;

const imageWrapper = css`
  position: relative;
  width: 100%;
  overflow: hidden;
`;

const productImage = css`
  // width: 100%;
  height: 100%;
  object-fit: cover;
`;

const discountTag = css`
  position: absolute;
  top: 10px;
  right: 10px;
  background: #0d50ff;
  color: white;
  padding: 8px;
  font-size: 20px;
  border-radius: 5px;
  font-size: 14px;
  font-weight: bold;
`;

const productInfo = css`
  padding: 15px;
`;

const productName = css`
  font-size: 20px;
  margin-bottom: 5px;
  margin: 20px 32px 16px 32px;
  color: #282828;
`;

const productPrice = css`
  display: flex;
  gap: 5px;
  align-items: center;
`;

const currentPrice = css`
  font-size: 40px;
  color: #282828;
  font-weight: bold;
  margin: 0 32px;
`;

const oldPrice = css`
  font-size: 20px;
  color: #8b8b8b;
  text-decoration: line-through;
`;

const noProductsMessage = css`
  font-size: 16px;
  color: gray;
  text-align: center;
  width: 100%;
  margin-top: 20px;
`;

const SaleSection = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  const allProducts = useSelector((state) => state.products?.saleItems) || [];

  const filteredProducts = allProducts.filter(
    (product) => product.discont_price && product.discont_price < product.price
  );

  const displayedProducts = filteredProducts.slice(0, 4);

  return (
    <div css={container}>
      <div css={header}>
        <h2 css={title}>Sale</h2>
        <div css={line}></div>
        <Link to="/discount-products" css={allSalesButton}>
          All sales
        </Link>
      </div>
      <div css={gridContainer}>
        {displayedProducts.length > 0 ? (
          displayedProducts.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              css={productCard}
            >
              <div css={imageWrapper}>
                <img
                  src={`http://localhost:3333${product.image}`}
                  alt={product.title}
                  css={productImage}
                />
                <div css={discountTag}>{`-${Math.round(
                  (1 - product.discont_price / product.price) * 100
                )}%`}</div>
              </div>
              <div css={productInfo}>
                <div css={productName}>{product.title}</div>
                <div css={productPrice}>
                  <span css={currentPrice}>${product.discont_price}</span>
                  <span css={oldPrice}>${product.price}</span>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div css={noProductsMessage}>No sale products available.</div>
        )}
      </div>
    </div>
  );
};

export default SaleSection;
