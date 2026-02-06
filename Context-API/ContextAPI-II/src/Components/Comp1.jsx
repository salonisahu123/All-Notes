import React, { useContext } from 'react'
import { DataContext } from './DataProvider'

const Comp1 = () => {
  const [data, setData] = useContext(DataContext)
  return (
    <div>Comp1 : {data}</div>
  )
}

export default Comp1
