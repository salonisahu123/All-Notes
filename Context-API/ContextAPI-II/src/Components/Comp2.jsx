import React, { useContext } from 'react'
import { DataContext } from './DataProvider'

const Comp2 = () => {

    const [data , setData]= useContext(DataContext)
  return (
    <div>Comp2 : {data}</div>
  )
}

export default Comp2