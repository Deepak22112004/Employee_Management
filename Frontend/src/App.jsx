import React, { useEffect, useState } from 'react'
import Login from './Component/Auth/Login'
import EmployeDashboard from './Component/Dashboard/EmployeDashboard'
import AdminDashboard from './Component/Dashboard/AdminDashboard'

const App = () => {
  const [user, setUser] = useState(null)
  const [loginuserdata, setLoginuserdata] = useState(null)
  const [checkingSession, setCheckingSession] = useState(true)

  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch("http://localhost:5000/me", {
          method: "GET",
          credentials: "include",
        })

        if (!response.ok) return

        const data = await response.json()
        setUser(data?.role || null)
        setLoginuserdata(data?.data || null)
      } catch (err) {
        console.error("Session check failed:", err)
      } finally {
        setCheckingSession(false)
      }
    }

    checkSession()
  }, [])

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5000/logout", {
        method: "POST",
        credentials: "include",
      })
    } catch (err) {
      console.error("Logout request failed:", err)
    } finally {
      setUser(null)
      setLoginuserdata(null)
    }
  }

  const Handlelogin = async (email, password) => {
    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      let data = null
      try {
        data = await response.json()
      } catch {
        data = null
      }

      if (response.ok) {
        setUser(data?.role)
        setLoginuserdata(data?.data)
      } else {
        alert(
          data?.message ||
            data?.error ||
            `Login failed. (HTTP ${response.status})`
        )
      }
    } catch (err) {
      console.error("Login request failed:", err)
      alert("Backend not reachable. Start it on http://localhost:5000")
    }
  }

  if (checkingSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
        <p className="text-white">Loading...</p>
      </div>
    )
  }

  return (
    <>
      {!user && <Login Handlelogin={Handlelogin} />}

      {user === "admin" && (
        <AdminDashboard data={loginuserdata} onLogout={handleLogout} />
      )}

      {user === "employee" && (
        <EmployeDashboard onLogout={handleLogout} data={loginuserdata} />
      )}
    </>
  )
}

export default App
