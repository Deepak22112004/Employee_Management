import React from 'react'

const Complete = ({ data }) => {
    return (
        <>
            <div className="h-full w-[300px] p-5 shrink-0 bg-yellow-500 rounded-2xl"><div className='flex items-start justify-between '>
                <h2 className='text-white text-lg rounded bg-red-600 px-2  font-semibold m'>{data.category}</h2>
                <span className='text-white text-lg font-semibold' >{data.date}</span>

            </div>
                <div className='mt-5' >
                    <p className='font-semibold text-2xl text-white'>{data.title}</p>
                    <p className='text-sm text-white mt-3 font-medium'>{data.description}</p>
                </div>
                <div className='mt-4 bg-green-500 rounded-2xl'>
                    <button className='w-full text-white font-medium text-sm py-1 px-2 '>Complete</button>
                </div>
            </div>
        </>
    )
}

export default Complete