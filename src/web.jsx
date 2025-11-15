import React, { useState } from 'react'
import hiring from './assets/hiring.png'


const web = () => {
  const [count, useCount] = useState(0)
  const handlecount = ()=>{
    useCount(count+1);
  }
    return (
    <div>
      <div>
        <h1>{count}</h1>
        <button style={{
          margin:50
        }} onClick={handlecount}>Submit</button>
      </div>
      <img height={200} src={hiring} alt="" />
    </div>
  )
}

export default web