import React from 'react'
import Newtask from '../Component/Tasllist/Newtask'
import Complete from '../Component/Tasllist/Complete'
import Failedtask from '../Component/Tasllist/Failedtask'
import Accepttask from '../Component/Tasllist/Accepttask'

const Tasklist2 = ({ tasks, onTasksChanged }) => {
  if (!Array.isArray(tasks)) {
    return <p className="text-white">Loading tasks...</p>
  }

  return (
    <div className="flex overflow-x-auto no-scrollbar gap-5 mt-8 p-5 w-full h-[50vh]">
      {tasks.map((elem, idx) => {
        const key = elem?.id ?? idx
        if (elem.active) return <Accepttask key={key} data={elem} onUpdated={onTasksChanged} />
        if (elem.newTask) return <Newtask key={key} data={elem} onUpdated={onTasksChanged} />
        if (elem.completed) return <Complete key={key} data={elem} />
        if (elem.failed) return <Failedtask key={key} data={elem} />
        return null
      })}
    </div>
  )
}

export default Tasklist2
