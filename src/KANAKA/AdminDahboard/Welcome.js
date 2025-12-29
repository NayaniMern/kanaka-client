import React from "react";
import useCallApi from "./CallApi";

const Welcome = () => {
  const enquiries = useCallApi(`https://kanaka-server.onrender.com/enquiries`);
  const collections = useCallApi(`https://kanaka-server.onrender.com/collections`);

  return (
    <>
      <div className="container p-5">
   
        <h1
          className="text-center fs-2 fw-bold mb-4"
          style={{ color: "#3B0008" }}
        >
          Welcome to KANAKA Jewellery Admin Dashboard
        </h1>

       
        <p
          className="text-center mb-5"
          style={{ fontSize: "18px", color: "black" }}
        >
          Manage all customer enquiries, gold collections, and
          handcrafted jewellery details from one place. Stay updated with your
          KANAKA showroom website performance.
        </p>

        <div className="row">
        
          <div className="col-lg-6 col-md-6 mb-3">
            <div
              className="card"
              style={{
                boxShadow: "0px 4px 25px rgba(212,175,55,0.35)",
                border: "1px solid #D4AF37",
                background: "#FFF8E7",
                borderRadius: "12px",
              }}
            >
              <div className="card-body text-center fw-bold">
                <h5 className="card-title fw-bold" style={{ color: "#3B0008" }}>
                  {enquiries.length}+ <i className="bi bi-chat-dots-fill"></i>
                </h5>

                <h5 className="card-title" style={{ color: "#ad800eff",fontWeight:"700",fontSize:"25px" }}>
                  Enquiries
                </h5>

                <p
                  
                  style={{ fontSize: "17px", color: "black" }}
                >
                  Total customer messages and product enquiries received from the
                  KANAKA website.
                </p>
              </div>
            </div>
          </div>

        
          <div className="col-lg-6 col-md-6 mb-3">
            <div
              className="card"
              style={{
                boxShadow: "0px 4px 25px rgba(212,175,55,0.35)",
                border: "1px solid #D4AF37",
                background: "#FFF8E7",
                borderRadius: "12px",
              }}
            >
              <div className="card-body text-center fw-bold">
                <h5 className="card-title fw-bold" style={{ color: "#3B0008" }}>
                  {collections.length}+{" "}
                  <i className="bi bi-gem"></i>
                </h5>

                <h5 className="card-title" style={{ color: "#ad800eff",fontWeight:"700",fontSize:"25px" }}>
                  Total Collections
                </h5>

                <p
                     style={{ fontSize: "17px", color: "black" }}
                >
                  Number of gold,  bridal, antique, and designer jewellery
                  items added to the KANAKA collection.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Welcome;
