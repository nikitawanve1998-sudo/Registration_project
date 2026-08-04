import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div>
      <button onClick={() => navigate("/")}>
        Go to the Home page
      </button>
    </div>
  );
};

export default Login;