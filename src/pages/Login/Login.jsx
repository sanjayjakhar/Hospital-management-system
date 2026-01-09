import { useState } from "react";
import Input from "../../components/Input/Input";
import "./login.css";
import Button from "../../components/Button/Button";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [userName, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const onHandle = () => {
    if (userName.length === 0) {
      alert("Enter username");
      return;
    }
    if (password.length === 0) {
      alert("Enter Password");
      return;
    }
    if (userName === "asdf" && password === "asdf") {
      window.isLoggedin = true;
      navigate("/");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div>
      <div className="loginContainer">
        <div className="loginInfo">
          <div className="blur"></div>
          <div className="login-form">
            <h3>Login into Hospital</h3>
            <Input
              label="User name"
              value={userName}
              name="username"
              onChange={setUsername}
              placeholder="Enter Username"
              palak="palak"
            />
            <Input
              label="Password"
              type="password"
              name="password"
              value={password}
              onChange={setPassword}
              placeholder="Enter Password"
            />

            <Button label="Login" onPress={onHandle} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
