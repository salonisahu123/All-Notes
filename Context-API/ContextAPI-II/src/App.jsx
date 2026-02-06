import Comp1 from "./Components/Comp1"
import Comp2 from "./Components/Comp2"

const App = () => {
  return (
    
    <div className='p-10 bg-zinc-100 w-[70%] m-auto mt-[5%]'>
        <h1 className='text-2xl'>App Components</h1>
      <Comp1/>
      <Comp2/>
    </div>
  )
}

export default App