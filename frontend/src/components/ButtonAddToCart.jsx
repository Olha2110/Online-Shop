import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../app/cartSlice";
import styled from "@emotion/styled";

const Button = styled.button`
  font-family: "Montserrat", sans-serif;
  background-color: ${(props) => (props.added ? "#fff" : "#0D50FF")};
  color: ${(props) => (props.added ? "#282828" : "#fff")};
  width: 85%;
  border: ${(props) => (props.added ? "1px solid #282828" : "none")};
  padding: 16px 32px;
  margin: 0 32px;
  border-radius: 5px;
  font-weight: 600;
  cursor: ${(props) => (props.added ? "default" : "pointer")};
  font-size: 20px;
  text-align: center;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background-color: ${(props) => (props.added ? "#f3f3f3" : "#282828")};
  }

  &:disabled {
    background-color: #fff;
    cursor: not-allowed;
  }
`;

const AddToCartButton = ({ product, className, quantity, onClick }) => {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(() => {
    return sessionStorage.getItem(`added-${product?.id}`) === "true";
  });

  useEffect(() => {
    const storedAdded = sessionStorage.getItem(`added-${product?.id}`);
    if (storedAdded === "true") {
      setAdded(true);
      setTimeout(() => {
        setAdded(false);
        sessionStorage.removeItem(`added-${product?.id}`);
      }, 5000);
    }
  }, [product?.id]);

  const handleClick = (event) => {
    event.preventDefault();

    if (!product || !product.id) {
      return;
    }

    dispatch(
      addToCart({
        id: product.id,
        name: product.title,
        price: product.discont_price || product.price,
        image: product.image,
        quantity: 1,
      })
    );

    setAdded(true);
    sessionStorage.setItem(`added-${product.id}`, "true");

    setTimeout(() => {
      setAdded(false);
      sessionStorage.removeItem(`added-${product.id}`);
    }, 5000);
  };

  return (
    <Button
      className={className}
      onClick={handleClick}
      added={added}
      disabled={added}
    >
      {added ? "Added" : "Add to Cart"}
    </Button>
  );
};

export default AddToCartButton;
