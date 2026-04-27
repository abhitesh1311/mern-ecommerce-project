import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Productdetail from "./pages/Productdetail";
import ProductList from "./admin/Productlist";
import AddProduct from "./admin/Addproduct";
import EditProduct from "./admin/Editproduct";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import Checkout from "./pages/Checkout";
import Address from "./pages/Address";
import Payment from "./pages/Payment";

function Layout(){
  return(
    <>
    <Navbar/>
    <Outlet/>
    </>
  )
}
const router = createBrowserRouter([
 {
  element:<Layout/>,
  children:[
  { path: "/", element: <Home /> },
  { path: "/home", element: <Home /> },
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <Signup /> },
  { path: "/productdetail/:id", element: <Productdetail /> },
  { path: "/cart", element: <Cart /> },
  { path: "/checkout", element: <Checkout /> },
  { path: "/address", element: <Address /> },
  { path: "/payment", element: <Payment /> },

  { path: "/admin/products", element: <ProductList /> },
  { path: "/admin/addproduct", element: <AddProduct /> },
  { path: "/admin/products/edit/:id", element: <EditProduct /> },
  ]
 }
]);

export default function App() {
  return <RouterProvider router={router} />;
}