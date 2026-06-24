import { Task } from '../Task/Task'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'

export const Column = ({ tasks }) => {
  return (
    <div>
      <SortableContext items={tasks} strategy={verticalListSortingStrategy}>
        {tasks.map((task) => (
          <div key={task.id}>
            <Task id={task.id} title={task.title} />
          </div>
        ))}
      </SortableContext>
    </div>
  )
}