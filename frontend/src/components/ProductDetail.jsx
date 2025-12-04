/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchProductById, fetchCategories } from "../app/productsSlice";
import Breadcrumb from "../layout/Breadcrumb";
import AddToCartButton from "../components/ButtonAddToCart";
import { addToCart } from "../app/cartSlice";
import Quantity from "./Quantity";

const BASE_URL = "http://localhost:3333";

const containerStyle = css`
  margin: 40px auto;
  padding: 20px;
  gap: 32px;
  background: #fff;
  border-radius: 12px;
`;

const productContainer = css`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  padding-top: 40px;
`;

const imageGalleryWrapper = css`
  display: flex;
  gap: 15px;
  align-items: flex-start;
`;

const imageGalleryStyle = css`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const imageThumbnailStyle = (selected) => css`
  width: 200px;
  height: auto;
  object-fit: cover;
  border-radius: 8px;
  cursor: pointer;
`;

const mainImageStyle = css`
  flex: 1;
  border-radius: 12px;
  object-fit: cover;
  width: 5%;
`;

const infoContainerStyle = css`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const titleStyle = css`
  font-size: 32px;
  font-weight: bold;
  color: #222;
`;

const priceContainerStyle = css`
  display: flex;
  align-items: center;
  font-size: 64px;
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

const descriptionStyle = css`
  font-size: 16px;
  line-height: 1.5;
  color: #444;
`;

const ProductDetail = () => {
  const { id } = useParams();
  const productId = parseInt(id, 10);
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!isNaN(productId)) {
      dispatch(fetchProductById(productId));
      dispatch(fetchCategories());
    }
  }, [dispatch, productId]);

  const product = useSelector((state) => state.products.productDetail);
  const loading = useSelector((state) => state.products.loading);
  const error = useSelector((state) => state.products.error);
  const categories = useSelector((state) => state.products.categories);

  const handleQuantityChange = (newQuantity) => {
    setQuantity(() => {
      return newQuantity;
    });
  };

  const handleAddToCart = () => {
    setQuantity((prevQuantity) => {
      if (!product) return prevQuantity;

      dispatch(
        addToCart({
          id: product.id,
          price: product.price,
          quantity: prevQuantity || 1,
        })
      );

      return prevQuantity;
    });
  };

  useEffect(() => {}, [quantity]);

  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (product?.image) {
      setSelectedImage(`${BASE_URL}${product.image}`);
    }
  }, [product]);

  const category =
    categories.find((cat) => cat.id === product?.categoryId) || {};
  const categoryTitle = category ? category.title : "Unknown Category";
  const title = product?.title || "No Title";
  const mainImage = product?.image ? `${BASE_URL}${product.image}` : null;
  const imageUrls = mainImage ? [mainImage, mainImage, mainImage] : [];
  const price = product?.discont_price || product?.price;
  const oldPrice = product?.discont_price ? product?.price : null;
  const discount = product?.discont_price
    ? Math.round((1 - product.discont_price / product.price) * 100)
    : null;
  const description = product?.description || "No description available.";

  if (loading) {
    return <h2 css={containerStyle}>Loading...</h2>;
  }
  if (error) {
    return <h2 css={containerStyle}>Error: {error}</h2>;
  }
  if (!product) {
    return <h2 css={containerStyle}>Product not found</h2>;
  }

  return (
    <div css={containerStyle}>
      <Breadcrumb />
      <div css={productContainer}>
        <div css={imageGalleryWrapper}>
          <div css={imageGalleryStyle}>
            {imageUrls.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${title} - ${index + 1}`}
                css={imageThumbnailStyle(selectedImage === img)}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
          <img src={selectedImage} alt={title} css={mainImageStyle} />
        </div>

        <div css={infoContainerStyle}>
          <h1 css={titleStyle}>{title}</h1>
          <div css={priceContainerStyle}>
            <span>${price}</span>
            {oldPrice && <span css={oldPriceStyle}>${oldPrice}</span>}
            {discount && <span css={discountBadgeStyle}>-{discount}%</span>}
          </div>
          <div css={quantityContainerStyle}>
            <Quantity
              initialQuantity={quantity}
              onQuantityChange={handleQuantityChange}
            />
            <AddToCartButton
              product={product}
              quantity={quantity}
              onClick={handleAddToCart}
            />
          </div>
          <p css={descriptionStyle}>{description}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
