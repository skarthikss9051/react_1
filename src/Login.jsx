import React from 'react'
import './Login.css'
import img1 from './asserts/bg1.png'
function login() {
  return (
    <div className='div'>
        <div className='div1'>
            <div className='div1_1' style={{backgroundImage:`url(${img1})`,backgroundSize:'cover',backgroundPosition:'center'}}>            </div>
            <div className='div1_2'>
                <h1>Login</h1>
                <input type='text' placeholder='Username' className='input'/>
                <input type='password' placeholder='Password' className='input'/>
                <button className='button'>Login</button>
            </div>
        </div>
    </div>
  )
}

export default login