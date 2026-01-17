// const mongoose = require('mongoose');

// const TodoSchema = new mongoose.Schema({
//     task : String,
//     done: {
//         type : Boolean,
//         default : false
//     }
// })

// const TodoModel = mongoose.model("todos", TodoSchema);
// module.exports = TodoModel;

const mongoose = require('mongoose')

const TodoSchema = new mongoose.Schema(
  {
    task: {
      type: String,
      required: true,
      trim: true
    },
    done: {
      type: Boolean,
      default: false
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },
    dueDate: {
      type: Date
    }
  },
  {
    timestamps: true // createdAt & updatedAt
  }
)

const TodoModel = mongoose.model('todos', TodoSchema)
module.exports = TodoModel
