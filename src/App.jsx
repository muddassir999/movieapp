import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home.jsx";
import MoviesList from "./product.jsx";
import ContactPage from "./contact.jsx";
import AboutusPage from "./Aboutus.jsx";
import Login from './login.jsx';
import Cart from "./cart.jsx";
import CheckoutPage from "./Checkout.jsx";
import Layout from "./Layout.jsx";
import Register from "./register.jsx";
import Feature from "./feature.jsx";
import AdminUsers from "./Admin.jsx";
import ProductDetails from "./productdetail.jsx";
import Overview from "./Productoverview.jsx";
import MovieRelated from "./ProductRelated.jsx";
import MovieCasts from "./productcast.jsx";
import TvdetailsList from "./producttv.jsx";
import TvOverview from "./tvoverview.jsx";
import TvRelated from "./similartv.jsx";
import TvCasts from "./casttv.jsx";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="product" element={<MoviesList />} />
          <Route path="Aboutus" element={<AboutusPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="cart" element={<Cart />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="Checkout" element={<CheckoutPage />} />
          <Route path="feature" element={<Feature />} />

          <Route path="product/:id" element={<ProductDetails />}>
            <Route path="Productoverview" element={<Overview />} />
            <Route path="productcast" element={<MovieCasts />} />
            <Route path="ProductRelated" element={<MovieRelated />} />
          </Route>

          <Route path="Aboutus/:id" element={<TvdetailsList />}>
            <Route path="tvoverview" element={<TvOverview />} />
            <Route path="casttv" element={<TvCasts />} />
            <Route path="similartv" element={<TvRelated />} />
          </Route>

          <Route
            path="Admin"
            element={
                <AdminUsers />
            }
          />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
