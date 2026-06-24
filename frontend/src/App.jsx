import { useState } from 'react'
import { DndContext, closestCorners } from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import './App.css'
import { Column } from './Column/Column'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'ttile 1' },
    { id: 2, title: 'ttile 2' },
    { id: 3, title: 'ttile 3' },
    { id: 4, title: 'ttile 4' }
  ])

  const handleDragEnd = (event) => {
    const { active, over } = event

    if (active.id !== over?.id) {
      setTasks((currentTasks) => {
        const oldIndex = currentTasks.findIndex((task) => task.id === active.id)
        const newIndex = currentTasks.findIndex((task) => task.id === over.id)

        return arrayMove(currentTasks, oldIndex, newIndex)
      })
    }
  }

  return (
    <div>
      <p>My Task List</p>
      <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        <Column tasks={tasks} />
      </DndContext>
    </div>
  )
}

export default App
