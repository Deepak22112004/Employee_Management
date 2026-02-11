import React from 'react'
import Header from '../../Other/Header'
import CreateTask from '../../Other/CreateTask'
import Alltask from '../../Other/Alltask'

const AdminDashboard = (props ) => {
    return (
        <div className='min-h-screen px-6 py-4  bg-gray-900'>
            <Header changeuser={props.changeuser} data={props.data} />
            <CreateTask />
            <Alltask />

        </div>
    )
}

export default AdminDashboard