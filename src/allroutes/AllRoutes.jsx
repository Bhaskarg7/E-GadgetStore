import {  Routes, Route } from "react-router-dom";
import "../App.css";
import Cartpage from "../pages/cartpage/Cartpage";
import Homepage from "../pages/homepage/Homepage";
import Loginpage from "../pages/loginpage/Loginpage";
import Registrationpage from "../pages/registrationpage/Registrationpage";
import Allproductspage from "../pages/all-productspage/Allproductspage";
import Singleproductpage from "../pages/product-details/Singleproductpage";
import ErrorNotFound from "../components/ErrorNotFoundPage/ErrorNotFound";
import ScrollToTop from "../components/ScrollToTop";
import ContactPage from "../pages/ContactForm/contactform";
import Loginaccess from "../pages/LoginAccess/loginAccess";
import Sales from "../pages/SaleProducts/saleproducts";
import Allproductspage1 from "../pages/all-productspage1/Allproductspage1";
import ContactPage1 from "../pages/ContactForm1/contactform1";
import Singleproductpage1 from "../pages/product-details1/Singleproductpage1";
import CheckoutPage from "../pages/PaymentMethod/CheckoutPage";
import StripeCheckoutWrapper from "../components/Payment/Checkout";

const AllRoutes = ({
  productItems,
  cartItems,
  addToCart,
  shopItems,
  deleteFromCart,
  checkOut,
  removeFromCart,
  allProductsData,
}) => {
  return (
    // setting up all the routes here with react-router dom and sending necessary props to each child element all the routing is being done here
    // different components are being sent as elements when going for different routes they're stored in the pages folder
    <>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <Homepage
              productItems={productItems}
              cartItems={cartItems}
              addToCart={addToCart}
              shopItems={shopItems}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <Cartpage
              cartItems={cartItems}
              addToCart={addToCart}
              deleteFromCart={deleteFromCart}
              checkOut={checkOut}
              removeFromCart={removeFromCart}
            />
          }
        />
        <Route path="/login" element={<Loginpage cartItems={cartItems} />} />

        <Route
          path="/registration"
          element={<Registrationpage cartItems={cartItems} />}
        />
        <Route
          path="/all-products"
          element={
            <Allproductspage
              cartItems={cartItems}
              allProductsData={allProductsData}
              addToCart={addToCart}
            />
          }
        />
        <Route
          path="/all-products/:id"
          element={
            <Singleproductpage
              cartItems={cartItems}
              allProductsData={allProductsData}
              addToCart={addToCart}
            />
          }
        />
        {/* Catch-all route for 404 errors */}
        <Route path="*" element={<ErrorNotFound cartItems={cartItems} />} />
        <Route path="/contact" element={<ContactPage cartItems={cartItems} />} />
        <Route
          path="/home"
          element={
            <Loginaccess
              productItems={productItems}
              cartItems={cartItems}
              addToCart={addToCart}
              shopItems={shopItems}
            />
          }
        />
        <Route path="sale" element={<Sales cartItems={cartItems} />} />
        <Route
          path="/all-products1"
          element={
            <Allproductspage1
              cartItems={cartItems}
              allProductsData={allProductsData}
              addToCart={addToCart}
            />
          }
        />
        <Route path="/contact1" element={<ContactPage1 cartItems={cartItems} />} />
        <Route
          path="/all-products1/:id"
          element={
            <Singleproductpage1
              cartItems={cartItems}
              allProductsData={allProductsData}
              addToCart={addToCart}
            />
          }
        />
        <Route path="/pay" element={<CheckoutPage/>}/>
        <Route path="/pay1" element={<StripeCheckoutWrapper/>}/>
        </Routes>
    </>
  );
};

export default AllRoutes;
