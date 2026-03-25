import React, { useEffect, useState } from 'react'
import Header from '../../Other/Header'
import Tasklist from '../../Other/Tasklist'
import Tasklist2 from '../../Other/Tasklist2'
 
 
const EmployeDashboard = (props) => {
    const [tasks, setTasks] = useState([])

    const fetchTasks = () => {
        fetch("http://localhost:5000/tasks", {
            method: "GET",
            credentials: "include"
        })
            .then(res => res.json())
            .then(data => {
                setTasks(data)
            })
            .catch(err => console.error(err))
    }

    useEffect(() => {
        fetchTasks()
        const intervalId = setInterval(fetchTasks, 5000)
        return () => clearInterval(intervalId)
    }, [])
    
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-800 to-gray-900">
 
            <Header onLogout={props.onLogout} data={props.data} />
 
 
            <div className=" px-6 py-4">
                <Tasklist tasks={tasks} />
            </div>
            <div className=" px-6 py-4">
                <Tasklist2 tasks={tasks} onTasksChanged={fetchTasks} />
            </div>
        </div>
    )
}

export default EmployeDashboard
