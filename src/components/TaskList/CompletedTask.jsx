import React from 'react'

const CompletedTask = ({data}) => {
  return (
     <div className='flex flex-col shrink-0 h-full w-75 bg-green-300 p-5 rounded-xl'>
        <div className='flex justify-between items-center'>
            <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
            <h4 className='text-sm'>{data.taskdate}</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
        <p className='mt-2 text-sm'>{data.taskDescription}</p>
        <div className='mt-2'>
            <button className='bg-green-900 w-full'>completed</button>
        </div>
      </div>
  )
}

export default CompletedTask
