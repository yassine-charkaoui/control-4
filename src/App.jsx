import { useEffect } from "react";
import { useDispatch } from "react-redux";
import "./App.css";
import Login from "./pages/login/Login";
import { authUser } from "./redux/features/authSlice";
import Products from "./pages/products/Products";
import { NavLink, Route, Routes } from "react-router-dom";
import ProductDetail from "./pages/products/ProductDetail";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(authUser());
  }, [dispatch]);

  return (
    <>
      <nav>
        <div className="navbar-container">
          <NavLink
            to={"/"}
            style={({ isActive }) => ({
              color: isActive ? "#fff" : "rgba(255, 255, 255, 0.8)",
            })}
          >
            🏠 Home
          </NavLink>
          <NavLink
            to={"/products"}
            style={({ isActive }) => ({
              color: isActive ? "#fff" : "rgba(255, 255, 255, 0.8)",
            })}
          >
            📦 Products
          </NavLink>
          <NavLink
            to={"/login"}
            style={({ isActive }) => ({
              color: isActive ? "#fff" : "rgba(255, 255, 255, 0.8)",
            })}
          >
            🔐 Login
          </NavLink>
        </div>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div className="app-container">
              <div className="home-page">
                <h1>Welcome to Our Store</h1>
                <p>Discover amazing products at great prices</p>
              </div>
            </div>
          }
        />
        <Route path="/products" element={<Products />} />
        <Route path="/login" element={<Login />} />
        <Route path="/products/:id" element={<ProductDetail />} />
      </Routes>
    </>
  );
}

// const Nav = () => {
//   return (
//     <nav>
//       <NavLink to={'/'} style={({ isActive }) => ({ color: isActive ? 'red' : 'black'})}>home</NavLink>
//       <NavLink to={'/login'} style={({ isActive }) => ({ color: isActive ? 'red' : 'black'})}>login</NavLink>
//       <NavLink to={'/products'} style={({ isActive }) => ({ color: isActive ? 'red' : 'black'})}>products</NavLink>
//     </nav>
//   )
// }

export default App;
