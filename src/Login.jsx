import React from 'react'
import {useNavigate} from 'react-router-dom'
import axios from 'axios'
import { useState } from "react";

function Login() {
    const navigate=useNavigate()

    const [formdata,setformdata] = useState({

        email :'',
        pass :''
    } )
    const handleChange=(e)=>{
        setformdata({
          ...formdata,[e.target.name]:e.target.value
        })
    }
    const handlelogin=async (e)=>{
      e.preventDefault()
      try{
        const res = await axios.post(
          `${import.meta.env.VITE_API_URL}login`,
          formdata

        );
        console.log(res);
        if(res.status==200){
                localStorage.setItem("token", res.data.token);
                alert("Login successfully");
                navigate("/");
                
            }
            else{
                alert("Login failed");


            }
      }
      
    catch(error){
        console.log(error);
        alert("mismatch data")
        
                
      }
    }
    
    
  return (
    <div>
      <div className="page-wrapper">
        <form onSubmit={handlelogin} className="form-card">
          <h2>Login</h2>
          <input
            type="email"
            name="email"
            placeholder="email address"
            value={formdata.email}
            onChange={handleChange}
          />
          <input
            type="password"
            name="pass"
            value={formdata.pass}
            placeholder="password"
            onChange={handleChange}
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login