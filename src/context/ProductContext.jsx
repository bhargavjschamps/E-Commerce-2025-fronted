import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { server } from "@/main";
const productContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [newProd, setNewProd] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [categories, setCategories] = useState([]);

  async function fetchProducts() {
    setLoading(true);
    try {
      const res = await axios.get(
        `${server}/api/product/all?search=${search}&category=${category}&sortByPrice=${price}&page=${page}`
      );
      setProducts(res.data.products);
      setNewProd(res.data.newProduct);
      setCategories(res.data.categories);
      setTotalPages(res.data.totalPages);
      // console.log("product---->", products);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }
 const [product, setProduct] = useState([])
 const [relatedProduct, setRelatedProduct] = useState([])

  async function fetchProduct(id){
    setLoading(true);
    try {
      const res = await axios.get(`${server}/api/product/${id}`)
      setProduct(res.data.product)
       setRelatedProduct(res.data. relatedProduct)
    } catch (error) {
      console.log(error);
      setLoading(false)
    }
    finally {
    setLoading(false); // ✅ Yeh line important hai
  }
  }
  useEffect(() => {
    fetchProducts();
  }, [search, category, price, page]);

  return (
    <productContext.Provider
      value={{
        loading,
        products,
        newProd,
        search,
        setSearch,
        categories,
        category,
        setCategory,
        totalPages,
        price,
        setPrice,
        page,
        setPage,
        fetchProduct,
        fetchProducts,
        product,
      relatedProduct

      }}
    >
      {children}
    </productContext.Provider>
  );
};

export const ProductData = () => useContext(productContext);
