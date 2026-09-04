import React, { useEffect, useState } from 'react'
import Progresstracker from './Component/Progresstracker'
import Taskform from './Component/Taskform'
import Tasklist from './Component/Tasklist'
// import Calendar from './Component/Calendar'

export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(()=> {
    localStorage.setItem("tasks",JSON.stringify(tasks))
  });

  const addTask = (task) => {
    setTasks([...tasks, task])
  }

  const updateTask = (updatedTask, index) =>{
    const newtask = [...tasks];
    newtask[index] = updatedTask;
    setTasks(newtask);
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i != index))
  }

  const clearTasks = () => {
    setTasks([]);
  }

  return (
    <div>
      <h1>TaskTrack</h1>
      <p><i>Your Friendly TaskManager</i></p>
      <Taskform addTask = {addTask}/>
      <Tasklist tasks = {tasks} updateTask = {updateTask} deleteTask={deleteTask}/>
      <Progresstracker tasks={tasks}/> 
      {/* <Calendar /> */}
        

      {tasks.length>0 && (<button className='clear-btn' onClick={clearTasks}>Clear All Tasks</button>)}
      
    </div>
  )
}
