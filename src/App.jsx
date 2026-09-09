import React, { useContext, useEffect, useState } from 'react'
import Login from './Component/Auth/Login'
import EmployeDashboard from './Component/Dashboard/EmployeDashboard'
import AdminDashboard from './Component/Dashboard/AdminDashboard'
import { Getstorage, Setstorage } from './Storage/Localstorage'
import Authcontext, { Logindata } from './Context/Authcontext'

const App = () => {
  const [userdata, setUserdata] = useContext(Logindata)
  const [user, setUser] = useState(null)
  const [loginuserdata, setLoginuserdata] = useState('')

  useEffect(() => {
    const looginuser = localStorage.getItem('LoogedInUser')
    if (looginuser) {
      const userdata = JSON.parse(looginuser)
      setUser(userdata.role)
      setLoginuserdata(userdata.data)
    }
  }, [])

  const Handlelogin = (email, password) => {
    if (
      userdata?.admin &&
      userdata.admin.email === email &&
      userdata.admin.password === password
    ) {
      setUser('admin')
      setLoginuserdata(userdata.admin)
      localStorage.setItem(
        'LoogedInUser',
        JSON.stringify({ role: 'admin', data: userdata.admin })
      )
      return
    }



    else if (userdata?.employee) {
      const employee = userdata.employee.find(
        (e) => email == e.email && password == e.password
      )

      if (employee) {
        setUser('employee')
        setLoginuserdata(employee)
        localStorage.setItem(
          'LoogedInUser',
          JSON.stringify({ role: 'employee', data: employee })
        )
      }
    }
  }

  return (
    <>
      {!user && <Login Handlelogin={Handlelogin} />}

      {user === "admin" && <AdminDashboard data={loginuserdata} changeuser={setUser} />}

      {user === "employee" && <EmployeDashboard changeuser={setUser} data={loginuserdata} />}
    </>

  )
}

export default App 