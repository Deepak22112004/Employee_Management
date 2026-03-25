import React from 'react'

const Complete = ({ data }) => {
    return (
        <>
            <div className="h-full w-[320px] p-6 shrink-0 bg-gray-700/30 backdrop-blur-md border border-gray-600/50 rounded-xl shadow-lg">
                <div className='flex items-center justify-between mb-4'>
                    <h2 className='text-blue-300 text-xs font-medium bg-blue-600/20 px-3 py-1 rounded-full'>{data.category}</h2>
                    <span className='text-gray-300 text-sm font-medium' >{data.date}</span>
                </div>
                <div className='mb-4'>
                    <p className='font-bold text-xl text-gray-100 mb-2'>{data.title}</p>
                    <p className='text-sm text-gray-300'>{data.description}</p>
                </div>
                <div className='w-full'>
                    <button className='w-full bg-green-600 text-white py-2 rounded-md font-semibold hover:bg-green-700 transition duration-200'>Complete</button>
                </div>
            </div>
        </>
    )
}

export default Complete