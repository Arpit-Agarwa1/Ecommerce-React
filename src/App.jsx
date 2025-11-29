import React, { useEffect, useState } from "react";
import axios from "axios";
import Products from "./Products";
import "./App.css";

export default function App() {
  useEffect(() => {
    fetchProduct();
  }, []);

  const [data, setData] = useState([]);

  async function fetchProduct() {
    try {
      let temp = await axios.get("https://fakestoreapi.com/products");
      let response = temp.data;

      setData(response);
    } catch (error) {
      console.log(error);
    }
  }
  console.log(data);

  return (
    <div>
      <Products data={data} />
    </div>
  );
}
