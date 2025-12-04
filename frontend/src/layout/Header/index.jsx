/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import logo from "../../assets/img/logo.svg";
import cartIcon from "../../assets/img/cart_icon.svg";

const headerStyle = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 32px;
  background-color: #fff;
  border-bottom: 1px solid #dddddd;
`;

const logoStyle = css`
  width: 40px;
  height: 40px;
  margin: 40px 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  font-weight: bold;
  font-size: 20px;
`;

const navStyle = css`
  display: flex;
  gap: 24px;
`;

const linkStyle = css`
  text-decoration: none;
  color: #222;
  font-weight: 500;
  font-size: 16px;
  &:hover {
    color: #0057ff;
  }
`;

const cartContainer = css`
  position: relative;
  display: flex;
  align-items: center;
`;

const cartIconStyle = css`
  font-size: 24px;
  color: #222;
  cursor: pointer;
  &:hover {
    color: #0057ff;
  }
`;

const badgeStyle = css`
  position: absolute;
  top: 5px;
  left: -5px;
  background: #0d50ff;
  color: white;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
`;

const Header = () => {
  const totalQuantity = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <header css={headerStyle}>
      <div css={logoStyle}>
        <Link to="/">
          <img src={logo} alt="Logo" />
        </Link>
      </div>

      <nav css={navStyle}>
        <Link to="/" css={linkStyle}>
          Main Page
        </Link>
        <Link to="/categories" css={linkStyle}>
          Categories
        </Link>
        <Link to="/all-products" css={linkStyle}>
          All products
        </Link>
        <Link to="/discount-products" css={linkStyle}>
          All sales
        </Link>
      </nav>

      <Link to="/cart" css={cartContainer}>
        <img src={cartIcon} alt="Cart" css={cartIconStyle} />
        {totalQuantity > 0 && <div css={badgeStyle}>{totalQuantity}</div>}
      </Link>
    </header>
  );
};

export default Header;
