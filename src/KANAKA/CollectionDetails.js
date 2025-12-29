import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import axios from "axios";

const CollectionDetails = () => {
  const { id } = useParams();
  const [item, setItem] = useState("");

  useEffect(() => {
    axios
      .get(`https://kanaka-server.onrender.com/collections/${id}`)
      .then((res) => setItem(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const addToCart = () => {
    let bag = JSON.parse(localStorage.getItem("cart")) || [];

    let sameItem = bag.find((p) => p.id === item.id);

    if (sameItem) {
      sameItem.qty += 1;
    } else {
      bag.push({ ...item, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(bag));

    window.dispatchEvent(new Event("cartUpdated"));
    alert("Item Added to Cart!");
  };
  return (
    <>
      <div className="container mt-4">
        <p style={{ fontSize: "20px", fontWeight: "600" }}>
          <span>
            <NavLink
              to="/Collections"
              style={{ textDecoration: "none", color: "#8B7500" }}
            >
              Jewellery Collections
            </NavLink>
          </span>
          <span
            style={{
              color: "#C4A484",
              fontWeight: "800",
              margin: "0 8px",
            }}
          >
            →
          </span>
          <span style={{ color: "#cf7734ff" }}>Collection Details</span>
        </p>
      </div>

      <div className="container p-5">
        <div className="row align-items-start">
          <div className="col-lg-6">
            <img
              src={item.image}
              alt="jewellery"
              className="w-100"
              style={{
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              }}
            />
          </div>

          <div className="col-lg-6 mt-4 mt-lg-0">
            <h2
              style={{
                color: "#8B7500",
                fontSize: "35px",
                fontWeight: "700",
                textAlign: "center",
                marginBottom: "20px",
              }}
            >
              {item.name}
            </h2>

            <p
              style={{ textAlign: "justify", color: "black", fontSize: "18px" }}
            >
              {item.description}
            </p>

            <p
              className="btn me-2 fs-6"
              style={{
                background: "#D4AF37",
                color: "white",
                fontWeight: "600",
              }}
            >
              Category: {item.category}
            </p>

            <p
              className="btn me-2 fs-6"
              style={{
                background: "#8B7500",
                color: "white",
                fontWeight: "600",
              }}
            >
              Price: ₹ {item.price}
            </p>

            <p
              className="btn me-2"
              style={{
                background: "#A67B5B",
                color: "white",
                fontWeight: "600",
              }}
            >
              Purity: {item.purity}
            </p>

            <p
              className="btn"
              style={{
                background: "#5C4033",
                color: "white",
                fontWeight: "600",
              }}
            >
              Weight: {item.weight}
            </p>

            <h3 className="fw-bold mt-4" style={{ color: "#8B7500" }}>
              Features :
            </h3>
            <ul className="fs-5">
              {item.features &&
                item.features.map((f, index) => <li key={index}>{f}</li>)}
            </ul>

            <button
              onClick={addToCart}
              className="btn"
              style={{
                background: "#816d09ff",
                color: "white",
                fontWeight: "700",
                padding: "10px 20px",
                borderRadius: "8px",
                marginTop: "15px",
                fontSize: "18px",
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CollectionDetails;
