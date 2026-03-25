import React, { useState } from 'react';

const AddEmployeeForm = ({ onEmployeeAdded, onClose }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        const employeeData = {
            email: username,
            password,
            first_name: firstName,
        };

        try {
            const response = await fetch('http://localhost:5000/api/register', {
                method: 'POST',
                credentials :"include",
                headers: {
                    'Content-Type': 'application/json',
                    

                },
                body: JSON.stringify(employeeData),
            });

            let data = null;
            try {
                data = await response.json();
            } catch {
                data = null;
            }

            if (response.ok) {
                setMessage(data?.message || 'Employee added successfully.');
                // Clear form
                setUsername('');
                setPassword('');
                setFirstName('');
                  
                if (onEmployeeAdded) {
                    onEmployeeAdded(); // Notify parent component that an employee was added
                }
            } else {
                setError(
                    data?.message ||
                    data?.error ||
                    `Failed to add employee. (HTTP ${response.status})`
                );
            }
        } catch (err) {
            setError('Network error or server unavailable.');
            console.error('Error adding employee:', err);
        }
    };

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-gray-700/30 backdrop-blur-md border border-gray-600/50 p-8 rounded-xl shadow-lg w-full max-w-md text-gray-100 relative">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-100 text-2xl"
                >
                    &times;
                </button>
                <h2 className="text-2xl font-semibold text-center mb-6">Add New Employee</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Username (Email)</label>
                        <input
                            type="email"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full bg-gray-800 border border-gray-600 rounded-md px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter employee's email"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-gray-800 border border-gray-600 rounded-md px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Set a password"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">First Name</label>
                        <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="w-full bg-gray-800 border border-gray-600 rounded-md px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter first name"
                            required
                        />
                    </div>
                    
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition duration-200 mt-4"
                    >
                        Add Employee
                    </button>
                </form>
                {message && <p className="text-green-400 text-center mt-4">{message}</p>}
                {error && <p className="text-red-400 text-center mt-4">{error}</p>}
            </div>
        </div>
    );
};

export default AddEmployeeForm;
