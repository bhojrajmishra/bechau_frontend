import { Link } from "react-router-dom";

const MainPage = () => {
  return (
    <>
      <div className="h-screen flex flex-col items-center justify-center">
        <div className="shadow-2x font-semibold">Welcome to Thrift nepal</div>
        <Link to={"/login"}>
          <div className="p-3 text-blue-400 font-semibold">Go to Login</div>
        </Link>
        <Link to={"/register"}>
          <div className="p-3 text-green-400 font-semibold">Go to Register</div>
        </Link>
      </div>
    </>
  );
};

export default MainPage;
