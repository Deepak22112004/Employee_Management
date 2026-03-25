import React from 'react'

const Tasklist = ({ tasks }) => {
  if (!Array.isArray(tasks)) return <p className="text-white">Loading...</p>

  const counts = tasks.reduce(
    (acc, t) => {
      if (t?.newTask) acc.newTask += 1
      if (t?.active) acc.active += 1
      if (t?.completed) acc.completed += 1
      if (t?.failed) acc.failed += 1
      return acc
    },
    { newTask: 0, active: 0, completed: 0, failed: 0 }
  )

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-8'>
      <Card title="New Task" value={counts.newTask} color="red" />
      <Card title="Completed Task" value={counts.completed} color="cyan" />
      <Card title="Active Task" value={counts.active} color="yellow" />
      <Card title="Failed Task" value={counts.failed} color="orange" />
    </div>
  )
}

const Card = ({ title, value, color }) => (
  <div className={`relative p-6 rounded-xl shadow-lg bg-gray-700/30 border border-${color}-500/50 text-center`}>
    <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-${color}-500 rounded-b-lg`} />
    <h2 className='text-white text-4xl font-bold mb-1'>{value}</h2>
    <span className='text-white text-lg font-medium'>{title}</span>
  </div>
)

export default Tasklist
