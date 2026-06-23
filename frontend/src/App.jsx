import { useState } from 'react'

import './App.css'
import { Column } from './Column/Column'

function App() {
  const [tasks, setTasks] = useState([
    {id: 1, title:"ttile 1"},
    {id: 2, title:"ttile 2"},
    {id: 3, title:"ttile 3"},
    {id: 4, title:"ttile 4"}
  ])

  return (
   <div>
      <p>My Task List</p>
      <Column tasks={tasks}/>
   </div>
  )
}

export default App
