/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../app/productsSlice";
import { Link } from "react-router-dom";

const container = css`
  padding-left: 40px;
  padding-right: 40px;
  margin: 80px auto;
`;

const headerContainer = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  margin-bottom: 40px;
`;

const categoriesContainer = css`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 16px;
`;

const headingStyle = css`
  font-size: 64px;
  font-weight: bold;
  white-space: nowrap;
  margin-right: 20px;
`;

const line = css`
  flex-grow: 1;
  margin-top: 8px;
  height: 1px;
  background: #ddd;
`;

const allCategoriesButton = css`
  background: white;
  font-family: "Montserrat", sans-serif;
  border: 1px solid #ddd;
  padding: 8px 16px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
  color: #777;
  font-weight: 500;
  text-decoration: none;

  &:hover {
    background: #f5f5f5;
    border-color: #bbb;
  }
`;

const categoryCard = css`
  text-align: center;
  cursor: pointer;
  text-decoration: none;
  transition: transform 0.3s;
  display: flex;
  flex-direction: column;
  align-items: center;

  &:hover {
    transform: translateY(-5px);
  }
`;

const imageStyle = css`
  height: 100%;
  width: 90%;
  object-fit: cover;
`;

const categoryText = css`
  padding: 10px;
  font-size: 20px;
  font-weight: 500;
  color: #282828;
  text-align: center;
  margin-top: 16px;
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

const Categories = () => {
  const dispatch = useDispatch();
  const { categories, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  if (loading) return <p css={loadingStyle}>Загрузка...</p>;
  if (error) return <p css={errorStyle}>Ошибка: {error}</p>;

  return (
    <div css={container}>
      <div css={headerContainer}>
        <h2 css={headingStyle}>Categories</h2>
        <div css={line}></div>
        <Link to="/categories" css={allCategoriesButton}>
          All categories
        </Link>
      </div>
      <div css={categoriesContainer}>
        {categories.slice(0, 4).map((category) => (
          <Link
            to={`/category/${category.id}`}
            key={category.id}
            css={categoryCard}
          >
            <div key={category.id} css={categoryCard}>
              <img
                src={`${BASE_URL}${category.image}`}
                alt={category.title}
                css={imageStyle}
              />
              <p css={categoryText}>{category.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;
