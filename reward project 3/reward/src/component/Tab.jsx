import React from 'react'

const Tab = () => {
  return (
    <div className="flex  gap-2 p-1 mt-5 whitespace-nowrap w-42  bg-white rounded-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {["Online", "Offline"].map(
          (item, i) => (
            <span
              key={i}
              className='rounded-full px-4 py-2 text-sm cursor-pointer shadow'
            >
              {item}
            </span>
          )
        )}
      </div>
  )
}

export default Tab