import React from "react";
import Banner from "../layout/Banner";
import Categories from "../components/Categories";
import DiscountForm from "../components/DiscountForm";
import SaleSection from "../components/SaleSection";

const HomePage = () => {
  return (
    <>
      <Banner />
      <Categories />
      <DiscountForm />
      <SaleSection />
    </>
  );
};

export default HomePage;
