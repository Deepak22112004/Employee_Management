import React, { useEffect, useState } from 'react'

const Alltask = ({ refreshToken = 0 }) => {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')

    fetch("http://localhost:5000/employee", {
      method: "GET",
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setEmployees(Array.isArray(data) ? data : []))
      .catch((err) => {
        console.error(err)
        setEmployees([])
        setError("Failed to load employees.")
      })
      .finally(() => setLoading(false))
  }, [refreshToken])

  if (loading) return <p className="text-white mt-5">Loading...</p>
  if (error) return <p className="text-red-400 mt-5">{error}</p>

  return (
    <div className="bg-gray-700/30 backdrop-blur-md border border-gray-600/50 p-8 rounded-xl shadow-lg my-6">
      <div className="p-3 mb-3 rounded-t-lg bg-gray-800 w-full flex">
        <h3 className="w-1/5 text-gray-100 text-sm text-center font-semibold">Employee Name</h3>
        <h3 className="w-1/5 text-gray-100 text-sm text-center font-semibold">New Task</h3>
        <h3 className="w-1/5 text-gray-100 text-sm text-center font-semibold">Active Task</h3>
        <h3 className="w-1/5 text-gray-100 text-sm text-center font-semibold">Completed</h3>
        <h3 className="w-1/5 text-gray-100 text-sm text-center font-semibold">Failed</h3>
      </div>

      <div className="h-[200px] overflow-auto no-scrollbar">
        {employees.map((elem) => (
          <div
            key={elem.id}
            className="p-3 mb-2 border-b border-gray-600 flex items-center last:border-b-0"
          >
            <h3 className="w-1/5 text-gray-200 text-sm text-center">
              {elem.firstname}
            </h3>
            <h3 className="w-1/5 text-gray-200 text-sm text-center">
              {elem.taskNumber?.newTask ?? elem.newTask ?? 0}
            </h3>
            <h3 className="w-1/5 text-gray-200 text-sm text-center">
              {elem.taskNumber?.active ?? elem.active ?? 0}
            </h3>
            <h3 className="w-1/5 text-gray-200 text-sm text-center">
              {elem.taskNumber?.completed ?? elem.completed ?? 0}
            </h3>
            <h3 className="w-1/5 text-gray-200 text-sm text-center">
              {elem.taskNumber?.failed ?? elem.failed ?? 0}
            </h3>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Alltask
