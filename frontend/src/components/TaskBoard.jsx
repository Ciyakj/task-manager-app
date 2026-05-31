import React from 'react'
import TaskCard from './TaskCard'
import '../styles/tasks.css'

function TaskBoard({ tasks, onUpdateTask, onDeleteTask }) {
  const stages = ['Todo', 'In Progress', 'Done']

  const getTasksByStage = (stage) => {
    return tasks.filter((task) => task.stage === stage)
  }

  return (
    <div className="task-board">
      {stages.map((stage) => (
        <div key={stage} className="task-column">
          <h3 className={`column-title stage-${stage.toLowerCase().replace(' ', '-')}`}>
            {stage}
          </h3>
          <div className="task-list">
            {getTasksByStage(stage).map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onUpdateStage={(newStage) => onUpdateTask(task.id, { stage: newStage })}
                onDelete={() => onDeleteTask(task.id)}
              />
            ))}
            {getTasksByStage(stage).length === 0 && (
              <div className="empty-state">No tasks yet</div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default TaskBoard
