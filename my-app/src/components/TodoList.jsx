import { Fragment, useState, useRef } from "react"
import { v4 as uuid} from 'uuid';
import TodoItem from "./TodoItem"
import Header from "./Header"
import Footer from "./Footer"

function TodoList() {
  const [todos, setTodos] = useState([
    {id:1, task:'Tarea 1', completed:false},
    {id:2, task:'Tarea 2', completed:false},
    {id:3, task:'Tarea 3', completed:true},
    {id:4, task:'tarea 4', completed:true}
  ])
  const taskRef = useRef();

  const agregarTarea = () => {
    const task = taskRef.current.value;
    if (task === '') return;

    setTodos((prevTodos) => {
      const newTask = {
        id: uuid(),
        task: task,
        completed: false
      }
      return [...prevTodos, newTask]
    })

    taskRef.current.value = null
  }

  const cantidadTareas = () => {
    return todos.filter((todo) => !todo.completed).length;
  }

  
  const ResumenTareas = () => { 
    const cant = cantidadTareas();

    if (cant === 0) {
      return <div class="alert alert-success mt-2" role="alert">
              <h5 className="mt-4 text-success fw-normal">¡No tienes tareas pendientes!</h5>
            </div>;
    }

    if (cant === 1) {
      return <div class="alert alert-info mt-2" role="alert">
              <h5 className="mt-4 text-secondary fw-normal">Queda solamente 1 tarea pendiente</h5>
            </div>;
    }

    return <div class="alert alert-info mt-2" role="alert">
              <h5 className="mt-4 text-secondary fw-normal">Quedan {cant} tareas pendientes</h5>
          </div>;
  }

  const cambiarEstadoTarea = (id) => {
    const newTodos = [...todos];
    const todo = newTodos.find((todo) => todo.id === id)
    todo.completed = !todo.completed;
    setTodos(newTodos);
  }

  const eliminarTareasCompletadas = () => {
    const newTodos = todos.filter((todo) => !todo.completed);
    setTodos(newTodos);
  }

  return (
    <div className="d-flex flex-column min-vh-100">
    
      <Header />

    
      <main className="container my-4 flex-grow-1" style={{ maxWidth: '600px' }}>
        <h1 className="h3 mb-3 fw-normal text-center">Listado de Tareas</h1>
        
        <div className="input-group mb-4">
          <input ref={taskRef} placeholder='Ingrese una tarea' className="form-control" type="text" />
          <button onClick={agregarTarea} className='btn btn-success ms-2 px-3' title="Agregar tarea">+</button>
          <button onClick={eliminarTareasCompletadas} className='btn btn-danger ms-2 px-3' title="Eliminar tareas completadas">-</button>
        </div>

        <ul className="list-group shadow-sm">
          {todos.map((todo) => (
            <TodoItem todo={todo} key={todo.id} cambiarEstado={cambiarEstadoTarea} />
          ))}
        </ul>

        <ResumenTareas />
      </main>

    
      <Footer />
    </div>  
  )
}

export default TodoList