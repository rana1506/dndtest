import { Task } from "../Task/Task"

export const Column = ({ tasks }) => {
    return (
        <div>
            {tasks.map((task) => (
                <div key={task.id}>
                    <Task id={task.id} title={task.title} />
                </div>
            ))}
        </div>
    )
}