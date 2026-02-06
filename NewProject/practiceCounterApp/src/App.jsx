import Counter from './Components/Counter'

const App = () => {
  return (
  <div className="flex flex-col items-center justify-center h-screen w-screen bg-gradient-to-br from-indigo-500 via-blue-400 to-cyan-400">
    <h1 className="text-4xl font-extrabold text-white drop-shadow-lg mb-8"> Counter App</h1>
    
    <Counter/>
  </div>
  )
}

export default App
