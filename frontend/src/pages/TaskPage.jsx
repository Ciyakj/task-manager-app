import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { tasks } from '../services/api'
import TaskBoard from '../components/TaskBoard'
import TaskForm from '../components/TaskForm'
import '../styles/tasks.css'

function TaskPage({ onLogout }) {
  const [allTasks, setAllTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await tasks.getAll()
      setAllTasks(response.data)
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem('token')
        navigate('/login')
      } else {
        setError('Failed to load tasks')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleAddTask = async (title, description) => {
    try {
      await tasks.create(title, description)
      fetchTasks()
    } catch (err) {
      setError('Failed to create task')
    }
  }

  const handleUpdateTask = async (id, updates) => {
    try {
      await tasks.update(id, updates)
      fetchTasks()
    } catch (err) {
      setError('Failed to update task')
    }
  }

  const handleDeleteTask = async (id) => {
    try {
      await tasks.delete(id)
      fetchTasks()
    } catch (err) {
      setError('Failed to delete task')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    onLogout()
    navigate('/login')
  }

  return (
    <div className="task-page">
      <header className="task-header">
        <h1>My Tasks</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>

      {error && <div className="error-message">{error}</div>}

      <div className="task-container">
        <TaskForm onAddTask={handleAddTask} />
        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TaskBoard 
            tasks={allTasks}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
          />
        )}
      </div>
    </div>
  )
}

export default TaskPage
