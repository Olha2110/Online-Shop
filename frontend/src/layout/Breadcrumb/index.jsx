/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const breadcrumbStyle = css`
  display: flex;
  align-items: center;
  font-size: 16px;
  color: #777;
  margin-bottom: 20px;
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

const current = css`
  font-weight: 500;
  font-size: 16px;
  color: #282828;
  padding: 8px 16px;
  border-radius: 5px;
  border: 1px solid #dddddd;
  text-transform: capitalize;
`;

const separator = css`
  margin: 0;
`;

const Breadcrumb = () => {
  const location = useLocation();
  const [categories, setCategories] = useState({});
  const [products, setProducts] = useState({});

  useEffect(() => {
    axios
      .get("http://localhost:3333/categories/all")
      .then((response) => {
        const categoryMap = {};
        response.data.forEach((category) => {
          categoryMap[category.id] = category.title;
        });
        setCategories(categoryMap);
      })
      .catch(() => {});

    axios
      .get("http://localhost:3333/products/all")
      .then((response) => {
        const productMap = {};
        response.data.forEach((product) => {
          productMap[product.id] = {
            title: product.title,
            categoryId: product.categoryId,
          };
        });
        setProducts(productMap);
      })
      .catch(() => {});
  }, []);

  const pathSegments = location.pathname
    .split("/")
    .filter((segment) => segment);
  let breadcrumbs = [{ name: "Main Page", path: "/" }];

  if (location.pathname === "/all-products") {
    breadcrumbs.push({ name: "All Products", path: "" });
  } else if (location.pathname === "/discount-products") {
    breadcrumbs.push({ name: "Discount Products", path: "" });
  } else if (pathSegments.includes("product")) {
    const productId = pathSegments[pathSegments.indexOf("product") + 1];
    const product = products[productId];

    if (product) {
      const categoryTitle =
        categories[product.categoryId] || "Unknown Category";
      const categoryPath = `/category/${product.categoryId}`;

      breadcrumbs.push({ name: "Categories", path: "/categories" });
      breadcrumbs.push({ name: categoryTitle, path: categoryPath });
      breadcrumbs.push({ name: product.title, path: "" });
    }
  } else if (pathSegments.length === 2 && categories[pathSegments[1]]) {
    breadcrumbs.push({ name: "Categories", path: "/categories" });
    breadcrumbs.push({
      name: categories[pathSegments[1]],
      path: location.pathname,
    });
  } else {
    breadcrumbs.push({ name: "Categories", path: "/categories" });
  }

  return (
    <nav css={breadcrumbStyle}>
      {breadcrumbs.map((crumb, index) => (
        <span key={crumb.path || index}>
          {index > 0 && (
            <span css={separator}>
              <img src="/src/assets/img/separator.svg" />
            </span>
          )}
          {crumb.path ? (
            <Link to={crumb.path} css={linkStyle}>
              {crumb.name}
            </Link>
          ) : (
            <span css={current}>{crumb.name}</span>
          )}
        </span>
      ))}
    </nav>
  );
};

export default Breadcrumb;
