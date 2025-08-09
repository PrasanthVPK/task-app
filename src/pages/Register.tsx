import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveUser } from "../utils/auth";
import Button from "../components/Button/Button";
import { toast } from "react-toastify";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    saveUser({ name, email, password });
    toast.success("User Registered successfully!");
    navigate("/");
  };
  return (
    <form
      onSubmit={handleRegister}
      className="register-form d-flex flex-column"
      style={{ margin: "auto" }}
    >
      <h5 className="text-center">Register</h5>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="mt-2 mb-2"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="mt-2 mb-2"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="mt-2 mb-2"
      />
      <Button
        style={{
          backgroundColor: "#5fa8d3",
          border: "none",
          padding: "5px 15px",
        }}
        type="submit"
        className="mt-2 mb-2"
      >
        Register
      </Button>
    </form>
  );
};

export default Register;
