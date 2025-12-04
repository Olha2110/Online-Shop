/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductsByCategory } from "../app/productsSlice";
import Breadcrumb from "../layout/Breadcrumb";
import { Link } from "react-router-dom";
import Filter from "../components/Filter";
import ButtonAddToCart from "../components/ButtonAddToCart";

const container = css`
  padding: 40px;
  margin: 80px auto;
`;

const headingStyle = css`
  font-size: 64px;
  font-weight: bold;
  margin: 40px 0;
`;

const productsContainer = css`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
`;

const productCard = css`
  text-align: center;
  cursor: pointer;
  width: calc(25% - 20px);
  border: 1px solid #ddd;
  border-radius: 10px;
  padding-bottom: 32px;
  text-decoration: none;
  position: relative;
`;

const buttonWrapper = css`
  position: absolute;
  bottom: 35%;
  left: 50%;
  width: 100%;
  transform: translateX(-50%);
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
`;

const buttonVisible = css`
  opacity: 1;
`;

const imageStyle = css`
  width: 100%;
  height: auto;
  object-fit: cover;
`;

const imageWrapper = css`
  position: relative;
  width: 100%;
  overflow: hidden;
`;

const productInfo = css`
  padding: 0;
  border-top: 1px solid #dddddd;
`;

const productName = css`
  font-size: 20px;
  margin-bottom: 5px;
  margin: 20px 32px;
  color: #282828;
  font-weight: 500;
  text-align: left;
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
  margin: 0 16px 0 32px;
`;

const oldPrice = css`
  font-size: 20px;
  color: #8b8b8b;
  text-decoration: line-through;
`;

const regularPrice = css`
  font-size: 40px;
  margin: 0 16px 0 32px;
  font-weight: bold;
  color: #000;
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

const discountBadge = css`
  position: absolute;
  top: 10px;
  right: 10px;
  background: #007bff;
  color: white;
  font-size: 14px;
  font-weight: bold;
  padding: 5px 10px;
  border-radius: 5px;
`;

const loadingStyle = css`
  text-align: center;
  font-size: 1.5rem;
  margin-top: 20px;
`;

const errorStyle = css`
  text-align: center;
  color: red;
  font-size: 1.2rem;
  margin-top: 20px;
`;

const BASE_URL = "http://localhost:3333";

const CategorieProductsPage = () => {
  const { categoryId } = useParams();
  const dispatch = useDispatch();
  const { products, categoryTitle, loading, error } = useSelector(
    (state) => state.products
  );
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [hoveredProduct, setHoveredProduct] = useState(null);

  const [filters, setFilters] = useState({
    priceFrom: null,
    priceTo: null,
    discounted: false,
    sortOrder: "default",
  });

  useEffect(() => {
    if (categoryId) {
      dispatch(fetchProductsByCategory(Number(categoryId)));
    }
  }, [dispatch, categoryId]);

  useEffect(() => {
    let updatedProducts = [...products];

    if (filters.priceFrom !== null) {
      updatedProducts = updatedProducts.filter(
        (product) =>
          (product.discont_price || product.price) >= filters.priceFrom
      );
    }

    if (filters.priceTo !== null) {
      updatedProducts = updatedProducts.filter(
        (product) => (product.discont_price || product.price) <= filters.priceTo
      );
    }

    if (filters.discounted) {
      updatedProducts = updatedProducts.filter(
        (product) => product.discont_price
      );
    }

    switch (filters.sortOrder) {
      case "newest":
        updatedProducts.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        break;
      case "high-low":
        updatedProducts.sort(
          (a, b) => (b.discont_price || b.price) - (a.discont_price || a.price)
        );
        break;
      case "low-high":
        updatedProducts.sort(
          (a, b) => (a.discont_price || a.price) - (b.discont_price || b.price)
        );
        break;
      default:
        break;
    }

    setFilteredProducts(updatedProducts);
  }, [filters, products]);

  if (loading) return <p css={loadingStyle}>Loading...</p>;
  if (error) return <p css={errorStyle}>Error: {error}</p>;

  return (
    <div css={container}>
      <Breadcrumb />
      <h2 css={headingStyle}>{categoryTitle || categoryId}</h2>

      <Filter onFilterChange={setFilters} />

      <div css={productsContainer}>
        {Array.isArray(filteredProducts) && filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Link
              to={`/product/${product.id}`}
              key={product.id}
              css={productCard}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div css={imageWrapper}>
                <img
                  src={`${BASE_URL}${product.image}`}
                  alt={product.title}
                  css={imageStyle}
                />
                {product.discont_price && (
                  <div css={discountBadge}>
                    -
                    {Math.round(
                      (1 - product.discont_price / product.price) * 100
                    )}
                    %
                  </div>
                )}
              </div>
              <div css={productInfo}>
                <div css={productName}>{product.title}</div>
                <div css={productPrice}>
                  {product.discont_price ? (
                    <>
                      <span css={currentPrice}>${product.discont_price}</span>
                      <span css={oldPrice}>${product.price}</span>
                    </>
                  ) : (
                    <span css={regularPrice}>${product.price}</span>
                  )}
                </div>
                <div
                  css={[
                    buttonWrapper,
                    hoveredProduct === product.id && buttonVisible,
                  ]}
                >
                  <ButtonAddToCart product={product} />
                </div>
              </div>
            </Link>
          ))
        ) : (
          <p>Products not found</p>
        )}
      </div>
    </div>
  );
};

export default CategorieProductsPage;
