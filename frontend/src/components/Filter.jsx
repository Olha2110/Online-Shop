/** @jsxImportSource @emotion/react */
import { useState, useEffect } from "react";
import { css } from "@emotion/react";

const Filter = ({ onFilterChange }) => {
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [discounted, setDiscounted] = useState(false);
  const [sortOrder, setSortOrder] = useState("default");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    onFilterChange({
      priceFrom: priceFrom ? Number(priceFrom) : null,
      priceTo: priceTo ? Number(priceTo) : null,
      discounted,
      sortOrder,
    });
  }, [priceFrom, priceTo, discounted, sortOrder, onFilterChange]);

  const containerStyle = css`
    display: flex;
    align-items: center;
    background: #fff;
    padding: 0 0 40px 0;
    border-radius: 8px;
    gap: 20px;
  `;

  const labelStyle = css`
    display: flex;
    align-items: center;
    gap: 16px;
    font-weight: 600;
    font-size: 20px;
  `;

  const checkboxLabelStyle = css`
    display: flex;
    align-items: center;
    gap: 16px;
    font-weight: 600;
    font-size: 20px;
    color: #282828;
    cursor: pointer;
    margin: 0 40px 0 40px;
  `;

  const checkboxContainer = css`
    position: relative;
    width: 36px;
    height: 36px;
  `;

  const checkboxHidden = css`
    opacity: 0;
    position: absolute;
    width: 0;
    height: 0;
  `;

  const checkboxCustom = css`
    width: 36px;
    height: 36px;
    border: 1px solid #dddddd;
    border-radius: 5px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    background: white;
    cursor: pointer;

    &::after {
      content: "";
      width: 14px;
      height: 8px;
      border-left: 2px solid transparent;
      border-bottom: 2px solid transparent;
      transform: rotate(-45deg);
      transition: all 0.2s ease;
    }
  `;

  const checkboxChecked = css`
    background: #007bff;
    border-color: #007bff;

    &::after {
      border-left: 2px solid white;
      border-bottom: 2px solid white;
    }
  `;

  const inputStyle = css`
    font-family: "Montserrat", sans-serif;
    width: 116px;
    padding: 8px 0 8px 16px;
    font-size: 16px;
    border: 1px solid #dddddd;
    border-radius: 4px;
    text-align: left;
  `;

  const selectContainer = css`
    position: relative;
    width: 220px;
  `;

  const selectButton = css`
    width: 100%;
    padding: 12px 16px;
    font-size: 16px;
    border: 1px solid #dddddd;
    border-radius: 8px;
    background: white;
    color: #282828;
    font-weight: 500;
    cursor: pointer;
    text-align: left;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: space-between;

    &:hover {
      background: #f8f8f8;
    }
  `;

  const dropdownMenu = css`
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background: white;
    border: 1px solid #dddddd;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    margin-top: 4px;
    z-index: 10;
    display: ${isDropdownOpen ? "block" : "none"};
  `;

  const dropdownItem = css`
    padding: 12px;
    font-size: 16px;
    color: #8b8b8b;
    font-weight: 100;
    cursor: pointer;
    transition: background 0.2s ease;

    &:hover {
      color: #282828;
      font-weight: 100;
    }
  `;

  const handleSelect = (value) => {
    setSortOrder(value);
    setIsDropdownOpen(false);
  };

  return (
    <div css={containerStyle}>
      <label css={labelStyle}>
        Price
        <input
          type="number"
          placeholder="from"
          value={priceFrom}
          onChange={(e) => setPriceFrom(e.target.value)}
          css={inputStyle}
        />
        <input
          type="number"
          placeholder="to"
          value={priceTo}
          onChange={(e) => setPriceTo(e.target.value)}
          css={inputStyle}
        />
      </label>

      <label css={checkboxLabelStyle}>
        Discounted items
        <div css={checkboxContainer}>
          <input
            type="checkbox"
            checked={discounted}
            onChange={(e) => setDiscounted(e.target.checked)}
            css={checkboxHidden}
          />
          <span css={[checkboxCustom, discounted && checkboxChecked]} />
        </div>
      </label>

      <label css={labelStyle}>
        Sorted
        <div css={selectContainer}>
          <div
            css={selectButton}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            {sortOrder === "default"
              ? "by default"
              : sortOrder === "newest"
              ? "newest"
              : sortOrder === "high-low"
              ? "price: high-low"
              : "price: low-high"}
            <span>▼</span>
          </div>
          <div css={dropdownMenu}>
            <div css={dropdownItem} onClick={() => handleSelect("default")}>
              by default
            </div>
            <div css={dropdownItem} onClick={() => handleSelect("newest")}>
              newest
            </div>
            <div css={dropdownItem} onClick={() => handleSelect("high-low")}>
              price: high-low
            </div>
            <div css={dropdownItem} onClick={() => handleSelect("low-high")}>
              price: low-high
            </div>
          </div>
        </div>
      </label>
    </div>
  );
};

export default Filter;
