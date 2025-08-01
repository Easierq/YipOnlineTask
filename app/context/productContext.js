import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const stored = await AsyncStorage.getItem("products");
        if (stored) {
          setProducts(JSON.parse(stored));
        }
      } catch (error) {
        console.error("Failed to load products from storage", error);
      }
    };

    loadProducts();
  }, []);

  useEffect(() => {
    const saveProducts = async () => {
      try {
        await AsyncStorage.setItem("products", JSON.stringify(products));
      } catch (error) {
        console.error("Failed to save products to storage", error);
      }
    };

    saveProducts();
  }, [products]);

  const addProduct = (product) => {
    if (products.length >= 5) return false;
    setProducts([...products, product]);
    return true;
  };

  const resetProducts = async () => {
    setProducts([]);
    try {
      await AsyncStorage.removeItem("products");
    } catch (error) {
      console.error("Failed to clear storage", error);
    }
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, resetProducts }}>
      {children}
    </ProductContext.Provider>
  );
};
