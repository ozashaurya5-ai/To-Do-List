// import React, { useEffect, useState } from 'react'
// import Create from './Create'
// import axios from 'axios'
// import { BsCircleFill, BsFillCheckCircleFill } from 'react-icons/bs'
// import { BsFillTrashFill } from 'react-icons/bs'

// function Home() {
//   const [todos, setTodos] = useState([])
//   useEffect(() => {
//     axios.get('http://localhost:3001/get')
//     .then(result => setTodos(result.data))
//     .catch(err => console.log(err))
//   }, [])

//   const handleEdit = (id) => {
//     axios.put('http://localhost:3001/update/'+id)
//     .then(result => {
//         location.reload();
//     })
//     .catch(err => console.log(err))
//   }

//   const handleDelete = (id) => {
//     axios.delete('http://localhost:3001/delete/'+id)
//     .then(result => {
//         location.reload();
//     })
//     .catch(err => console.log(err))
//   }

//   return (
//     <div className="home">
//       <h2>Todo List</h2>

//       <Create />

//       {
//         todos.length === 0
//           ? <h2>No Record</h2>
//           :
//           todos.map(todo => (
//             <div className='task'>
//                 <div className='checkbox' onClick={() =>handleEdit(todo._id)}>
//                     {todo.done ? 
//                     <BsFillCheckCircleFill className='icon'></BsFillCheckCircleFill> 
//                     : <BsCircleFill className='icon' />
//                     }
//                     <p className={todo.done ? "line_through" : ""}>{todo.task}</p>
//                 </div>
//                 <div>
//                     <span><BsFillTrashFill className='icon' 
//                         onClick={() =>handleDelete(todo._id)}/></span>
//                 </div>
//             </div>
//           ))
//       }
//     </div>
//   )
// }

// export default Home


import { useEffect, useState } from 'react'
import axios from 'axios'
import Create from './Create'
import {
  BsCircleFill,
  BsFillCheckCircleFill,
  BsFillTrashFill,
  BsPencilFill
} from 'react-icons/bs'

function Home() {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = () => {
    axios
      .get('http://localhost:3001/get')
      .then(res => setTodos(res.data))
      .catch(err => console.log(err))
  }

  const addTodo = todo => {
    setTodos([todo, ...todos])
  }

  const toggleDone = id => {
    axios.put(`http://localhost:3001/update/${id}`).then(res => {
      setTodos(todos.map(t => (t._id === id ? res.data : t)))
    })
  }

  const deleteTodo = id => {
    axios.delete(`http://localhost:3001/delete/${id}`).then(() => {
      setTodos(todos.filter(t => t._id !== id))
    })
  }

  const editTodo = (id, oldTask) => {
    const newTask = prompt('Edit task', oldTask)
    if (!newTask) return

    axios
      .put(`http://localhost:3001/edit/${id}`, { task: newTask })
      .then(res => {
        setTodos(todos.map(t => (t._id === id ? res.data : t)))
      })
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'done') return todo.done
    if (filter === 'pending') return !todo.done
    if (filter === 'high') return todo.priority === 'high'
    return true
  })

  return (
    <div className="home">
      <h2>Premium Todo</h2>

      <Create onAdd={addTodo} />

      {/* FILTER */}
      <div className="filters">
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('done')}>Done</button>
        <button onClick={() => setFilter('pending')}>Pending</button>
        <button onClick={() => setFilter('high')}>High Priority</button>
      </div>

      {/* TODOS */}
      {filteredTodos.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        filteredTodos.map(todo => (
          <div className="task" key={todo._id}>
            <div className="checkbox" onClick={() => toggleDone(todo._id)}>
              {todo.done ? (
                <BsFillCheckCircleFill className="icon" />
              ) : (
                <BsCircleFill className="icon" />
              )}
              <div>
                <p className={todo.done ? 'line_through' : ''}>
                  {todo.task}
                </p>
                <small>
                  {todo.priority.toUpperCase()}
                  {todo.dueDate && ` • Due: ${todo.dueDate.slice(0, 10)}`}
                </small>
              </div>
            </div>

            <div className="actions">
              <BsPencilFill
                className="icon"
                onClick={() => editTodo(todo._id, todo.task)}
              />
              <BsFillTrashFill
                className="icon"
                onClick={() => deleteTodo(todo._id)}
              />
            </div>
          </div>
        ))
      )}
    </div>
  )
}

export default Home
