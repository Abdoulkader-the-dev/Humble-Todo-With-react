import { useRef ,useState } from 'react'
import './App.css'
import { TaskList } from './components/TaskList'
import { AddForm } from './components/AddForm'
import { Task } from './components/Task'

const tasklist = [
{ "id": 1, "title": "Finish quarterly report", "completed": false },
{ "id": 2, "title": "Buy groceries", "completed": true },
{ "id": 3, "title": "Schedule dentist appointment", "completed": false },
{ "id": 4, "title": "Call plumber about leaky faucet", "completed": false },
{ "id": 5, "title": "Pay electricity bill", "completed": true }
]

export default function App() {
  
  const [taskList,setTaskList] = useState(tasklist)
  const inputref = useRef(null)
  const nextId = taskList.length
      
  function handleToggle (id){
    setTaskList(taskList.map((task) => {
    if(task.id === id){
      return {...task,completed: !task.completed};
    }
    return task;
    }))
  }

  function handleEdit(id,newTitle){
    setTaskList(taskList.map((task) => {
    if(task.id === id){
    return{
      ...task,
      title:newTitle
    }
    }
    return task
    }))
  }

  function handleSubmit(){
    const value = inputref.current.value
    const newTask = {
      id:nextId+1,
      title: value,
      completed: false
    }
    setTaskList([...taskList,newTask])
    inputref.current.value = null
  }

  function handleDelete(id){
    setTaskList(taskList.filter((task) => task.id !== id))
  }

  return<div className='d-flex flex-column min-w-full min-h-screen'>
    <h1 className='text-4xl m-5 mb-7 bg-blue-300 rounded-box p-3 font-bold '>Humble Todo List</h1>
    <AddForm 
    onSubmit={handleSubmit}
    inputRef={inputref} />
   <div className="list">
   <TaskList 
   tasks={taskList}
   children={taskList.map((task) => {
          return <Task 
          key={task.id}
          id={task.id} 
          title={task.title} 
          completed={task.completed} 
          onDelete={() => {handleDelete(task.id)}}
          onChecked={() => {handleToggle(task.id)}} 
          onChange={(e) => {handleEdit(task.id, e.target.value )}} 
          />
        })} />
  </div>
  </div>
}

/**
 * write a function to check if task is completed or not ✅completed successfuly
 * write a function to edit task ✅completed successfuly 
 * write a function to add a task
 * write a function to delete a task
 */
