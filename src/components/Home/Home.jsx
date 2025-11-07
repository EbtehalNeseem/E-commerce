import React, { useEffect, useState } from "react";
import api from "../../js/axiosInstance"; 

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        
        const response = await api.get(
          "https://e-commarce-website-eight.vercel.app/api/v1/product/get-all-product?keyword=sweet"
        );
        setProducts(response.data.products);
        console.log(response.data.products);
        
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p className="text-center text-gray-600">جارِ التحميل...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">🛍️Product List :</h1>
      <div className="grid grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product._id} className="border rounded-xl p-4 shadow-md hover:shadow-lg transition">
            <img
              src={product.Image.url}
              alt={product.title}
              className="w-full h-40 object-cover rounded-lg mb-3"
            />
            <h2 className="text-lg font-semibold">{product.title}</h2>
            <p className="text-gray-500">{product.price} EGP</p>
          </div>
        ))}
      </div>
    </div>
  );
}
