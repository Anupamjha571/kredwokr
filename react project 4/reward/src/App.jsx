import './App.css'
import arrow from "./assets/Vector (1).svg"
import search from "./assets/Vector (2).svg"
import Heading from './component/heading'
import Voucher from './component/Voucher'
import Card from "./component/Card"


function App() {
  
  return (
    <>
    <div className='p-5 flex justify-between'>
     <div className='flex gap-1.5'>
      <img  src={arrow}/>
      <h4>Voucher history</h4>
     </div>
     <img src={search}/>
    </div>

   <div className=" bg-[#EDF2FF] w-full h-full">
     <div>
      <Heading />
    </div>

    <div className=''>
      <Voucher />
    </div>

    <div>
     
    </div>

   </div>
    
  
     
    </>
  )
}

export default App
