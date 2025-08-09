import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button/Button";
import Modal from "../components/Modal/Modal";
import { getUser, saveToken } from "../utils/auth";
import Register from "./Register";
import { toast } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isModalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const savedUser = getUser();

    if (!savedUser) {
      toast.error("No user registered yet!");
      return;
    }

    if (savedUser.email === email && savedUser.password === password) {
      saveToken("dummy_token");
      navigate("/dashboard");
    } else {
      toast.error("Invalid Details");
    }
  };

  return (
    <>
      <div className="login-card p-5">
        <div className="card" style={{ width: "18rem" }}>
          <div className="card-body">
            <h5 className="card-title mt-2 mb-2">Welcome!</h5>
            <form
              onSubmit={handleLogin}
              className="d-flex flex-column login-form"
              style={{ maxWidth: "300px", margin: "auto" }}
            >
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-2 mb-2 pt-1 pb-1 px-2"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-2 mb-2 pt-1 pb-1 px-2"
              />
              <Button
                style={{
                  backgroundColor: "#5fa8d3",
                  border: "none",
                  padding: "5px 15px",
                }}
                className="mt-2 mb-2"
                type="submit"
              >
                Login
              </Button>
            </form>

            <div className="text-center mt-2 mb-2">
              <span>
                Not a User yet?{" "}
                <a
                  href="#"
                  style={{ cursor: "pointer", color: "#5fa8d3" }}
                  onClick={() => setModalOpen(true)}
                >
                  Click Here to Register
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)}>
        <Register />
      </Modal>
    </>
  );
};

export default Login;
