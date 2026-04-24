import { useSelector } from "react-redux";
import StripeCheckoutWrapper from "../../components/Payment/Checkout";

const CheckoutPage = () => {
  const cartItems = useSelector((state) => state.cart.items); // ✅ Fetch cart items from Redux
  const user = useSelector((state) => state.auth.user); // ✅ Fetch user details from Redux

  return <StripeCheckoutWrapper cartItems={cartItems} user={user} />;
};

export default CheckoutPage;
