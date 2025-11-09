import Loading from "@/components/Loading";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CartData } from "@/context/CartContext";
import { ProductData } from "@/context/ProductContext";
import { UserData } from "@/context/UserContext";
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

const ProductPage = () => {
  const { fetchProduct, product,  relatedProduct, loading } = ProductData();
  const {addToCart} = CartData()
  const { id } = useParams();
  const { isAuth } = UserData();

  useEffect(() => {
    if (id) fetchProduct(id);
  }, [id]);

  if (loading) return <Loading />;

  if (!product) {
    return (
      <div className="text-center py-10 text-lg text-gray-600">
        Product not found.
      </div>
    );
  }

  const addToCartHandler = ()=>{
       addToCart(id)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {product && (
        <div className="flex flex-col lg:flex-row items-start gap-20">
          {/* Carousel Section */}
          <div className="w-full md:w-[650px]">
            <Carousel>
              <CarouselContent>
                {product.images && product.images.length > 0 ? (
                  product.images.map((image, index) => (
                    <CarouselItem key={index}>
                      <img
                        src={image.url}
                        alt={`product-${index}`}
                        className="w-full rounded-md object-cover"
                      />
                    </CarouselItem>
                  ))
                ) : (
                  <p>No images available</p>
                )}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>

          {/* Product Info Section */}
          <div className="w-full lg:w-1/2 space-y-4">
            <h1 className="text-2xl font-bold">{product.title}</h1>
            <p className="text-lg">{product.description}</p>
            <p className="text-xl font-semibold"> ₹ {product.price}</p>
            {isAuth ? (
              <>
                {product.stock <= 0 ? (
                  <p className="text-red-600 text-2xl">Out of Stock</p>
                ) : (
                  <Button onClick={addToCartHandler}>Add To Cart</Button>
                )}
              </>
            ) : (
              <p className="text-blue-500">
                Please Login to add something in cart
              </p>
            )}
          </div>
        </div>
      )}


      {relatedProduct?.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-bold mb-4">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {relatedProduct.map((e) => (
              <ProductCard key={e._id} product={e} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductPage;
