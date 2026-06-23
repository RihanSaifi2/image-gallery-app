
import React, { useEffect, useState } from 'react'
import axios  from 'axios'
import Card from './components/Card'


const App = () => {
const START_PAGE = 10;
const [userData,setUserData] = useState([])
const [index , setIndex] = useState(START_PAGE)



const getData = async ()=>{
  const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`)
  setUserData(response.data)
}

useEffect(function(){
  getData()
},[index])

let printUserData = <h3 className='text-gray-3300  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xs font-semibold'> Loading...</h3> 
if(userData.length>0){
  printUserData = userData.map(function(elem,idx) {

    return <div key={idx}>
      <Card elem={elem} />
    </div>
  })
}

  return (
    <div className='bg-black overflow-auto h-screen text-white p-4'> 
      <h1 className='text-4xl md:text-5xl font-extrabold text-center mb-6 text-orange-500'>
  Image Gallery App
</h1>
    {/* <button 
    onClick={getData}
    className='bg-green-600 active:scale-95 mb-3  px-5 py-2 rounded text-white'>Get Data</button> */}
    <div className='flex  flex-wrap justify-center gap-4 p-2'> 
        {printUserData}
    </div>
    <div className='flex justify-center items-center p-4 gap-6'>
      <button onClick={()=>{
        if(index>START_PAGE){
          setIndex(index-1)
          setUserData([])
        }
      }} className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'>Prev</button>
      <h4>Page {index-START_PAGE + 1} </h4>
      <button onClick={()=>{
          setIndex(index+1)
          setUserData([])
      }} className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'>Next</button>
    </div>
    </div>
  )
}


export default App
