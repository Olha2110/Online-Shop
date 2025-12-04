/** @jsxImportSource @emotion/react */
import React, { useEffect } from "react";
import { css } from "@emotion/react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllProducts } from "../app/productsSlice";

const containerStyle = css`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
`;

const cardStyle = css`
  position: relative;
  width: 220px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
  text-align: center;
  background-color: #fff;
  cursor: pointer;
  transition: box-shadow 0.3s ease-in-out;

  &:hover {
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  }
`;

const AllProducts = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  return (
    <div>
      <h2>All Products</h2>
      {loading && <p>Loading...</p>}
      {error && <p>Error</p>}
      <div css={containerStyle}>
        {products.map((prod) => (
          <div key={prod.id} css={cardStyle}>
            <img src={prod.image} alt={prod.title} width="100%" />
            <h3>{prod.title}</h3>
            <p>{prod.price} €</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllProducts;
