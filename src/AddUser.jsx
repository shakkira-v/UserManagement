import React from 'react'
import { useState } from "react";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
function AddUser() {
    const navigate = useNavigate();
    const [formdata,setformdata]=useState({
        name:'',
        email:'',
        pass:'',
        cpass:''
    })
    const handleChange=(e)=>{
        setformdata({
            ...formdata,[e.target.name]:e.target.value
        })
    
    }
    const handleSubmit=async (e)=>{
        e.preventDefault()
        try{
            const res=await axios.post(`${import.meta.env.VITE_API_URL}adduser`,formdata)
            console.log(res);
            
            if(res.status==201){
                navigate("/login");
                alert("Data added successfully")
            }
            else{
                alert("Data addition failed");
            }
        }catch(error){
            console.log(error);
            
        }

    }
  return (
    <div className='page-wrapper'>
      <form onSubmit={handleSubmit} className='form-card'>
        <h2>User Registration </h2>
        <input
          type="text"
          name="name"
          value={formdata.name}
          placeholder="Enter your name "
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          value={formdata.email}
          placeholder="Enter your email "
          onChange={handleChange}
        />
        <input
          type="password"
          name="pass"
          value={formdata.pass}
          placeholder="Enter password "
          onChange={handleChange}
        />
        <input
          type="password"
          name="cpass"
          value={formdata.cpass}
          placeholder="confirm password "
          onChange={handleChange}
        />
        <button type="submit">Submit</button>
      </form>
      
    </div>
  );
}

export default AddUser