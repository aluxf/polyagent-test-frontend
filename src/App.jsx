import React, { useState, useEffect } from 'react'

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  heading: {
    color: '#333',
    borderBottom: '2px solid #4a90d9',
    paddingBottom: '10px'
  },
  form: {
    background: '#f8f9fa',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '24px'
  },
  formGroup: {
    marginBottom: '16px'
  },
  label: {
    display: 'block',
    marginBottom: '6px',
    fontWeight: '500',
    color: '#555'
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
    boxSizing: 'border-box'
  },
  textarea: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
    minHeight: '80px',
    resize: 'vertical',
    boxSizing: 'border-box'
  },
  button: {
    background: '#4a90d9',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer'
  },
  deleteButton: {
    background: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    fontSize: '12px',
    cursor: 'pointer'
  },
  todoList: {
    listStyle: 'none',
    padding: 0
  },
  todoItem: {
    background: 'white',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '12px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  },
  todoContent: {
    flex: 1
  },
  todoName: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#333',
    margin: '0 0 8px 0'
  },
  todoDescription: {
    color: '#666',
    margin: '0 0 8px 0',
    fontSize: '14px'
  },
  todoDueDate: {
    color: '#888',
    fontSize: '13px'
  },
  emptyState: {
    textAlign: 'center',
    color: '#999',
    padding: '40px'
  }
}

function App() {
  const [users, setUsers] = useState([])
  const [todos, setTodos] = useState([])
  const [formData, setFormData] = useState({ name: '', description: '', dueDate: '' })

  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])

  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = () => {
    fetch('/api/todos')
      .then(res => res.json())
      .then(data => setTodos(data))
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(() => {
        setFormData({ name: '', description: '', dueDate: '' })
        fetchTodos()
      })
  }

  const handleDelete = (id) => {
    fetch(`/api/todos/${id}`, { method: 'DELETE' })
      .then(() => fetchTodos())
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Todo App</h1>

      <div style={styles.form}>
        <h2 style={{ marginTop: 0 }}>Add New Todo</h2>
        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Name</label>
            <input
              style={styles.input}
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Description</label>
            <textarea
              style={styles.textarea}
              name="description"
              value={formData.description}
              onChange={handleInputChange}
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Due Date</label>
            <input
              style={styles.input}
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleInputChange}
            />
          </div>
          <button style={styles.button} type="submit">Add Todo</button>
        </form>
      </div>

      <h2>Todos</h2>
      {todos.length === 0 ? (
        <p style={styles.emptyState}>No todos yet. Add one above!</p>
      ) : (
        <ul style={styles.todoList}>
          {todos.map(todo => (
            <li key={todo.id} style={styles.todoItem}>
              <div style={styles.todoContent}>
                <h3 style={styles.todoName}>{todo.name}</h3>
                {todo.description && <p style={styles.todoDescription}>{todo.description}</p>}
                {todo.dueDate && <p style={styles.todoDueDate}>Due: {todo.dueDate}</p>}
              </div>
              <button style={styles.deleteButton} onClick={() => handleDelete(todo.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <hr style={{ margin: '40px 0', border: 'none', borderTop: '1px solid #eee' }} />

      <h2>Users</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
