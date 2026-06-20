import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Home from "./home";
import Products from "./product";
import Cart from "./cart";
import "./App.css";

function App() {
  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem('users')) || [];
  });
  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem('currentUser')) || null;
  });

  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [signupUser, setSignupUser] = useState("");
  const [signupPass, setSignupPass] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
  }, [currentUser]);

  const handleLogin = () => {
    const found = users.find(
      (u) => u.username === loginUser && u.password === loginPass
    );
    if (found) {
      setCurrentUser(found);
      setMessage("");
    } else {
      setMessage("Invalid username or password.");
    }
  };

  const handleSignup = () => {
    if (users.find((u) => u.username === signupUser)) {
      setMessage("Username already exists.");
    } else {
      const newUser = { username: signupUser, password: signupPass };
      setUsers([...users, newUser]);
      setMessage("Sign up successful! You can now login.");
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return (
      <div className="container">
        <h1>ePharmacy</h1>

        <h2>Login</h2>
        <input
          placeholder="Username"
          value={loginUser}
          onChange={(e) => setLoginUser(e.target.value)}
        />
        <br />
        <input
          placeholder="Password"
          type="password"
          value={loginPass}
          onChange={(e) => setLoginPass(e.target.value)}
        />
        <br />
        <button onClick={handleLogin}>Login</button>

        <h3>Or Sign Up</h3>
        <input
          placeholder="New Username"
          value={signupUser}
          onChange={(e) => setSignupUser(e.target.value)}
        />
        <br />
        <input
          placeholder="New Password"
          type="password"
          value={signupPass}
          onChange={(e) => setSignupPass(e.target.value)}
        />
        <br />
        <button onClick={handleSignup}>Sign Up</button>

        <p className="message">{message}</p>
      </div>
    );
  }

  return (
    <Router>
      <div className="container">
        <h1>ePharmacy</h1>
        <nav>
        
  <div className="nav-links">
    <Link to="/">Home</Link>
    <Link to="/products">Products</Link>
    <Link to="/cart">Cart</Link>
  </div>
  <button className="logout-btn" onClick={handleLogout}>Logout</button>
</nav>



        <Routes>
          <Route path="/" element={<Home user={currentUser} />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


