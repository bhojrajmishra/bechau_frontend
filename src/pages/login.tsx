import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Form, Input } from "antd";

const Login = () => {
  const emailRef = useRef<any>(null);
  const passwordRef = useRef<any>(null);

  const [loginMessages, setLoginMessage] = useState<string>(
    "Click to Login to see message"
  );

  const navigate = useNavigate();
  // const handleClick = () => {
  //   const email = emailRef.current.value;
  // //   const password = passwordRef.current.value;

  //   if (email.length < 1) {
  //     setErrorMessagesEmail("Email is required");
  //   } else if (!email.includes("@")) {
  //     setErrorMessagesEmail("Email is invalid");
  //   } else {
  //     setErrorMessagesEmail("");
  //   }

  //   if (password.length < 1) {
  //     setErrorMessagesPassword("Password is required");
  //   } else if (password.length < 6) {
  //     setErrorMessagesPassword("Password must be at least 6 characters");
  //   } else {
  //     setErrorMessagesPassword("");
  //   }

  //   if (email === "bhojrajmishra4@gmail.com" && password === "123456") {
  //     setLoginMessage("Login Successful");

  //     localStorage.setItem("isLoggedIn", "true");

  //     setTimeout(() => {
  //       navigate("/sell");
  //     }, 2000);
  //   } else {
  //     setLoginMessage("Login Failed");
  //   }
  // };

  const checkLogin = () => {
    const getLoggedIn = localStorage.getItem("isLoggedIn");
    if (getLoggedIn === "true") {
      navigate("/sell");
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);

  return (
    <>
      <div className=" h-screen flex items-center justify-center">
        <div className="shadow-2xl p-10 rounded-2xl w-[450px]">
          <div className="font-semibold mb-2">Login to thrift nepal</div>

          <Form
            layout="vertical"
            onFinish={(values) => {
              if (
                values.email === "bhojrajmishra4@gmail.com" &&
                values.password === "123456"
              ) {
                localStorage.setItem("isLoggedIn", "true");
                setTimeout(() => {
                  navigate("/sell");
                }, 2000);
              } else {
                alert("Invalid credentials");
              }
            }}
          >
            <Form.Item
              name="email"
              label="Email"
              rules={[{ required: true, message: "Please input your email!" }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="password"
              label="Password"
              rules={[
                { required: true, message: "Please input your password!" },
              ]}
            >
              <Input.Password />
            </Form.Item>
            <Button type="primary" htmlType="submit">
              Login
            </Button>
          </Form>
        </div>
      </div>
    </>
  );
};

export default Login;
