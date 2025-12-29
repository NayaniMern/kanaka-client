import React, { useEffect, useState } from "react";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    let bag = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(bag);
  }, []);

  const saveCart = (newCart) => {
    localStorage.setItem("cart", JSON.stringify(newCart));
    setCart(newCart);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const increase = (index) => {
    let newCart = [...cart];
    newCart[index].qty += 1;
    saveCart(newCart);
  };

  const decrease = (index) => {
    let newCart = [...cart];

    if (newCart[index].qty > 1) {
      newCart[index].qty -= 1;
      saveCart(newCart);
    }
  };

  const removeItem = (index) => {
    let newCart = cart.filter((_, i) => i !== index);
    saveCart(newCart);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="container p-4">

      <h2 style={{ color: "#8B7500", fontWeight: "700" }}>
        Your Cart
      </h2>

      {cart.length === 0 && (
        <h4>No items in cart</h4>
      )}

      {cart.map((item, index) => (
        <div
          key={index}
          className="card p-3 my-3"
          style={{
            border: "2px solid #D4AF37",
            borderRadius: "12px",
            background: "#fff9e6"
          }}
        >
          <div className="row align-items-center">

            <div className="col-3">
              <img
                src={item.image}
                className="w-100"
                style={{ borderRadius: "10px" }}
                alt="error"
              />
            </div>

            <div className="col-6">
              <h4 style={{ color: "#8B7500" }}>{item.name}</h4>
              <p>₹ {item.price}</p>

              <div className="d-flex align-items-center">
                <button className="btn btn-sm btn-dark" onClick={() => decrease(index)}>
                  -
                </button>

                <span className="mx-3 fs-5">{item.qty}</span>

                <button className="btn btn-sm btn-dark" onClick={() => increase(index)}>
                  +
                </button>
              </div>
            </div>

            <div className="col-3 text-end">
              <button
                className="btn btn-danger"
                onClick={() => removeItem(index)}
              >
                Remove
              </button>
            </div>

          </div>
        </div>
      ))}

      {cart.length > 0 && (
        <h3
          className="text-end mt-4"
          style={{ color: "#000", fontWeight: "700" }}
        >
          Total: ₹ {total}
        </h3>
      )}
    </div>
  );
};

export default Cart;
