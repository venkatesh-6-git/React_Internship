import React, { useState } from 'react'
import '../index.css'
import { useNavigate } from 'react-router-dom'
const Login = () => {
    
    const[username,setUsername] =useState('')
    const[password,setPassword] =useState('')

    const navigate=useNavigate()


    function validating(e){
        e.preventDefault()

        const user=JSON.parse(localStorage.getItem('user'))

        if(user&&user.username ===username &&user.password===password)
        {
            alert('login success')
            navigate('/')
        }
        else{
            alert('login fail')
            setUsername('')
            setPassword('')
        }
    }


  return (
    <div>

        <form onSubmit={validating} className='login'>

            <div className='fields'>

            <h1><lable>USERNAME</lable><br></br></h1>
            <input type='text' onChange={(e)=>setUsername(e.target.value)}></input><br></br>
            <h1><lable>PASSWORD</lable><br></br></h1>
            <input type='password' onChange={(e)=>setPassword(e.target.value)}></input><br></br><br></br>
            <button type='submit'>submit</button>

            </div>

        </form>
    </div>
  )
}

export default Login