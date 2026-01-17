// import React, { useState } from 'react'
// import axios from 'axios'

// function Create() {
//     const [task, setTask] = useState()
//     const handleAdd = () => {
//         axios.post('http://localhost:3001/add', { task : task })
//         .then(result => {
//             location.reload();
//         })
//         .catch(err => console.log(err))
//     }
//     return (
//         <div className='create_form'>
//             <input type="text" placeholder='Enter Task' onChange={(e) => setTask(e.target.value)} />
//             <button type="button" onClick={handleAdd}>Add</button>
//         </div>
//     )
// }

// export default Create

import { useState } from 'react'
import axios from 'axios'

function Create({ onAdd }) {
  const [task, setTask] = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')

  const handleAdd = () => {
    if (!task.trim()) return

    axios
      .post('http://localhost:3001/add', {
        task,
        priority,
        dueDate
      })
      .then(res => {
        onAdd(res.data)
        setTask('')
        setDueDate('')
        setPriority('medium')
      })
      .catch(err => console.log(err))
  }

  return (
    <div className="create_form">
      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={e => setTask(e.target.value)}
      />

      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <input
        type="date"
        value={dueDate}
        onChange={e => setDueDate(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>
    </div>
  )
}

export default Create
