import { useEffect, useState } from 'react'

const App = () => {
  const todos = [
    "Learn kubernetes",
    "Deploy application to cluster",
    "Configure persistent volumes"
  ]

  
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
          maxLength={140}
          type="text"
        />
        <button className="bg-green-500 rounded text-white h-10 px-6 shrink-0">
          Send
        </button>
      </div>

      <div className="flex flex-col items-center justify-center gap-3 w-full max-w-xl">

        <h1 className="text-2xl font-bold">Todos</h1>

        <div className="flex flex-col gap-2 w-full">
          {todos.map((todo, index) => (
            <div key={index} className="flex items-center bg-gray-100 border-l-4 border-green-500 p-2 w-full h-14 rounded">
              <p>{todo}</p>
            </div>
          ))}
        </div>

      </div>

    </div>
  )
}

export default App
