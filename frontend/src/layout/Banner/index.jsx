/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { Link } from "react-router-dom";

import bgImage from "../../assets/img/bg_img.png";

const bannerStyle = css`
  position: relative;
  width: 100%;
  height: 600px;
  min-height: 600px;
  background: url(${bgImage}) center/cover no-repeat;
  display: flex;
  align-items: center;
  padding: 0 40px;
  justify-content: flex-start;
  color: white;
  text-align: left;

  @media (max-width: 768px) {
    min-height: 450px;
  }
`;

const overlayStyle = css`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
`;

const contentStyle = css`
  position: relative;
  z-index: 2;
  max-width: 80%;
`;

const headingStyle = css`
  font-size: 96px;
  font-weight: bold;
  margin-bottom: 15px;

  @media (max-width: 768px) {
    font-size: 28.8px;
  }
`;

const buttonStyle = css`
  display: inline-block;
  background-color: #007bff;
  color: white;
  text-decoration: none;
  padding: 10px 20px;
  margin: 40px 0;
  font-size: 16px;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background-color: #282828;
  }
`;

const Banner = () => {
  return (
    <div css={bannerStyle}>
      <div css={overlayStyle}></div>
      <div css={contentStyle}>
        <h1 css={headingStyle}>Amazing Discounts on Pets Products!</h1>
        <a href="/discount-products" css={buttonStyle}>
          Check out
        </a>
      </div>
    </div>
  );
};

export default Banner;
