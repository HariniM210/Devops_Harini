import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [name,setName]=useState("");
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");
  const[confrimpassword,setConfrimpassword]=useState("");
  const[error,setError]=useState("");
  
  const handleSubmit=(e)=>{
    e.preventDefault()
    if(name.trim()===""||email.trim()===""||password.trim()===""||confrimpassword.trim()===""){
      setError("All the fields are required to fill")
    }
    else if(password.length<8){
      setError("Password must be greater than 8 characters")
    }
    else if(!email.includes('@')){
      setError("The Email is Not valid")
    }
    else if(password!==confrimpassword){
      setError("Password does not match")
    }
    else{
      setError("")
    }
  }
  return (
    <>
      <div>
        <h1>Form Validation</h1>
      </div>
      <label>username
        <input type="textbox" placeholder="Enter the UserName" onChange={(e)=>setName}></input>
      </label>
      <br></br>
      <br></br>
      <label>email
        <input type="textbox" placeholder="Ente the Email ID"  onChange={(e)=>setEmail}></input>
      </label>
      <br></br>
      <br></br>
      <label>password
        <input type="textbox" placeholder="Enter the Password"  onChange={(e)=>setPassword}></input>
      </label>
      <br></br>
      <br></br>
      <label> confrimpassword
        <input type="textbox" placeholder="Enter the Password as the Previous"  onChange={(e)=>setConfrimpassword}></input>
      </label>
      <br></br>
      <br></br>
      <button type='submit'>Submit</button>
    </>
  )
}
export default App