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
        <div className="min-h-screen flex items-center justify-center bg-gray-900">
            <form onSubmit={submitHandler}>
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl w-80 flex flex-col gap-4 text-white">

                    <h2 className="text-2xl font-semibold text-center">Login</h2>

                    {/* Email */}
                    <div className="flex items-center border border-white/20 rounded-lg px-3 py-2">
                        <Mail className="text-white/50 mr-2" size={18} />
                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            placeholder="Enter your email"
                            className="w-full bg-transparent outline-none text-sm placeholder:text-white/40"
                        />
                    </div>

                    {/* Password */}
                    <div className="flex items-center border border-white/20 rounded-lg px-3 py-2">
                        <Lock className="text-white/50 mr-2" size={18} />
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            placeholder="Enter your password"
                            className="w-full bg-transparent outline-none text-sm placeholder:text-white/40"
                        />
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        className="flex items-center justify-center gap-2 bg-white text-black py-2 rounded-lg font-medium hover:bg-white/90 transition"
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
