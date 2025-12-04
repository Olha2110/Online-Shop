/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../app/productsSlice";
import { Link } from "react-router-dom";

import Breadcrumb from "../layout/Breadcrumb";

const container = css`
  padding-left: 40px;
  padding-right: 40px;
  margin: 80px auto;
`;

const linkStyle = css`
  text-decoration: none;
  color: #8b8b8b;
  font-weight: 500;
  font-size: 16px;
  padding: 8px 16px;
  border-radius: 5px;
  border: 1px solid #dddddd;
  &:hover {
    color: #0057ff;
  }
`;

const breadcrumbStyle = css`
  display: flex;
  align-items: center;
  font-size: 16px;
  margin: 40px 0;
  color: #282828;
`;

const current = css`
  font-weight: 500;
  font-size: 16px;
  padding: 8px 16px;
  border-radius: 5px;
  border: 1px solid #dddddd;
`;

const separator = css`
  width: 16px; /* Длина линии */
  height: 1px; /* Толщина линии */
  background: #dddddd;
  display: inline-block;
  margin: 0;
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
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
`;

const headingStyle = css`
  font-size: 64px;
  font-weight: bold;
  white-space: nowrap;
  margin-right: 20px;
`;

const categoryCard = css`
  text-align: center;
  cursor: pointer;
  transition: transform 0.3s;
  display: flex;
  text-decoration: none;
  flex-direction: column;
  align-items: center;

  &:hover {
    transform: translateY(-5px);
  }
`;

const imageStyle = css`
  width: 100%;
  height: 100%;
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

const CategoriesPage = () => {
  const dispatch = useDispatch();
  const { categories, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  if (loading) return <p css={loadingStyle}>Загрузка...</p>;
  if (error) return <p css={errorStyle}>Ошибка: {error}</p>;

  return (
    <div css={container}>
      <Breadcrumb />
      <div css={headerContainer}>
        <h2 css={headingStyle}>Categories</h2>
      </div>
      <div css={categoriesContainer}>
        {categories.map((category) => (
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

export default CategoriesPage;
