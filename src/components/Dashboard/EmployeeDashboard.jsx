import React from 'react'
import Header from '../other/Header'
import TaskListNumber from '../other/TaskListNumber'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = (props) => {

  return (
    <div className='p-10 bg-[#1C1C1C] h-screen'>
        
        <Header changeUser={props.changeUser} data={props.data}/>
        <TaskListNumber data={props.data} />
        <TaskList data={props.data} />
    </div>
  )
}

export default EmployeeDashboard
// h-screen
// Means: take 100% of the viewport height.

// Example: If your screen is 800px tall, this element becomes 800px tall.

//  h-full
// Means: take 100% of the parent’s height.

// But it works only if the parent has a height set.

// If the parent doesn’t have a height, then h-full becomes height: auto, which collapses based on content.