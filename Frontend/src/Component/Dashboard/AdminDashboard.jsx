import React, { useState } from 'react'
import Header from '../../Other/Header'
import CreateTask from '../../Other/CreateTask'
import Alltask from '../../Other/Alltask'
import AddEmployeeForm from './AddEmployeeForm'

const AdminDashboard = (props) => {
    const [showAddEmployeeForm, setShowAddEmployeeForm] = useState(false);
    const [refreshEmployeesToken, setRefreshEmployeesToken] = useState(0);

    const refreshEmployees = () => {
        setRefreshEmployeesToken((v) => v + 1);
    };

    const handleEmployeeAdded = () => {
        setShowAddEmployeeForm(false);
        refreshEmployees();
    };

    return (
        <div className='min-h-screen px-6 py-4 bg-gradient-to-br from-gray-800 to-gray-900'>
            <Header onLogout={props.onLogout} data={props.data} />

            <div className="flex justify-end mb-4">
                <button
                    onClick={() => setShowAddEmployeeForm(true)}
                    className="bg-blue-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-blue-700 transition duration-200"
                >
                    Add New Employee
                </button>
            </div>

            <CreateTask onTaskCreated={refreshEmployees} refreshToken={refreshEmployeesToken} />
            <Alltask refreshToken={refreshEmployeesToken} />

            {showAddEmployeeForm && (
                <AddEmployeeForm
                    onEmployeeAdded={handleEmployeeAdded}
                    onClose={() => setShowAddEmployeeForm(false)}
                />
            )}
        </div>
    )
}

export default AdminDashboard
