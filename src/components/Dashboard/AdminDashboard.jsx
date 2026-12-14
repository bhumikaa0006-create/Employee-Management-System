import React from 'react'
import Headeradmin from '../other/Headeradmin'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/Alltask'

const AdminDashboard = (props) => {
    return (
        <div className='h-screen w-full p-7'>
            <Headeradmin user={props.user} data={props.data} changeUser={props.changeUser} />
            <CreateTask />
            <AllTask />
        </div>
    )
}

export default AdminDashboard