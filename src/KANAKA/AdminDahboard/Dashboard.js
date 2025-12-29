import React, { useEffect, useContext, useState } from "react";
import Welcome from "./Welcome";

import ViewEnquiries from "./ViewEnquiries";

import { loginStatus } from "../../App";

import ViewCollections from "./ViewCollections";
import AddCollections from "../AddCollections";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Dashboard = () => {
  const [view, setView] = useState("");
  const [token, setToken] = useContext(loginStatus);
  const [user, setUser] = useState({});
  const navigate = useNavigate();
  useEffect(() => {
    if (token === "") {
      navigate("/admin");
    } else {
    }
    axios
      .get("https://kanaka-server.onrender.com/dashboard", {
        headers: {
          "x-token": token,
        },
      })
      .then((res) => {
        setUser(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [token, navigate]);

  const dashboardView = () => {
    if (view === "") {
      return <Welcome />;
    } else if (view === "addCollections") {
      return <AddCollections />;
    } else if (view === "viewCollections") {
      return <ViewCollections />;
    } else if (view === "viewEnquiries") {
      return <ViewEnquiries />;
    } else {
      return <h1>Invalid View</h1>;
    }
  };

  if (token === "") {
    navigate("/admin");
  } else {
    return (
      <div className="container-fluid">
        <div className="row dashboard ">
          <aside className="col-lg-3 main ">
            <h1 className="fs-3 fw-bolder" style={{ color: "black" }}>
              Welcome {user.name}
            </h1>
            <h3
              className="mb-4 "
              style={{
                color: "#3B2A21",
                cursor: "pointer",
                textTransform: "uppercase",
                fontSize: "30px",
                fontWeight: "800",
              }}
              onClick={() => setView("")}
            >
              Admin Dashboard
            </h3>

            <button onClick={() => setView("addCollections")}>
              Add Collections
            </button>

            <button onClick={() => setView("viewCollections")}>
              View Collections
            </button>

            <button onClick={() => setView("viewEnquiries")}>
              View Enquiries
            </button>

            <button onClick={() => setToken("")}>Logout</button>
          </aside>
          <div className="col-lg-9  overflow-x-auto admin">
            {dashboardView()}
          </div>
        </div>
      </div>
    );
  }
};

export default Dashboard;
