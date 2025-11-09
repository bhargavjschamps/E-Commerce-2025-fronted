import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CartData } from "@/context/CartContext";
import { ShoppingCart, Trash, Minus, Plus } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, totalItem, subTotal, updateCart, removeFromCart } = CartData();
  const navigate = useNavigate();

  const updateCartHandler = async (action, id) => {
    await updateCart(action, id);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Your Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center py-20">
          <div className="flex flex-col items-center justify-center gap-4">
            <ShoppingCart size={40} className="text-gray-400" />
            <p className="text-xl text-gray-600">Your cart is empty</p>
            <Button onClick={() => navigate("/products")}>Shop Now</Button>
          </div>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((e) => (
              <div
                key={e._id}
                className="flex flex-col sm:flex-row gap-4 items-center sm:items-start p-4 border rounded-md shadow-sm"
              >
                {/* Product Image */}
                <img
                  src={
                    e.product.images?.[1]?.url ||
                    e.product.images?.[0]?.url ||
                    "/fallback.jpg"
                  }
                  alt={e.product.title}
                  className="w-full sm:w-24 sm:h-24 object-cover rounded-md cursor-pointer"
                  onClick={() => navigate(`/product/${e.product._id}`)}
                />

                {/* Product Info */}
                <div className="flex-1 w-full sm:w-auto text-center sm:text-left">
                  <h2
                    className="text-lg font-semibold cursor-pointer hover:underline"
                    onClick={() => navigate(`/product/${e.product._id}`)}
                  >
                    {e.product.title}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    ₹{e.product.price} per item
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center justify-center sm:justify-start mt-3 gap-2">
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => updateCartHandler("dec", e._id)}
                    >
                      <Minus size={16} />
                    </Button>
                    <span className="w-8 text-center font-medium">{e.quauntity}</span>
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => updateCartHandler("inc", e._id)}
                    >
                      <Plus size={16} />
                    </Button>
                  </div>
                </div>

                {/* Delete Button */}
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-red-500"
                  onClick={() => removeFromCart(e._id)}
                >
                  <Trash size={20} />
                </Button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="p-6 rounded-lg border shadow-md space-y-4">
            <h2 className="text-xl font-semibold">Order Summary</h2>
            <Separator />
            <div className="space-y-2 text-sm text-gray-700">
              <div className="flex justify-between">
                <span>Total Items</span>
                <span>{totalItem}</span>
              </div>
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subTotal}</span>
              </div>
            </div>
            <Separator />
            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span>₹{subTotal}</span>
            </div>
            <Button
              className="w-full mt-4"
              onClick={() => navigate("/checkout")}
              disabled={cart.length === 0}
            >
              Proceed to Checkout
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
