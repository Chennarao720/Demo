import React from "react";
import DemoCarousel from "../Components/Coursel";

const Home = () => {
  return (
    <>
      <DemoCarousel />
      <div className="text-center mt-5">
        <h1 className="text-4xl font-bold text-gray- text-[teal] ">Welcome to Our Store 🛍️</h1>
        <p className="text-gray-600 mt-4 text-lg">
          Explore our latest collections for Men, Women, Kids & Electronics.
        </p>
      </div>
    </>
  );
};

export default Home;
