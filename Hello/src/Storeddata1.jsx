
import React, { useState } from "react";
import List from "./List";
import "./Storeddata1.css";

function Storeddata1() {

  const [page, setPage] = useState("register");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [LoggedUser, setLoggedUser] = useState(null);

  // EMAIL VALIDATION
  const validateEmail = (value) => {
    return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(value.trim());
  };


  // REGISTER FUNCTION
  const register = () => {

    if (name.trim() === "" || email.trim() === "" || password === "") {
      alert("Please fill all the fields.");
      return;
    }

    if (!validateEmail(email)) {
      return;
    }

    const user = {
      name: name,
      email: email.trim(),
      password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration successful!");

    setName("");
    setEmail("");
    setPassword("");

    setPage("login");
  };


  // LOGIN FUNCTION
  const login = () => {

    if (loginEmail.trim() === "" || loginPassword === "") {
      alert("Please fill all the fields.");
      return;
    }

    if (!validateEmail(loginEmail)) {
      return;
    }

    const storedData = localStorage.getItem("user");

    if (storedData === null) {
      alert("No user found. Please register first.");
      setPage("register");
      return;
    }

    const user = JSON.parse(storedData);

    if (
      loginEmail.trim().toLowerCase() === user.email.toLowerCase() &&
      loginPassword === user.password
    ) {

      setLoggedUser(user);

      alert("Login successful!");

      setPage("List");

    } else {

      alert("Invalid email or password.");

    }
  };


  // REGISTER PAGE
  if (page === "register") {

    return (

      <div className="auth-container">

        <div className="auth-card">

          <h1>Register</h1>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              register();
            }}
          >

            {/* NAME */}

            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <br /><br />


            {/* EMAIL */}

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={(e) => e.currentTarget.reportValidity()}
              pattern="[a-zA-Z0-9._%+-]+@gmail\.com"
              title="Please enter an email ending with @gmail.com"
              required
            />

            <br /><br />


            {/* PASSWORD */}

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <br /><br />


            <button type="submit">
              Register
            </button>

          </form>

          <br />

          <p>Already Registered</p>

          <button onClick={() => setPage("login")}>
            Go to Login
          </button>

        </div>

      </div>

    );
  }


  // LOGIN PAGE
  if (page === "login") {

    return (

      <div className="auth-container">

        <div className="auth-card">

          <h1>Login</h1>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              login();
            }}
          >

            {/* EMAIL */}

            <input
              type="email"
              placeholder="Enter Email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              onBlur={(e) => e.currentTarget.reportValidity()}
              pattern="[a-zA-Z0-9._%+-]+@gmail\.com"
              title="Please enter an email ending with @gmail.com"
              required
            />

            <br /><br />


            {/* PASSWORD */}

            <input
              type="password"
              placeholder="Enter Password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              required
            />

            <br /><br />


            <button type="submit">
              Login
            </button>

          </form>

          <br />

          <p>Not Registered</p>

          <button onClick={() => setPage("register")}>
            New User? Register
          </button>

        </div>

      </div>

    );
  }


  // MAIN WEBSITE PAGE
  if (page === "List") {
    return <List user={LoggedUser} />;
  }

  return null;
}

export default Storeddata1;
