import React, { useState } from "react";
import "../../styles/login.css";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Password:", password);
    setEmail("");
    setPassword("");
  };
  return (
    <div className="main">
      <div className="sub-main">
        <form
          className="form"
          onSubmit={(e) => {
            submitHandler(e);
          }}
        >
          <input
            type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email id"
            className="email_form"
          />
          <input value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            name=""
            id=""
            placeholder="Enter your password"
            className="password_form"
          />
          <button className="login_btn">Log in</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
