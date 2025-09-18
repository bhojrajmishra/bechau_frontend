import { useNavigate } from "react-router-dom";

const SellPage = () => {
  const Navigate = useNavigate();
  return (
    <>
      <div className="flex h-screen items-center justify-center">
        <div className="shadow-2xl p-10 rounded-2xl w-[450px]">
          <div>Sell Page</div>
          <button
            className="bg-red-400 p-2 rounded-3xl"
            onClick={() => {
              localStorage.removeItem("isLoggedIn");
              Navigate("/");
            }}
          >
            LogOut
          </button>
        </div>
      </div>
    </>
  );
};

export default SellPage;
