import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompletedTask from './CompletedTask'
import FailedTask from './FailedTask'

const Tasklist = ({data}) => {
  console.log(data)
  return (
    <div id='tasklist' className='flex overflow-x-auto scrollbar-hide items-center justify-start gap-5 flex-nowrap mt-10 w-full h-[55%] py-5 flex-row'>
    {data.tasks.map((elem,idx)=>{

      if(elem.active){
        return <AcceptTask key={idx} data={elem}/>
      }
      if(elem.newTask){
        return <NewTask key={idx} data={elem}/>
      }
      if(elem.completed){
        return <CompletedTask key={idx} data={elem}/>
      }
      if(elem.failed){
        return <FailedTask key={idx} data={elem}/>
      }

    })}
     
    </div>
  )
}

export default Tasklist
