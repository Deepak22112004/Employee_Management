import React, { useState, useContext } from 'react'
import { Logindata } from '../Context/Authcontext'  // adjust path



const CreateTask = () => {
    const [userdata,setUserdata] = useContext(Logindata)
    
    const [taskTitle, setTasktitle] = useState('')
    const [taskDate, setTaskdate] = useState('')
    const [assign, setAssign] = useState('')
    const [category, setCategory] = useState('')
    const [description, setDescription] = useState('')
    const [task, setTask] = useState('')
    const submithandler = (e) => {
    e.preventDefault()

    const newTask = {
        title: taskTitle,
        description: description,
        date: taskDate,
        category: category,
        active: false,
        newTask: true,
        completed: false,
        failed: false
    }

    const updatedEmployees = userdata.employee.map(emp => {
        if (emp.firstName === assign) {
            emp.tasks.push(newTask)
            emp.taskNumber.newTask += 1
        }
        return emp
    })

    const updatedUserdata = { ...userdata, employee: updatedEmployees }
    setUserdata(updatedUserdata)
    localStorage.setItem('userdata', JSON.stringify(updatedUserdata))

    setTasktitle('')
    setTaskdate('')
    setCategory('')
    setDescription('')
    setAssign('')
}

    return (
        <div className='bg-[#1 c1c1c] p-5 '>
            <form onSubmit={(e) => {
                submithandler(e)
            }} className='flex flex-wrap items-start justify-between'>

                <div className='w-1/2' >
                    <h3 className='text-white text-xl font-semibold mb-0.5 '>Task Title</h3>
                    <input value={taskTitle} onChange={(e) => {
                        setTasktitle(e.target.value)
                    }}
                        className='text-white text-sm border mb-0.5 py-1 px-2 w-4/5 bg-transparent rounded outline-none' type='text' placeholder='Enter Title' />
                    <h3 className='text-white text-xl font-semibold mb-0.5 '>Date</h3>
                    <input value={taskDate} onChange={(e) => {
                        setTaskdate(e.target.value)
                    }} className='text-white text-sm border mb-0.5 py-1 px-2 w-4/5 bg-transparent rounded outline-none' type='date' placeholder='dd/mm/yy' />
                    <h3 className='text-white text-xl font-semibold mb-0.5 '>Assign TO</h3>
                    <input value={assign} onChange={(e) => {
                        setAssign(e.target.value)
                    }} className='text-white text-sm border mb-0.5  py-1 px-2 w-4/5 bg-transparent rounded outline-none' type='text' placeholder='Employee Name' />
                    <h3 className='text-white text-xl font-semibold mb-0.5 '>Category</h3>
                    <input value={category} onChange={(e) => {
                        setCategory(e.target.value)
                    }} className='text-white text-sm border mb-0.5  py-1 px-2 w-4/5 bg-transparent rounded outline-none' type='text' placeholder='Design,Dev etc' />
                </div>
                <div className='w-1/2'>
                    <h3 className='text-white text-xl font-semibold mb-1 '>Description</h3>
                    <textarea value={description} onChange={(e) => {
                        setDescription(e.target.value)
                    }} className='w-full h-44 text-white text-sm border mb-0.5 py-1 px-2 w-4/5 bg-transparent rounded outline-none' type='text' />
                    <button className='text-white font-medium text-sm py-1 px-2 rounded bg-red-500 w-full'>Create Task</button>
                </div>

            </form>

        </div>


    )
}

export default CreateTask