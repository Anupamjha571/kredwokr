import "./App.css";
import arrow from "./assets/Vector (1).svg";
import vector from "./assets/Vector (2).svg";
import Card from "./component/Card";
import Term from "./component/Term";
import Payment from "./component/Payment";
import money from "./assets/₹1500.svg";
import Tab from "./component/Tab";

function App() {
  const terms = [
    "Access Swiggy money from the account section in Swiggy App.",
    "Access Swiggy money from the account section in Swiggy App.",
    "Access Swiggy money from the account section in Swiggy App.",
  ];
  const value = [
    { name: "Total Payment", data: "₹1500" },
    { name: "Swiggy Discount", data: "-₹150" },
    { name: "Total Payable", data: "₹1350" },
  ];

  return (
    <>
      <div className="flex p-4 justify-between ">
        <div className="flex ">
          <img src={arrow} className="pr-3" />
          <h4>Swiggy Voucher</h4>
        </div>
        <img src={vector} />
      </div>

      <div className="bg-[#F7F7F7] w-full h-full p-5">
        <div className="item center">
          <Card />
        </div>

        <div className="text-center mt-4">
          <p className="text-green-600 text-[14px]">5% OFF</p>
          <div className="flex  justify-center gap-2 text-[20px]">
            <h4 className="font-semibold">₹1350 </h4>
            <img src={money} />
          </div>
          <p className="text-green-600 text-[14px]">You saved ₹150</p>
        </div>

        <div className="  items-center">
            
          <Term heading={"How to Redeem"} data={terms} showTab={true} />
           
        </div>
        
        <div className="mt-3.5">
          <Term heading={"Terms & conditions"} data={terms} showTab={false} />
        </div>
        <div className="mt-3.5">
          <Payment heading={"Payment summary"} data={value} />
        </div>

        <button className="bg-[#244CA1] w-full mt-3.5 mb-3.5 py-3  text-white rounded-full font-semibold">
          Proceed to pay ₹1350
        </button>
      </div>
    </>
  );
}

export default App;
