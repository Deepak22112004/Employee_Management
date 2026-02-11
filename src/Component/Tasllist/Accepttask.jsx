import React from 'react'

const Accepttask = ({ data }) => {

    return (
        <>
            <div className="h-full w-[300px] shrink-0 p-5 bg-yellow-500 rounded-2xl"><div className='flex items-start justify-between '>
                <h2 className='text-white text-lg rounded bg-red-600 px-2  font-semibold'>{data.category}</h2>
                <span className='text-white text-lg font-semibold' >{data.date}</span>
            </div>  <div className='mt-5' >
                    <p className='font-semibold text-2xl text-white'>{data.title}</p>
                    <p className='text-sm text-white mt-3 font-medium'>{data.description}</p>
                </div>
                <div className='mt-5 flex justify-between gap-3'>
                    <button className='rounded-2xl bg-green-500 text-white font-medium text-sm py-1 px-2'>Marks as Complete</button>
                    <button className=' rounded-2xl bg-red-500 text-white font-medium text-sm py-1 px-2'>Marks as failed</button>
                </div>
            </div>
        </>
    )
}

export default Accepttask