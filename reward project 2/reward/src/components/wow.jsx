import React from 'react'
import amazon from "../assets/amazon.svg"
const wow = () => {
  return (
    <div className='flex'>
        {[1,2,3,4,5,6].map((ele,i)=>(
            <div key={i}>
                <img src={amazon}/>
            </div>
        )
        )}
    </div>
  )
}

export default wow