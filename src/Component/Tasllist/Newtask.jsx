import React from 'react'

const Newtask = ({ data }) => {
    return (
        <>
            <div className="h-full p-5 w-[300px] shrink-0 bg-pink-500 rounded-2xl">
                <div className='flex items-start justify-between '>
                    <h2 className='text-white text-lg rounded bg-red-600 px-2 font-semibold'>{data.category}</h2>
                    <span className='text-white text-lg font-semibold' >{data.date}</span>
                </div>  <div className='mt-5' >
                    <p className='font-semibold text-2xl text-white'>{data.title}</p>
                    <p className='text-sm text-white mt-4 font-medium'>{data.description}</p>
                </div>
                <div className='bg-green-500 w-full rounded-2xl mt-5'>
                    <button className='text-sm items-center justify-center text-white py-1 px-2 font-medium'>Accept Task</button>
                </div>
            </div>
        </>
    )
}

export default Newtask 