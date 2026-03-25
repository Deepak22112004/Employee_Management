import { Lock, LogIn, Mail } from "lucide-react"
import React, { useState } from "react"

const Login = ({ Handlelogin }) => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const submitHandler = (e) => {

        e.preventDefault()
        Handlelogin(email, password)
        setEmail("")
        setPassword("")

    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
            <form onSubmit={submitHandler}>
                <div className="bg-gray-700/30 backdrop-blur-md border border-gray-600/50 p-8 rounded-xl shadow-lg w-96 flex flex-col gap-5 text-gray-100">

                    <h2 className="text-2xl font-semibold text-center">Login</h2>

                    {/* Email */}
                    <div className="flex items-center border border-gray-600 rounded-md px-4 py-2">
                        <Mail className="text-gray-400 mr-2" size={18} />
                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            placeholder="Enter your email"
                            className="w-full bg-transparent outline-none text-sm placeholder:text-gray-400"
                        />
                    </div>

                    {/* Password */}
                    <div className="flex items-center border border-gray-600 rounded-md px-4 py-2">
                        <Lock className="text-gray-400 mr-2" size={18} />
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            placeholder="Enter your password"
                            className="w-full bg-transparent outline-none text-sm placeholder:text-gray-400"
                        />
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        className="flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition duration-200"
                    >
                        <LogIn size={18} />
                        Login
                    </button>
                </div>
            </form>
        </div>
    )
}

export default Login
