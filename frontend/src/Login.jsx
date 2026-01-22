import React from "react";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

const Login = () => {
  const { user } = useContext(AuthContext);

  const handleLogin = () => {
    window.location.href = "http://localhost:5000/auth/google";
  };

  const handleLogout = () => {
    window.location.href = "http://localhost:5000/auth/logout";
  };
  return (
    <div>
      {user ? (
        <div>
          <h2>Welcome {user.username}</h2>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <div>
          <button onClick={handleLogin}>Login</button>
        </div>
      )}
    </div>
  );
};

export default Login;
