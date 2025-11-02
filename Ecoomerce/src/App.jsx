import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Layouts
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

// Pages
import Home from "./Home";
import AllProducts from "./AllProducts";
import Men from "./Men";
import Women from "./Women";
import Jewelery from "./Jewelery";
import Electronics from "./Electronics";
import Cart from "./Cart";
import Address from "./Address";
import Addnewadress from "../Components/curd/Addnewadress";
import EditAdress from "../Components/curd/EditAdress";
import Details from "./Details";
import Delivery from "./Delivery";
import Confirmation from "./Confirmation";
import Login from "./Login";
import Register from "./Register";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [{ path: "/", element: <Home /> }],
  },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      { path: "allproducts", element: <AllProducts /> },
      { path: "men", element: <Men /> },
      { path: "women", element: <Women /> },
      { path: "kids", element: <Jewelery /> },
      { path: "access", element: <Electronics /> },
      { path: "cart", element: <Cart /> },
      { path: "address", element: <Address /> },
      { path: "addnewaddress", element: <Addnewadress /> },
      { path: "editaddress/:id", element: <EditAdress /> },
      { path: "details/:id", element: <Details /> },
      { path: "delivery/:id", element: <Delivery /> },
      { path: "confirm", element: <Confirmation /> },
    ],
  },
]);

const App = () => <RouterProvider router={router} />;
export default App;
