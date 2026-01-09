import React, { useState } from 'react'

const Test = () => {

    const [text , settext] = useState("");

    const onHandle = (e) =>{
        settext(e.target.value)
    }

  return (
    <div>
        <input type="text" onChange={onHandle} value={text} placeholder='type....'/>
        <div>{text}</div>
    </div>
  )
}

export default Test