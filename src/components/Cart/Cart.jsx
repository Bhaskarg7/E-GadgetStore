import "./Cart.css";
import { useNavigate } from "react-router-dom";

const Cart = ({ cartItems, addToCart, deleteFromCart, removeFromCart }) => {
  const navigate = useNavigate();
  
  const totalPrice = cartItems.reduce(
    (price, item) => price + item.qty * item.price,
    0
  );

  const handleCheckout = () => {
    navigate("/pay1", { state: { cartItems } });
  };

  return (
    <>
      <section className="cart-items">
        <div className="container cart-flex">
          <div className="cart-details">
            {cartItems.length === 0 && (
              <h1 className="no-items product">There are no items in the cart.</h1>
            )}
            {cartItems.map((item) => {
              const productQty = item.price * item.qty;
              return (
                <div className="cart-list product d_flex cart-responsive" key={item.id}>
                  <div className="img">
                    <img src={item.img} alt="Product" />
                  </div>
                  <div className="cart-details">
                    <h3>{item.name}</h3>
                    <h4>
                      Rs {item.price}.00 x {item.qty} = <span>Rs{productQty}.00</span>
                    </h4>
                  </div>
                  <div className="cart-items-function">
                    <button className="removeCart" onClick={() => removeFromCart(item)}>
                      <i className="fa-solid fa-xmark"></i>
                    </button>
                    <div className="cartControl d_flex">
                      <button className="inCart" onClick={() => addToCart(item)}>
                        <i className="fa fa-plus"></i>
                      </button>
                      <button className="delCart" onClick={() => deleteFromCart(item)}>
                        <i className="fa fa-minus"></i>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {cartItems.length > 0 && (
            <div className="cart-total product-cart">
              <h2>Cart Summary</h2>
              <div className="d_flex">
                <h4>Total Price:</h4>
                <h3>Rs {totalPrice}.00</h3>
              </div>
              <button className="checkout" onClick={handleCheckout}>
                Checkout Now!
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Cart;
