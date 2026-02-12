// src/services/productService.js
import axios from "axios";

const BASE_URL = "https://api.escuelajs.co/api/v1";

export const getAllProducts = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/products`);
    return res.data;
  } catch (err) {
    console.error("Failed to fetch products", err);
    throw err;
  }
};