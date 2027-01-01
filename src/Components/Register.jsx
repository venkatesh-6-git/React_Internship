import React from 'react'
import { useState } from 'react'
import '../index.css'
import { useNavigate } from 'react-router-dom'

const Register = () => {
    const[username,setUsername]=useState('')
    const[email,setEmail]=useState('')
    const[password,setPassword] =useState('')

    const navigate=useNavigate()


    function posting(e){
        e.preventDefault()
        
        localStorage.setItem('user',JSON.stringify({username,email,password}))
        setUsername('')
        setEmail('')
        setPassword('')
        navigate('/login')
 
 
    }

  return (
    <div className='register'>
        <form onSubmit={posting} className='fields'>

           <h1><lable>USERNAME</lable><br></br></h1>
            <input type='text' placeholder='ENTER NAME' value={username} onChange={(e)=>setUsername(e.target.value)} required></input><br></br>
            <h1><lable>EMAIL</lable><br></br></h1>
            <input type='email' placeholder='ENTER EMAIL' value={email} onChange={(e)=>setEmail(e.target.value)} required/><br></br>
            <h1><lable>PASSWORD</lable><br></br></h1>
            <input type='password' placeholder='ENTER PASSWORD' value={password} onChange={(e)=>setPassword(e.target.value)} required/><br></br><br></br>
            <button type='submit'>submit</button>
        </form>
    </div>
  )
}

export default Register;