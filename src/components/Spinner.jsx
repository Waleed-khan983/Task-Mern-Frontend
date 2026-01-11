import React from 'react'

const Spinner = () => {
  return (
    <div className='flex justify-center items-center min-h-screen overflow-hidden'>
         <div className="size-8 rounded-full border-4 border-gray-300 border-t-blue-600 animate-spin"></div>
    </div>
  )
}

export default Spinner
