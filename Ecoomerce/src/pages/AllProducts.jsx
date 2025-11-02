import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useNavigate } from "react-router-dom";
import CountUp from "react-countup";

const AllProducts = () => {
  let [products, setProducts] = useState([]);
  let navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let { data } = await axios.get("https://fakestoreapi.com/products");
        setProducts(data);
      } catch (error) {
        toast.error("Failed to load products!");
      }
    };
    fetchProducts();
  }, []);

  const renderSkeletonCard = () => (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden animate-pulse flex flex-col">
      <div className="h-64 flex items-center justify-center bg-gray-50 p-4">
        <Skeleton height="100%" width="100%" />
      </div>
      <div className="p-4 flex flex-col justify-between flex-grow text-center">
        <Skeleton height={20} width="80%" className="mb-2" />
        <Skeleton height={15} width="60%" className="mb-2" />
        <Skeleton height={20} width="40%" className="mb-4" />
        <Skeleton height={35} width="70%" className="mx-auto" />
      </div>
    </div>
  );

  return (
    <div className="bg-gray-100 min-h-screen p-8 pb-24">
      <h1 className="text-3xl font-bold text-center mb-8">🛍️ All Products</h1>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.length > 0 ? (
          products.map(({ id, image, price, title, category }) => (
            <div
              key={id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-transform transform hover:scale-105 flex flex-col"
            >
              <div className="h-64 flex items-center justify-center bg-gray-50 p-4">
                <img
                  src={image}
                  alt={title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="p-4 flex flex-col justify-between flex-grow text-center">
                <h2 className="text-lg font-semibold text-gray-800 line-clamp-2 mb-2">
                  {title}
                </h2>
                <p className="text-sm text-gray-500 mb-2 capitalize">
                  {category}
                </p>
                <CountUp
                  className="text-xl font-bold text-green-600 mb-4"
                  prefix="$"
                  start={0}
                  end={price}
                  duration={1}
                />
                <button
                  className="bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg font-semibold transition-all"
                  onClick={() => navigate(`/details/${id}`)}
                >
                  View Product
                </button>
              </div>
            </div>
          ))
        ) : (
          <SkeletonTheme baseColor="#e0e0e0" highlightColor="#f5f5f5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i}>{renderSkeletonCard()}</div>
            ))}
          </SkeletonTheme>
        )}
      </section>

      <ToastContainer position="top-center" />
    </div>
  );
};

export default AllProducts;
