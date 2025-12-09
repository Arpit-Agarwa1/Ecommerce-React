import React from "react";
import ProductDetails from "./ProductDetails";
import App from "./App";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./AppLayout";
import About from "./About";
import Cart from "./Cart";
import EcomProvider from "./context/EcomProvider";
const navigator = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <App />,
      },
      {
        path: "product/:id",
        element: <ProductDetails />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
    ],
  },
]);
export default function Router() {
  return (
    <div>
      <EcomProvider>
        <RouterProvider router={navigator} />
      </EcomProvider>
    </div>
  );
}
