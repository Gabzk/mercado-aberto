"use client";

import Navbar from "@/src/components/layout/navbar";
import ShopLayout from "./layout";
import ProductCard from "@/src/components/products/product-card";
import axios from "axios";
import { useState, useEffect } from "react";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <ShopLayout>
        <Navbar />
        <div className="flex items-center justify-center min-h-[50vh]">
          <p className="text-xl">Carregando produtos...</p>
        </div>
      </ShopLayout>
    );
  }

  return (
    <ShopLayout>
      <Navbar />
      <div className="grid grid-cols-5 w-2/3 gap-4 p-4">
        {products.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </ShopLayout>
  );
}
