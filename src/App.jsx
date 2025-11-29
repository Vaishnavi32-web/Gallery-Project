import React, { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
const App = () => {
  
  const [userdata, setUserdata] = useState([]);

  const [index, setIndex] = useState(1)

  let printUserData= 'loading.....'
 
  
  if(userdata.length>0){
    printUserData = userdata.map(function(elem, idx){
      return <div key={idx}>
        <a href={elem.url}target= '_blank'>
          <div>
            <div className='h-40 w-44 '>
          <img className='h-full rounded-xl object-cover' src={elem.download_url}></img>
          </div>
          <h2>{elem.author}</h2>
          </div>
        </a>
      </div>
      
    })

  }

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
     setUserdata(response.data)
     console.log(index)
  }

  useEffect(function(){
    getData()
  },[index])


  return (
    <div className='h-screen w-full  bg-black  text-white overflow-auto px-4 py-6'>
     
      <div className='flex flex-wrap my-3 gap-5 flex'>
        {printUserData}
      </div>
      
      <div className='flex justify-center  gap-6 text-black  '>
       <button className='bg-amber-300 px-5 py-1 rounded cursor-pointer  active:scale-95 ' onClick={
       function(){
        if(index>1){
          setIndex(index-1)
          setUserdata([])
        }
       }
        
       }>
        Prev
      </button>
      <button className='bg-amber-300 px-5 py-1 rounded cursor-pointer active:scale-95' onClick={function(){
        setIndex(index+1)
        setUserdata([])
      }}>
        Next
      </button>
      </div>
      
    </div>

   
        
    
  )
}

export default App
//  onClick={
// //         setidx(idx-1)
// onClick={
//         setidx(idx+1)}
//         }