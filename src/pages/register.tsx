import CardComponent from "../cardComponent";

const Register = () => {
  return (
    <>
      <div className=" h-screen flex items-center justify-center">
        <div className="shadow-2xl p-10 rounded-2xl w-[450px]">
          <div className="font-semibold mb-2">Register to thrift nepal</div>
          Email: <br />
          <input className="border-2 rounded" />
          <br />
          Password: <br />
          <input type="password" className="border-2 rounded" />
          <div>
            <button
              type="submit"
              className="bg-blue-500 text-white p-2 rounded-2xl w-[120px] mt-4"
            >
              Register
            </button>
          </div>
          <div className="font-semibold mt-4 ">Why SignUp to thrift nepal</div>
          <div className="flex items-center justify-center gap-4 mt-4">
            <CardComponent title="ability to sells product" />
            <CardComponent title="ability to buy product" />
            <CardComponent title="ability to big market" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
