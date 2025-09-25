import "./App.css";
import swiggy from "./assets/Rectangle 41978.svg";
import arrow from "./assets/arrow.svg";
import voice from "./assets/Vector.svg";
import Card from "./component/Card";
import Term from "./component/Term";
import Voucher from "./component/voucher";

function App() {
  const card = [
    { heading: "Valid", value: "till 15 july 2025" },
    { heading: "Issued", value: "21 Jan 2025" },

    { heading: "Status", value: "Active" },
    { heading: "Amount paid", value: "₹1350" },
  ];
  const terms = [
    "Access Swiggy money from the account section in Swiggy App.",
    "Access Swiggy money from the account section in Swiggy App.",
    "Access Swiggy money from the account section in Swiggy App.",
  ];

  return (
    <>
      <div className="bg-[#F7F7F7] h-full w-full align-middle p-5 ">
        <div className="flex justify-between">
          <img src={arrow} />
          <img src={voice} />
        </div>

        <div className="  p-8 text-center  ">
          <img src={swiggy} className="item-center mx-auto" />
          <h6> Swiggy Voucher</h6>
        </div>
        <div className=" text-center items-center w-full">
          <Card  data={card} />
        </div>
        <div className="w-full mt-3">
          <Voucher  heading={"Voucher code and Pin"}/>
        </div>

        <div className=" w-full items-center mt-3">
          <Term heading={"How to Redeem"} data={terms} />
        </div>
        <div className="w-full mt-3">
          <Term heading={"Terms & conditions"} data={terms} />
        </div>
        <div className="p-5 ">
          <button className="bg-[#244CA1] w-full mt-36 py-3  text-white rounded-full font-semibold">
            Go to home
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
