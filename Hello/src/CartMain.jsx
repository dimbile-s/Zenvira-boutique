
import React, { useState } from "react";
import { Link } from "react-router-dom";

function CartMain({ cart, setCart }) {

  const [step, setStep] = useState("cart");

  const [shipping, setShipping] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: ""
  });

  const [confirmedTotal, setConfirmedTotal] = useState(0);

  const increase = (id) => {
    setCart((oldCart) =>
      oldCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decrease = (id) => {
    setCart((oldCart) =>
      oldCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((oldCart) =>
      oldCart.filter((item) => item.id !== id)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleShipping = (e) => {
    e.preventDefault();

    setConfirmedTotal(total);
    setCart([]);
    setStep("success");
  };

  return (
    <div className="container py-5">

      {step === "cart" && (
        <>
          <h2 className="text-center mb-4">
            Your Shopping Cart 🛒
          </h2>

          {cart.length === 0 ? (
            <div className="text-center">
              <h4>Your cart is empty!</h4>

              <p>Please select a product to continue shopping.</p>

              <Link to="/" className="btn btn-primary">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  className="card mb-3 p-3"
                  key={item.id}
                >
                  <div className="row align-items-center">

                    <div className="col-md-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="img-fluid"
                        style={{
                          height: "120px",
                          width: "100%",
                          objectFit: "contain"
                        }}
                      />
                    </div>

                    <div className="col-md-3">
                      <h5>{item.name}</h5>
                      <p>₹{item.price}</p>
                    </div>

                    <div className="col-md-3">
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() => decrease(item.id)}
                      >
                        -
                      </button>

                      <span className="mx-3">
                        {item.quantity}
                      </span>

                      <button
                        className="btn btn-outline-secondary"
                        onClick={() => increase(item.id)}
                      >
                        +
                      </button>
                    </div>

                    <div className="col-md-3">
                      <p>
                        ₹{item.price * item.quantity}
                      </p>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>

                  </div>
                </div>
              ))}

              <div className="text-end mt-4">
                <h4>Total: ₹{total}</h4>

                <button
                  className="btn btn-success mt-2"
                  onClick={() => setStep("shipping")}
                >
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </>
      )}

      {step === "shipping" && (
        <>
          <h2 className="text-center mb-4">
            Shipping Details
          </h2>

          <form
            onSubmit={handleShipping}
            className="mx-auto"
            style={{ maxWidth: "550px" }}
          >

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Full Name"
              value={shipping.name}
              onChange={(e) =>
                setShipping({
                  ...shipping,
                  name: e.target.value
                })
              }
              required
            />

            <input
              type="tel"
              className="form-control mb-3"
              placeholder="Phone Number"
              pattern="[0-9]{10}"
              maxLength="10"
              value={shipping.phone}
              onChange={(e) =>
                setShipping({
                  ...shipping,
                  phone: e.target.value
                })
              }
              required
            />

            <textarea
              className="form-control mb-3"
              placeholder="Full Address"
              value={shipping.address}
              onChange={(e) =>
                setShipping({
                  ...shipping,
                  address: e.target.value
                })
              }
              required
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="City"
              value={shipping.city}
              onChange={(e) =>
                setShipping({
                  ...shipping,
                  city: e.target.value
                })
              }
              required
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Pincode"
              pattern="[0-9]{6}"
              maxLength="6"
              value={shipping.pincode}
              onChange={(e) =>
                setShipping({
                  ...shipping,
                  pincode: e.target.value
                })
              }
              required
            />

            <h4 className="mb-3">
              Total: ₹{total}
            </h4>

            <button
              type="submit"
              className="btn btn-success w-100"
            >
              Place Order
            </button>

            <button
              type="button"
              className="btn btn-secondary w-100 mt-2"
              onClick={() => setStep("cart")}
            >
              Back to Cart
            </button>

          </form>
        </>
      )}

      {step === "success" && (
        <div className="text-center py-5">

          <h2>Order Placed Successfully! 🎉</h2>

          <p>Thank you for choosing Zenvira Boutique.</p>

          <h4>Order Total: ₹{confirmedTotal}</h4>

          <Link to="/" className="btn btn-primary mt-3">
            Continue Shopping
          </Link>

        </div>
      )}

    </div>
  );
}

export default CartMain;
