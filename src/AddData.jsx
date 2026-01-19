import React from 'react'
import { useState } from "react";
import axios from "axios";
import {useNavigate} from 'react-router-dom'

function AddData() {
const navigate = useNavigate();
const [formdata,setformdata]=useState({
    name:'',
    phone:'',
    image:''
})
const convertBase64=(file)=>{
    return new Promise((resolve,reject)=>{
        const fileReader=new FileReader();  //rteading file
        fileReader.readAsDataURL(file)    //convert to dataURL format
        fileReader.onload=()=>{
        
                resolve(fileReader.result);

            };
            fileReader.onerror=(error)=>{
                reject(error)
            }
        })
    
}
const handleChange=async(e)=>{
    if(e.target.name==="image"){
        const file=e.target.files[0];
        const base64=await convertBase64(file);
        setformdata({...formdata,[e.target.name]:base64})
    }else{
        setformdata({...formdata,[e.target.name]:e.target.value})
    }
}  
const handleSubmit=async(e)=>{
    e.preventDefault();
    try{
        const token=localStorage.getItem('token');
        if(!token){
            alert('Authentication required');

        }
        const  res=await axios.post(`${import.meta.env.VITE_API_URL}addData`,formdata,{
            headers:{
                Authorization:`Bearer ${token}`
            }
        })
        console.log(res);
        if(res.status==201){
            alert("Data added successfully")
            navigate("/")
           

        }
        else{
            alert("Data addition failed!!!")
        }
        
    }
    catch(error){
        alert("error adding data")
    }

} 
  return (
    <div className='page-wrapper'>
      <form onSubmit={handleSubmit} className='form-card'>
        <h2> Upload Data</h2>
        <input
          type="text"
          name="name"
          value={formdata.name}
          placeholder="Enter your name "
          onChange={handleChange}
        />
        <input
          type="number"
          name="phone"
          value={formdata.phone}
          placeholder="Enter your phone number "
          onChange={handleChange}
        />
        <input type="file" name="image" onChange={handleChange} />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default AddData