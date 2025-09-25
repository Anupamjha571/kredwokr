import "./App.css";
import arrow from "./assets/Vector (1).svg";
import vector from "./assets/Vector (3).svg";
import Card from "./component/Card";
import swiggy from "./assets/Rectangle 41978.svg"
import exp from "./assets/Frame 1618873495.svg"

function App() {
  
   const card = [
    { heading: "Valid", value: "Expired 16 August 2025" },
    { heading: "Issued", value: "21 Jan 2025" },

    { heading: "Status", value: <img src={exp} className="size-11 inline-block align-middle" />},

    { heading: "Amount paid", value: "₹1350" },
  ];

  return (
    <>
    <div className="bg-[#F7F7F7] p-5  h-full">
      <div className="flex p-4 justify-between ">
        <img src={arrow} />
        <img src={vector} />
      </div>
        <div className="  p-8 text-center  ">
                <img src={swiggy} className="item-center mx-auto" />
                <h6> Swiggy Voucher</h6>
              </div>

       <div className=" text-center items-center w-full">
          <Card  data={card} /></div>

          </div>
    </>
  );
}

export default App;
