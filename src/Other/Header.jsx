import React from 'react'

const Header = ( props) => {
    const loginuserlogout = () => {
        localStorage.setItem('looginuser', '')
        props.changeuser('')


    }
    return (
        <div className="flex items-start justify-between w-full px-6 py-4">
            <div >
                <h2 className="text-white text-3xl font-semibold">Hello </h2>

                <span className='text-white font-medium text-xl'>{props.data.firstName}</span>

            </div>


            <button onClick={loginuserlogout} className="bg-red-600 px-4 py-2 rounded text-white hover:bg-red-700">
                Logout
            </button>
        </div>
    )
}

export default Header
