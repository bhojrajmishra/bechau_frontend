import { Button } from "antd";
import { Link } from "react-router-dom";

const MainPage = () => {
  return (
    <>
      <div className="bg-gray-100 p-3 flex  items-center justify-between">
        <div className="font-semibold text-blue-500">Thrift Nepal</div>
        <div>
          <Button>Login</Button>
        </div>
      </div>

      <div className="flex gap-5">
        <div className="shadow-md p-3 w-[400px] m-3 bg-white rounded-md">
          <div className="bg-red-200 w-[290px] h-[200px] bg-[url('https://images.unsplash.com/photo-1502877338535-766e1452684a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80')] bg-center bg-cover"></div>
          <div className="font-semibold text-[14px] mt-2">Second Hand TVs</div>
          <div className="font-semibold text-[14px] mt-2">Rs 20000</div>
          <div className="text-gray-500 text-[14px] mt-2">
            Secooty run 1500km
          </div>
        </div>

        <div className="shadow-md p-3 w-[400px] m-3 bg-white rounded-md">
          <div className="bg-red-200 w-[290px] h-[200px] bg-[url('https://images.unsplash.com/photo-1502877338535-766e1452684a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80')] bg-center bg-cover"></div>
          <div className="font-semibold text-[14px] mt-2">Second Hand TVs</div>
          <div className="font-semibold text-[14px] mt-2">Rs 20000</div>
          <div className="text-gray-500 text-[14px] mt-2">
            Secooty run 1500km
          </div>
        </div>
      </div>
    </>
  );
};

export default MainPage;
