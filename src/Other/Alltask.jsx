import React, { useContext } from 'react'
import { Logindata } from '../Context/Authcontext'

const Alltask = () => {
  const [userdata, setUserdata] = useContext(Logindata)

  // ✅ IMPORTANT SAFETY CHECK
  if (!userdata || !userdata.employee) {
    return <p className="text-white mt-5">Loading...</p>
  }

  return (
    <div className="bg-[#1c1c1c] h-55 p-5 mt-10">
      <div className="p-2 mb-3 rounded bg-red-500 w-full flex">
        <h3 className="w-1/5 text-white text-sm text-center">Employee Name</h3>
        <h3 className="w-1/5 text-white text-sm text-center">New Task</h3>
        <h3 className="w-1/5 text-white text-sm text-center">Active Task</h3>
        <h3 className="w-1/5 text-white text-sm text-center">Completed</h3>
        <h3 className="w-1/5 text-white text-sm text-center">Failed</h3>
      </div>

      <div className="h-[80%] overflow-auto">
        {userdata.employee.map((elem) => (
          <div
            key={elem.id}
            className="p-2 mb-3 border-2 border-emerald-500 w-full flex"
          >
            <h3 className="w-1/5 text-white text-sm text-center">
              {elem.firstName}
            </h3>
            <h3 className="w-1/5 text-white text-sm text-center">
              {elem.taskNumber?.newTask ?? 0}
            </h3>
            <h3 className="w-1/5 text-white text-sm text-center">
              {elem.taskNumber?.active ?? 0}
            </h3>
            <h3 className="w-1/5 text-white text-sm text-center">
              {elem.taskNumber?.completed ?? 0}
            </h3>
            <h3 className="w-1/5 text-white text-sm text-center">
              {elem.taskNumber?.failed ?? 0}
            </h3>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Alltask
