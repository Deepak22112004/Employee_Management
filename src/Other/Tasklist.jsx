import React from 'react'

const Tasklist = ( props ) => {
    return (
        <>
            <div className='flex gap-5 mt-8'>
                <div className='rounded bg-red-500 h-full p-10 w-[45%]'>
                    <h2 className='text-white text-3xl font-semibold'>{props.data.taskNumber.newTask}</h2>
                    <span className='text-white text-xl font-medium'>New Task</span>
                </div>
                <div className='rounded bg-cyan-500 h-full p-10 w-[45%]'>
                    <h2 className='text-white text-3xl font-semibold'>{props.data.taskNumber.completed}</h2>
                    <span className='text-white text-xl font-medium'> Complete Task</span>
                </div>
                <div className='rounded bg-yellow-500 h-full p-10 w-[45%]'>
                    <h2 className='text-white text-3xl font-semibold'>{props.data.taskNumber.active}</h2>
                    <span className='text-white text-xl font-medium'>Accepted Task</span>
                </div>
                <div className='rounded bg-orange-500 h-full p-10 w-[45%]'>
                    <h2 className='text-white text-3xl font-semibold'>{props.data.taskNumber.failed}</h2>
                    <span className='text-white text-xl font-medium'>Failed Task</span>
                </div>
            </div >
        </>
    )
}

export default Tasklist