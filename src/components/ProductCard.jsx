import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";

const ProductCard = ({ product, latest }) => {
  const navigate = useNavigate();

  if (!product || !product.images || product.images.length === 0) {
    return <p>No image available</p>;
  }

  return (
    <div className="max-w-sm w-full mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Product Image */}
      <Link to={`/product/${product._id}`}>
        <div className="relative w-full h-64 bg-gray-100 flex items-center justify-center overflow-hidden">
          <img
            src={product.images[1]?.url || product.images[0].url}
            alt={product.title || "Product"}
            className="object-contain w-full h-full transition-transform duration-300 hover:scale-105"
          />
          {latest === "yes" && (
            <span className="absolute top-3 left-3 bg-green-600 hover:bg-black text-white text-xs font-semibold px-2 py-1 rounded-full shadow">
              NEW
            </span>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-4 text-center">
        <h3 className="text-lg font-semibold mb-1 text-gray-800 dark:text-white line-clamp-1">
          {product.title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
          {product.description}
        </p>
        <p className="mt-2 text-base font-bold text-gray-900 dark:text-white">
          ₹{product.price}
        </p>

        <div className="mt-4">
          <Button
            onClick={() => navigate(`/product/${product._id}`)}
            className="w-full"
          >
            View Product
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
