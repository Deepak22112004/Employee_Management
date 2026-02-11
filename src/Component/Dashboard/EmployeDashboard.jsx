import React from 'react'
import Header from '../../Other/Header'
import Tasklist from '../../Other/Tasklist'
import Tasklist2 from '../../Other/Tasklist2'

const EmployeDashboard = (props) => {

    return (
        <div className="min-h-screen flex flex-col bg-gray-900">

            <Header changeuser={props.changeuser} data={props.data} />


            <div className=" px-6 py-4">
                <Tasklist data={props.data} />
            </div>
            <div className=" px-6 py-4">
                <Tasklist2 data={props.data} />
            </div>
        </div>
    )
}

export default EmployeDashboard
