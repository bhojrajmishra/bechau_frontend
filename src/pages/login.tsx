import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const emailRef = useRef<any>(null);
  const passwordRef = useRef<any>(null);

  const [loginMessages, setLoginMessage] = useState<string>(
    "Click to Login to see message"
  );

  const [errorMessagesEmail, setErrorMessagesEmail] = useState<string>("");
  const [errorMessagesPassword, setErrorMessagesPassword] =
    useState<string>("");

  const navigate = useNavigate();
  const handleClick = () => {
    const email = emailRef.current.value;
    const password = passwordRef.current.value;

    if (email.length < 1) {
      setErrorMessagesEmail("Email is required");
    } else if (!email.includes("@")) {
      setErrorMessagesEmail("Email is invalid");
    } else {
      setErrorMessagesEmail("");
    }

    if (password.length < 1) {
      setErrorMessagesPassword("Password is required");
    } else if (password.length < 6) {
      setErrorMessagesPassword("Password must be at least 6 characters");
    } else {
      setErrorMessagesPassword("");
    }

    if (email === "bhojrajmishra4@gmail.com" && password === "123456") {
      setLoginMessage("Login Successful");

      localStorage.setItem("isLoggedIn", "true");

      setTimeout(() => {
        navigate("/sell");
      }, 2000);
    } else {
      setLoginMessage("Login Failed");
    }
  };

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
          Email: <br />
          <button onClick={checkLogin}> Check Login</button>
          <input className="border-2 rounded" ref={emailRef} />
          {errorMessagesEmail.length > 0 && (
            <>
              <div className="text-white-500 p-3 bg-red-500">
                {errorMessagesEmail}{" "}
              </div>
            </>
          )}
          <br />
          Password: <br />
          <input
            type="password"
            className="border-2 rounded"
            ref={passwordRef}
          />
          {errorMessagesPassword.length > 0 && (
            <>
              <div className="text-white-500 p-3 bg-red-500">
                {errorMessagesPassword}{" "}
              </div>
            </>
          )}
          <div>
            <button
              type="submit"
              className="bg-blue-500 text-white p-2 rounded-2xl w-[120px] mt-4"
              onClick={handleClick}
            >
              Login
            </button>
          </div>
          <div className="font-semibold text-[13px] bg-yellow-50 rounded-3xl p-5">
            {loginMessages}
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
