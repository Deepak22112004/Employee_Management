import React, { useEffect, useState } from 'react'
 
 
 
const CreateTask = ({ onTaskCreated, refreshToken = 0 }) => {
    const [employees, setEmployees] = useState([])
    const [loadingEmployees, setLoadingEmployees] = useState(true)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    const [taskTitle, setTasktitle] = useState('')
    const [taskDate, setTaskdate] = useState('')
    const [assign, setAssign] = useState('')
    const [category, setCategory] = useState('')
    const [description, setDescription] = useState('')

    useEffect(() => {
        setLoadingEmployees(true)
        fetch("http://localhost:5000/employee", {
            method: "GET",
            credentials: "include",
        })
            .then((res) => res.json())
            .then((data) => setEmployees(Array.isArray(data) ? data : []))
            .catch((err) => {
                console.error(err)
                setEmployees([])
            })
            .finally(() => setLoadingEmployees(false))
    }, [refreshToken])

    const submithandler = async (e) => {
        e.preventDefault()
        setMessage('')
        setError('')

        if (!assign) {
            setError("Please select an employee.")
            return
        }

        try {
            const response = await fetch("http://localhost:5000/tasks", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    employees_id: Number(assign),
                    title: taskTitle,
                    description,
                    date: taskDate,
                    category,
                }),
            })

            let data = null
            try {
                data = await response.json()
            } catch {
                data = null
            }

            if (response.ok) {
                setMessage(data?.message || "Task assigned successfully.")
                onTaskCreated?.()

                setTasktitle('')
                setTaskdate('')
                setCategory('')
                setDescription('')
                setAssign('')
            } else {
                setError(data?.message || `Failed to create task. (HTTP ${response.status})`)
            }
        } catch (err) {
            console.error(err)
            setError("Network error or server unavailable.")
        }
    }

    return (
        <div className='bg-gray-700/30 backdrop-blur-md border border-gray-600/50 p-8 rounded-xl shadow-lg my-6'>
            <form onSubmit={(e) => {
                submithandler(e)
            }} className='flex flex-wrap items-start justify-between'>

                <div className='w-full lg:w-1/2 pr-4'>
                    <h3 className='text-gray-100 text-xl font-semibold mb-2'>Task Title</h3>
                    <input value={taskTitle} onChange={(e) => {
                        setTasktitle(e.target.value)
                    }}
                        className='w-full text-gray-100 text-sm border border-gray-600 rounded-md px-4 py-2 bg-transparent outline-none mb-4 placeholder:text-gray-400' type='text' placeholder='Enter Title' required />

                    <h3 className='text-gray-100 text-xl font-semibold mb-2'>Date</h3>
                    <input value={taskDate} onChange={(e) => {
                        setTaskdate(e.target.value)
                    }} className='w-full text-gray-100 text-sm border border-gray-600 rounded-md px-4 py-2 bg-transparent outline-none mb-4 placeholder:text-gray-400' type='date' required />

                    <h3 className='text-gray-100 text-xl font-semibold mb-2'>Assign TO</h3>
                    <select
                        value={assign}
                        onChange={(e) => setAssign(e.target.value)}
                        disabled={loadingEmployees}
                        className='w-full text-gray-100 text-sm border border-gray-600 rounded-md px-4 py-2 bg-transparent outline-none mb-4 placeholder:text-gray-400'
                        required
                    >
                        <option value="">
                            {loadingEmployees ? "Loading employees..." : "Select employee"}
                        </option>
                        {employees.map((emp) => (
                            <option key={emp.id} value={emp.id}>
                                {emp.firstname} ({emp.email})
                            </option>
                        ))}
                    </select>

                    <h3 className='text-gray-100 text-xl font-semibold mb-2'>Category</h3>
                    <input value={category} onChange={(e) => {
                        setCategory(e.target.value)
                    }} className='w-full text-gray-100 text-sm border border-gray-600 rounded-md px-4 py-2 bg-transparent outline-none mb-4 placeholder:text-gray-400' type='text' placeholder='Design,Dev etc' required />
                </div>
                <div className='w-full lg:w-1/2 pl-4'>
                    <h3 className='text-gray-100 text-xl font-semibold mb-2'>Description</h3>
                    <textarea value={description} onChange={(e) => {
                        setDescription(e.target.value)
                    }} className='w-full h-44 text-gray-100 text-sm border border-gray-600 rounded-md px-4 py-2 bg-transparent outline-none mb-6 placeholder:text-gray-400' placeholder='Task Description' required></textarea>
                    <button className='w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition duration-200'>Create Task</button>
                </div>

            </form>

            {message && <p className="text-green-400 mt-4">{message}</p>}
            {error && <p className="text-red-400 mt-4">{error}</p>}

        </div>


    )
}

export default CreateTask
