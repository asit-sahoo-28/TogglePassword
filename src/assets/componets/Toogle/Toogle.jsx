import React, { useState } from 'react'
import { Eye, EyeOff } from "lucide-react"

import "./Toogle.css"
const Toogle = () => {

     const[visible,setVisible]=useState(false);

     const toggleVisibility=()=>setVisible((prev)=>!prev);


  return (
    <div className='container'>
        <h1 className='title'>Toggle Password</h1>
        <div className="password-wrapper">
            <input type={visible?"text":"password"}
            id='password'
            placeholder='Enter password'
            className='password-input'/>

        <span className='icon'
        onClick={toggleVisibility}>
        {visible?<EyeOff size={18}/>:<Eye size={18}/>}
        </span>
        </div>
    <span className="visibility-label">
        {visible?"Password Visible":"Password Hidden"}
    </span>

    </div>
  )
}

export default Toogle