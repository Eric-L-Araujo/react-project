
import Task from './components/task'
import AddTask from './components/addTask'


function App() {
  
  
  return (
   <div className='w-screen h-screen flex justify-center ali p-6 '>
   
     <div className='w-[500px] bg-amber-600 border-b-fuchsia-400 border-y-yellow-50'>
       <Task />
       <AddTask />
     </div>
   </div>
  )
}

export default App
