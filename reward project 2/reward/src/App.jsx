import './App.css'
import Heading from './components/heading'
import Cat from './components/cat'
import Voucher from './components/voucher'


function App() {
  

  return (
  <div className='overflow-hidden'>

  <div className='p-4'>
    <Heading heading={"Brand Vouche"}/>
  </div>
 
  <div className='p-4 bg-[#EDF2FF]'>
    <Cat />
  </div>

   <div className='p-4'>
    <Voucher />
  </div>
 


  </div>
  )
}

export default App
