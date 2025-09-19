import { Button } from "antd";
import { Link } from "react-router-dom";
import Products from "../mescilinous/products";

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
        {Products.map((product) => {
          return (
            <>
              <Link to={`/item/${product.id}`}>
                <div className="shadow-md p-3 w-[400px] m-3 bg-white rounded-md">
                  <div
                    className="bg-red-200 w-[290px] h-[200px]  bg-center bg-cover"
                    style={{
                      backgroundImage: `url(${product.product_imageUrl})`,
                    }}
                  ></div>
                  <div className="font-semibold text-[14px] mt-2">
                    {product.product_name}
                  </div>
                  <div className="font-semibold text-[14px] mt-2">
                    {product.product_price}
                  </div>
                  <div className="text-gray-500 text-[14px] mt-2">
                    {product.product_desc}
                  </div>
                </div>
              </Link>
            </>
          );
        })}
      </div>
    </>
  );
};

export default MainPage;
