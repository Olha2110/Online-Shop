/** @jsxImportSource @emotion/react */
import React from "react";
import { css } from "@emotion/react";
import { Link } from "react-router-dom";

const container = css`
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 32px;
  justify-content: center;
  align-items: center;
`;

const imageStyle = css`
  margin-top: 80px;
`;

const titleStyle = css`
  font-size: 64px;
  color: #282828;
  margin: 32px 0 16px 0;
`;

const textStyle = css`
  font-size: 20px;
  color: #8b8b8b;
  margin-top: 16px;
  text-align: center;
  font-weight: 500;
`;

const buttonStyle = css`
  margin-top: 20px;
  padding: 16px 56px;
  font-size: 20px;
  color: #fff;
  background-color: #0d50ff;
  border: none;
  border-radius: 5px;
  text-decoration: none;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background-color: #282828;
  }
`;

const NotFound = () => {
  return (
    <div css={container}>
      <div css={imageStyle}>
        <img src="/src/assets/img/404_img.png" />
      </div>
      <h1 css={titleStyle}>Page Not Found</h1>
      <p css={textStyle}>
        We’re sorry, the page you requested could not be found. <br />
        Please go back to the homepage.
      </p>
      <Link to="/" css={buttonStyle}>
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
