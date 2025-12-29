import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginStatus } from "../../App";
import "./Admin.css"
import axios from "axios";

const Login = () => {
  const [details, setDetails] = useState({});
  const navigate = useNavigate();
  const [token, setToken] = useContext(loginStatus);

  const changeData = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(details);
    axios.post(`https://kanaka-server.onrender.com/login`,details)
  .then((res)=>{
    alert("Login Successfull");
    console.log(res.data);
    setToken(res.data.token)
  })
  .catch((err)=>{
    alert("Login Failed. Please Check Your Credentials.");
    console.log(err)
  })
  };
  if(token){
    navigate("/dashboard")
  }

  return (
    <div className="container ">
      <div
        className="col-lg-6 mt-5 mb-5 p-5 mx-auto admin "
        style={{
                                
          boxShadow: "0px 4px 25px rgba(212,175,55,0.35)",
          borderRadius: "15px",
        }}
      >
        <h3
          className="text-center fs-3 text-uppercase fw-bold mb-4"
          style={{ color: "black" }}
        >
          Admin Login
        </h3>

        <form onSubmit={submitHandler}>
          <input
            type="text"
            name="email"
            placeholder="Email Address"
            className="form-control mb-3"
            onChange={changeData}
            style={{
              border: "1px solid #C59D5F",        
              background: "#FFFDF6",              
            }}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control mb-3"
            onChange={changeData}
            style={{
              border: "1px solid #C59D5F",
              background: "#FFFDF6",
            }}
          />

          <input
            type="submit"
            value="Login"
            className="form-control mb-3"
            style={{
              color: "white",
              background: "#D4AF37",       
              border: "1px solid #B8860B",
              padding: "10px 20px",
              borderRadius: "25px",
              fontSize: "18px",
              fontWeight: "600",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          />
        </form>
      </div>
    </div>
  );
};

export default Login;
