import React from 'react'

const FailedTask = ({data}) => {
  return (
     <div className='flex flex-col shrink-0 h-full w-75 bg-red-300 p-5 rounded-xl'>
        <div className='flex justify-between items-center'>
            <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
            <h4 className='text-sm'>{data.taskDate}</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>{data.tasktitle}</h2>
        <p className='mt-2 text-sm'>{data.taskDescription}</p>
        <div className='mt-2'>
            <button  className='bg-red-700 w-full'>failed</button>
        </div>
      </div>
  )
}

export default FailedTask
