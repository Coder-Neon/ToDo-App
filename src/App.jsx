import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { TodoContextProvider } from './contexts'
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import logo from './assets/logo.jpg'
// import './App.css'

function App() {
  
  const[todos,setTodo]=useState([]);

  const addTodo = (todo)=>{
    setTodo((prev)=>[{id: Date.now() ,...todo},...prev])
  }

  const updateTodo = (id,todo)=>{
    setTodo((prev)=> prev.map((prevTodo)=> prevTodo.id === id? todo:prevTodo ))
  }
  const deleteTodo = (id)=>{
    setTodo((prev)=> prev.filter((prevTodo)=> prevTodo.id !== id))
  }

  const toggleComplete = (id)=>{
    setTodo((prev)=>prev.map((prevTodo)=> prevTodo.id === id?{...prevTodo,completed: !prevTodo.completed}:prevTodo))
  }

  useEffect(()=>{
    const todos=JSON.parse(localStorage.getItem("todos"))
    if (todos && todos.length > 0){
      setTodo(todos)
    }
  },[])

  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos))
  },[todos])

  return (
    <TodoContextProvider value={{todos,addTodo,updateTodo,deleteTodo,toggleComplete}} >
          <div className="bg-[#172842] min-h-screen ">
            <div className='h-15 w-full max-w-7xl mx-auto bg-pink-200 rounded-b-lg mb-8 flex justify-between items-center'>
                {/* <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="h-15 w-15 rounded-full mx-4">
                <circle cx="50" cy="50" r="48" fill="#2563eb"/>
                <text x="50%" y="55%" font-family="Segoe UI, sans-serif" font-size="40" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">
                  ND
                </text>
              </svg> */}
              <img src={logo} alt="" className='w-40 mx-4 border-2'/>
                <a href="https://github.com/Coder-Neon" target="_blank">
                
                  <button className='h-10 w-10 rounded-2xl hover:border-2 hover:border-black mx-4'>
                    <img src="https://thumbs.dreamstime.com/b/astana-kazakhstan-july-github-icon-logo-vector-symbol-198642058.jpg" alt="" className='object-cover rounded-2xl'/>
                  </button>
                </a>
            </div>
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-3xl font-bold text-center mb-8 mt-2 text-green-400">Manage Your Todos</h1>
                    <p className="text-xl font-serif text-center mb-8 mt-2 text-pink-200 ">“Where productivity meets simplicity.”</p>
                    <div className="mb-4">
                        <TodoForm/>
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {todos.map((todo)=>(
                          <div className='w-full' key={todo.id}><TodoItem todo={todo}/></div>
                        ))}
                    </div>
                </div>
            </div>
    </TodoContextProvider>
  )
  
}

export default App
