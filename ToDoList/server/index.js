// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const TodoModel = require('./Models/Todo');

// const app = express()
// app.use(cors());
// app.use(express.json());

// mongoose.connect('mongodb://127.0.0.1:27017/test')

// app.get('/get', (req, res) => {
//     TodoModel.find()
//     .then(result => res.json(result))
//     .catch(err => res.json(err))
// })

// app.put('/update/:id', (req, res) => {
//     const {id} = req.params;
//     TodoModel.findByIdAndUpdate({_id: id}, {done: true})
//     .then(result => res.json(result))
//     .catch(err => res.json(err))
// })

// app.delete('/delete/:id', (req, res) => {
//     const {id} = req.params;
//     TodoModel.findByIdAndDelete({_id: id})
//     .then(result => res.json(result))
//     .catch(err => res.json(err))
// })

// app.post('/add', (req, res) => {
//     const task = req.body.task;
//     TodoModel.create({ 
//         task : task 
//     }).then(result => res.json(result))
//     .catch(err => res.json(err))
// })

// app.listen(3001, () => {
//     console.log("Server is running");
// })

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const TodoModel = require('./Models/Todo')

const app = express()

/* ================= Middleware ================= */
app.use(cors())
app.use(express.json())

/* ================= MongoDB Connection ================= */
mongoose
  .connect('mongodb://127.0.0.1:27017/test')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err))

/* ================= Test Route ================= */
app.get('/', (req, res) => {
  res.send('Todo API is running')
})

/* ================= Get All Todos (Latest First) ================= */
app.get('/get', async (req, res) => {
  try {
    const todos = await TodoModel.find().sort({ createdAt: -1 })
    res.json(todos)
  } catch (err) {
    res.status(500).json(err)
  }
})

/* ================= Add New Todo ================= */
app.post('/add', async (req, res) => {
  try {
    const { task, priority, dueDate } = req.body

    if (!task) {
      return res.status(400).json({ message: 'Task is required' })
    }

    const todo = await TodoModel.create({
      task,
      priority,
      dueDate
    })

    res.json(todo)
  } catch (err) {
    res.status(500).json(err)
  }
})

/* ================= Toggle Done / Undone ================= */
app.put('/update/:id', async (req, res) => {
  try {
    const todo = await TodoModel.findById(req.params.id)
    if (!todo) return res.status(404).json({ message: 'Todo not found' })

    todo.done = !todo.done
    await todo.save()

    res.json(todo)
  } catch (err) {
    res.status(500).json(err)
  }
})

/* ================= Edit Todo Text ================= */
app.put('/edit/:id', async (req, res) => {
  try {
    const { task } = req.body

    if (!task) {
      return res.status(400).json({ message: 'Task is required' })
    }

    const todo = await TodoModel.findByIdAndUpdate(
      req.params.id,
      { task },
      { new: true }
    )

    res.json(todo)
  } catch (err) {
    res.status(500).json(err)
  }
})

/* ================= Delete Todo ================= */
app.delete('/delete/:id', async (req, res) => {
  try {
    const todo = await TodoModel.findByIdAndDelete(req.params.id)
    res.json(todo)
  } catch (err) {
    res.status(500).json(err)
  }
})

/* ================= Filter Todos ================= */
app.get('/filter', async (req, res) => {
  try {
    const { done, priority } = req.query

    let filter = {}

    if (done !== undefined) filter.done = done === 'true'
    if (priority) filter.priority = priority

    const todos = await TodoModel.find(filter).sort({ createdAt: -1 })
    res.json(todos)
  } catch (err) {
    res.status(500).json(err)
  }
})

/* ================= Server ================= */
app.listen(3001, () => {
  console.log('🚀 Server running on port 3001')
})
