import React, { createContext, useEffect, useState } from 'react'
import { Getstorage, Setstorage } from '../Storage/Localstorage'
export const Logindata = createContext()

const Authcontext = ({ children }) => {
    const [userdata, setUserdata] = useState('')
    useEffect(() => {
        Setstorage()
        const { employee, admin } = Getstorage()
        setUserdata({employee,admin })
    }, [])
    return (
        <div>
            <Logindata.Provider value={[userdata,setUserdata]}>
                {children}
            </Logindata.Provider>

        </div>
    )
}

export default Authcontext