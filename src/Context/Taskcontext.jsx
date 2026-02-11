import React, { createContext } from 'react'
const Taskdata = createContext()
const Taskcontext = ({ children }) => {
    return (
        <div>
            <Taskdata.Provider>
                {children}
            </Taskdata.Provider>
        </div>
    )
}

export default Taskcontext