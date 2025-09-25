import './App.css'
import Heading from "./component/heading"
import Sheading from './component/sheading'
import Voucher from "./component/Voucher"

import Term from './component/Term'
import arrow from "./assets/Vector (1).svg"
import voice from "./assets/Vector (2).svg"

function App() {

  const terms = [
    'Access Swiggy money from the account section in Swiggy App.',
    'Access Swiggy money from the account section in Swiggy App.',
    'Access Swiggy money from the account section in Swiggy App.'
  ]
  
  return (
    <>
    <div className='bg-gradient-to-t from-[#0E8012] to-[#0CA110]'>
      <div className='flex justify-between p-5'>
       <img src={arrow}/>
       <img src={voice}/>
      </div>
     <div className=' p-5 items-center  ' > 
       <Heading />
     </div>

     <div className="bg-white   w-full overflow-hidden shadow-lg h-full  rounded-tl-2xl rounded-tr-2xl ">

     <div className=' p-5 item center' > 
       <Sheading />
     </div>

      <div className=' p-5 items-center' > 
       <Voucher />
     </div>

      <div className=' p-5 items-center' >
      <Term heading={'How to Redeem'} data={terms} />
     </div>
     <div className='p-5'>
      <Term heading={'Terms & conditions'} data={terms} />
     </div>
      <div className='p-5'>
      <button className="bg-[#244CA1] w-full mt-36 py-3  text-white rounded-full font-semibold">
        Go to home
      </button>
      </div>
     </div>
     </div>
    </>
  )
}

export default App
