import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompletedTask from './CompletedTask'
import FailedTask from './FailedTask'

const Tasklist = ({ data }) => {
  const [userData, setUserData] = useContext(AuthContext)

  // Get the latest employee data from Context
  const employee = userData?.find((emp) => emp.id === data.id) || data

  const updateTaskStatus = (taskIndex, nextStatus) => {
    if (!userData) return

    const updatedEmployees = userData.map((emp) => {
      if (emp.id !== employee.id) return emp

      const currentTask = emp.tasks[taskIndex]

      const previousStatus = currentTask.newTask
        ? 'newTask'
        : currentTask.active
        ? 'active'
        : currentTask.completed
        ? 'completed'
        : 'failed'

      if (previousStatus === nextStatus) return emp

      const updatedTasks = emp.tasks.map((task, index) => {
        if (index !== taskIndex) return task

        return {
          ...task,
          newTask: nextStatus === 'newTask',
          active: nextStatus === 'active',
          completed: nextStatus === 'completed',
          failed: nextStatus === 'failed',
        }
      })

      return {
        ...emp,
        tasks: updatedTasks,
        taskCounts: {
          ...emp.taskCounts,
          [previousStatus]: Math.max(
            0,
            (emp.taskCounts[previousStatus] || 0) - 1
          ),
          [nextStatus]: (emp.taskCounts[nextStatus] || 0) + 1,
        },
      }
    })

    setUserData(updatedEmployees)
    localStorage.setItem('employees', JSON.stringify(updatedEmployees))
  }

  return (
    <div
      id='tasklist'
      className='flex overflow-x-auto scrollbar-hide items-center justify-start gap-5 flex-nowrap mt-10 w-full h-[55%] py-5 flex-row'
    >
      {employee.tasks.map((elem, idx) => {
        if (elem.active) {
          return (
            <AcceptTask
              key={idx}
              data={elem}
              onStatusChange={(status) => updateTaskStatus(idx, status)}
            />
          )
        }

        if (elem.newTask) {
          return (
            <NewTask
              key={idx}
              data={elem}
              onStatusChange={(status) => updateTaskStatus(idx, status)}
            />
          )
        }

        if (elem.completed) {
          return <CompletedTask key={idx} data={elem} />
        }

        if (elem.failed) {
          return <FailedTask key={idx} data={elem} />
        }

        return null
      })}
    </div>
  )
}

export default Tasklist