import React, { useState } from 'react'
import '../styles/tasks.css'

function TaskCard({ task, onUpdateStage, onDelete }) {
  const [showMenu, setShowMenu] = useState(false)

  const stages = ['Todo', 'In Progress', 'Done']
  const nextStages = stages.filter((s) => s !== task.stage)

  return (
    <div className="task-card">
      <div className="task-header">
        <h4>{task.title}</h4>
        <button
          className="menu-btn"
          onClick={() => setShowMenu(!showMenu)}
          title="Open menu"
        >
          ⋮
        </button>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      {showMenu && (
        <div className="task-menu">
          <div className="menu-group">
            <label>Move to:</label>
            {nextStages.map((stage) => (
              <button
                key={stage}
                onClick={() => {
                  onUpdateStage(stage)
                  setShowMenu(false)
                }}
                className="menu-item"
              >
                {stage}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              onDelete()
              setShowMenu(false)
            }}
            className="menu-item delete"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  )
}

export default TaskCard
