/** @jsxImportSource @emotion/react */
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { css } from "@emotion/react";
import axios from "axios";
import petsImage from "../assets/img/sale_img.png";
import { applyDiscount } from "../app/cartSlice";

const container = css`
  background: linear-gradient(135deg, #2451c6, #0d50ff);
  color: white;
  padding: 32px 32px 0 40px;
  margin: 0 auto;
  border-radius: 12px;
  width: 100%;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 40px;
  position: relative;
`;

const contentWrapper = css`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 40px;
`;

const textSection = css`
  font-size: 68px;
  font-weight: bold;
  text-align: center;
  width: 100%;
`;

const imageContainer = css`
  flex: 0 0 60%;
  display: flex;
  justify-content: left;
  align-items: left;
`;

const formContainer = css`
  border-radius: 12px;
  color: white;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
`;

const inputStyle = css`
  padding: 16px;
  font-family: "Montserrat", sans-serif;
  border-radius: 8px;
  font-size: 20px;
  width: 100%;
  background: none;
  border: 1px solid #fff;
  color: white;
  ::placeholder {
    color: white;
  }
`;

const buttonStyle = css`
  background: white;
  font-family: "Montserrat", sans-serif;
  color: #282828;
  padding: 16px;
  border: none;
  border-radius: 8px;
  font-size: 20px;
  cursor: pointer;
  font-weight: bold;
  width: 100%;
  &:hover {
    background: #282828;
    color: white;
  }
`;

const petImage = css`
  height: auto;
`;

export default function DiscountForm() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const dispatch = useDispatch();
  const discount = useSelector((state) => state.cart.discount);

  const handleDiscount = () => {
    if (discount === 0) {
      dispatch(applyDiscount());
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await axios.post("/sale/send", formData);
      setMessage("Success! Discount applied.");
    } catch (error) {
      setMessage("Error sending data. Try again.");
    }

    setLoading(false);
  };

  return (
    <div css={container}>
      <div css={textSection}>5% off on the first order</div>
      <div css={contentWrapper}>
        <div css={imageContainer}>
          <img src={petsImage} alt="Pets" css={petImage} />
        </div>
        <form css={formContainer} onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            css={inputStyle}
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone number"
            css={inputStyle}
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            css={inputStyle}
            value={formData.email}
            onChange={handleChange}
            required
          />
          <button
            type="button"
            css={buttonStyle}
            disabled={loading || discount > 0}
            onClick={handleDiscount}
          >
            {loading ? "Processing..." : "Get a discount"}
          </button>
        </form>
      </div>
      {message && <p>{message}</p>}
    </div>
  );
}
