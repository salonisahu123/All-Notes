import React, { useEffect, useState } from 'react'
import ProdectCard from './ProdectCard'
import axios from 'axios' //pehle tarminal pr axios(npm install axios) install hoga fir import hoga.
import Details from './Details'
const Home = () => {

  const [prodects, setProdects] = useState([])
  // console.log(prodects);
  
    const fetchProdects = async()=>{
      try {
        let res = await axios.get("https://fakestoreapi.com/products")
        if (res) {
          setProdects(res.data)    
        }

      } catch (error) {
        console.log("error in fetchProdects", error); 
      }
    }

    useEffect(()=>{
      fetchProdects()
    },[])

  return (
    <div>
      <div className='flex gap-20 flex-wrap pl-30 pt-10'>
        {
          prodects?.map((elem)=>{
            return <ProdectCard key={elem.id} elem={elem}/>
            
          })
        }

      
      </div>
    </div>
  )
}

export default Home