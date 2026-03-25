import React from 'react'

const Header = ({ data, onLogout }) => {
    const firstname = data?.firstname || ""
    return (
        <div className="flex items-start justify-between w-full px-6 py-4">
            <div >
                <h2 className="text-white text-3xl font-semibold">Hello </h2>

                <span className='text-white font-medium text-xl'>{firstname}</span>

            </div>


            <button onClick={onLogout} className="bg-red-600 text-white py-2 rounded-md font-medium hover:bg-red-700 transition duration-200">
                Logout
            </button>
        </div>
    )
}

export default Header
