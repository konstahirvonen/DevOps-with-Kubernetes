import { useEffect, useState } from 'react'
import todoService from './services/todos'
import axios from 'axios'

const App = () => {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [healthy, setHealthy] = useState(true)

  useEffect(() => {
    todoService.getAll().then(data => {
      if (Array.isArray(data)) {
        setTodos(data)
      }
    })
  }, [])

  useEffect(() => {
    const check = () => 
      fetch("/healthz")
        .then(res => setHealthy(res.ok))
        .catch(() => setHealthy(false))

    check()
    const interval = setInterval(check, 3000)
    return () => clearInterval(interval)
  }, [])

  const addTodo = (e) => {
    e.preventDefault()
    
    todoService
    .create({ text: todo })
    .then(returnedTodo => {
      setTodos(todos.concat(returnedTodo))
      setTodo("")
    })
    .catch(err => alert(err.response?.data?.error ?? err.message))
    .finally(() => setTodo(""))
  }

  const markDone = (id) => {
    todoService.markDone(id).then(updated => {
      setTodos(todos.map(t => t.id === id ? updated : t))
    })
  }
  
  return (
    <div className="flex flex-col items-center justify-center p-4">

      <h1 className="text-4xl font-bold">Todo App</h1>

      <div className="p-4">
        <img src="/image" alt="" className="rounded-xl max-w-md max-h-96" />
      </div>

      <div className="flex items-center justify-center p-4 gap-4 w-full max-w-xl">
        <input
          className="border-2 rounded border-green-500 flex-1 h-10 text-base p-2"
          placeholder="Enter a new todo (max 140 characters)"
          type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />
        <button onClick={addTodo} className="bg-green-500 rounded text-white h-10 px-6 shrink-0 hover:bg-green-600">
          Send
        </button>
      </div>

      <div className="flex flex-col items-center justify-center gap-3 w-full max-w-xl">

        <h1 className="text-2xl font-bold">Todos</h1>

        <div className="flex flex-col gap-2 w-full">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className={`flex items-center justify-between bg-gray-100 border-l-4 p-2 w-full h-14 rounded ${todo.done ? "border-gray-500" : "border-green-500"}`}
            >
              <p className={todo.done ? "text-gray-500 line-through" : ""}>{todo.text}</p>

              {todo.done ? (
                <span className="text-green-600 text-xl">Done</span>
              ) : (
                <button onClick={() => markDone(todo.id)} className="bg-blue-500 rounded text-white h-10 px-6 shrink-0 hover:bg-blue-600">
                  Mark done
                </button>
              )}
            </div>
          ))}
        </div>

      </div>

      <div className='p-4'>
        <button onClick={() => axios.post("/break")} className="bg-red-500 rounded text-white h-10 px-6 shrink-0 hover:bg-red-600">break the app</button>
      </div>

      {!healthy && (
        <div className='fixed top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-[32rem] maw-w-[90vw] rounded-xl bg-red-500/80 border border-red-600 p-6 text-center shadow-lg'>
          <h2 className='text-4xl font-bold'>System failure</h2>
          <p className='mt-4'>The todo app is currently unhealthy. Please wait to recover</p>
        </div>
      )}

    </div>
  )
}

export default App
