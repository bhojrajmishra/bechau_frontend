import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Form, Input, message, Spin } from "antd";
import { FaKey } from "react-icons/fa6";

const Login = () => {
  const emailRef = useRef<any>(null);
  const passwordRef = useRef<any>(null);

  const [loginMessages, setLoginMessage] = useState<string>(
    "Click to Login to see message"
  );

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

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
          <div className="font-semibold mb-2 flex">
            <FaKey className="inline-block mr-2 text-blue-600" />
            Login to thrift nepal
          </div>

          <Form
            layout="vertical"
            onFinish={(values) => {
              setLoading(true);
              if (
                values.email === "bhojrajmishra4@gmail.com" &&
                values.password === "123456"
              ) {
                localStorage.setItem("isLoggedIn", "true");
                message.success("Login Successful please wait");

                setTimeout(() => {
                  navigate("/sell");
                  setLoading(false);
                }, 2000);
              } else {
                message.error("Invalid Credentials");
                setLoading(false);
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
            <Spin spinning={loading}>
              <Button type="primary" htmlType="submit">
                Login
              </Button>
            </Spin>
          </Form>
        </div>
      </div>
    </>
  );
};

export default Login;
