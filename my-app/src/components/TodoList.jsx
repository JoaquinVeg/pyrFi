import { Fragment, useState, useRef } from "react"
import { v4 as uuid} from 'uuid';
import TodoItem from "./TodoItem"

function TodoList() {
  const [todos, setTodos] = useState([
    {id:1, task:'Tarea 1', completed:false},
    {id:2, task:'Tarea 2', completed:false},
    {id:3, task:'Tarea 3', completed:true},
    {id:4, task:'tarea 4', completed:true}
  ])
  const taskRef = useRef();

  const agregarTarea = ()=> {
    const task = taskRef.current.value;

    if (task === '') return;

    setTodos((prevTodos)=>{
      const newTask = {
        id: uuid(),
        task : task,
        completed : false
      }
      return[...prevTodos, newTask]
    })

    taskRef.current.value = null

  }

  
  const ResumenTareas = ()=>{ 
    const cant = cantidadTareas()
    return<h1>Resumen Tareas Pendientes {cant}</h1>
  }





  const cantidadTareas = () => {
    return todos.filter((todo) => !todo.completed).length;
  }

  const cambiarEstadoTarea = (id)=>{
    console.log(id)
    const newTodos = [...todos]; // Descompone el arreglo y hace una copia
    const todo = newTodos.find((todo) => todo.id === id)
    todo.completed = !todo.completed;
    setTodos(newTodos);
  }

  const eliminarTareasCompletadas = () => {
    const newTodos = todos.filter((todo) => !todo.completed);
    setTodos(newTodos);
  }

  return (
    <Fragment>
        <h1>Listado de Tareas</h1>
        <div className="input-group mt-4 mb-4">
          <input ref={taskRef} placeholder='Ingrese una tarea' className="form-control" type="text"></input>
          <button onClick={agregarTarea} className='btn btn-success ms-2'>+</button>
        </div>

        <ul className="list-group">
            {todos.map((todo)=>(
              <TodoItem todo={todo} key={todo.id} cambiarEstado={cambiarEstadoTarea} ></TodoItem>
            ))}
        </ul>
        <ResumenTareas/>
    </Fragment>  
  )
}

export default TodoList