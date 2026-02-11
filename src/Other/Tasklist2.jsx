import React from 'react'
import Newtask from '../Component/Tasllist/Newtask'
import Complete from '../Component/Tasllist/Complete'
import Failedtask from '../Component/Tasllist/Failedtask'
import Accepttask from '../Component/Tasllist/Accepttask'

const Tasklist2 = ({ data}) => {
    return (
        <>
            <div className="flex overflow-x-auto no-scrollbar gap-5 mt-8 p-5 w-full h-[50vh]">

                {data.tasks.map((elem, idx) => {
                    if (elem.active) {
                        return <Accepttask key={idx} data={elem} />
                    }
                    if (elem.newTask) {
                        return <Newtask key={idx} data={elem} />
                    }
                    if (elem.completed) {
                        return <Complete key={idx} data={elem} />
                    }
                    if (elem.failed) {
                        return <Failedtask key={idx} data={elem} />
                    }

                })}

            </div>

        </>
    )
}

export default Tasklist2