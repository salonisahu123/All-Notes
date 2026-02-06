import { createContext, useState } from 'react'

export const DataContext = createContext(null)

const DataProvider = (props) => {
  const [data, setData] = useState("this is my important data")

  return (
    <DataContext.Provider value={[data, setData]}>
      {props.children}
    </DataContext.Provider>
  )
}

export default DataProvider
