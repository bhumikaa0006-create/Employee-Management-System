import React from 'react'

const AcceptTask = ({ data, onStatusChange }) => {
  return (
    <div className='flex flex-col shrink-0 h-full w-75 bg-red-300 p-5 rounded-xl'>
      <div className='flex justify-between items-center'>
        <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>
          {data.category}
        </h3>
        <h4 className='text-sm'>{data.taskDate}</h4>
      </div>

      <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
      <p className='mt-2 text-sm'>{data.taskDescription}</p>

      <div className='flex justify-between mt-4'>
        <button
          onClick={() => onStatusChange('completed')}
          className='bg-green-500 py-1 px-2 text-sm rounded'
        >
          Mark as completed
        </button>

        <button
          onClick={() => onStatusChange('failed')}
          className='bg-red-500 py-1 px-2 text-sm rounded'
        >
          Mark as failed
        </button>
      </div>
    </div>
  )
}

export default AcceptTask