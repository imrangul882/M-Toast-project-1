// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
// import { useForm } from 'react-hook-form'

// function App() {
//   const {
//     register,
//     handleSubmit,
//   formState:{errors},
//   } = useForm();
//   const onSubmit = (data)=>{
//     console.log(data); 
    
//   }
//   return (
//     <>
//        {/* Validation within form */}
// <div>
//   <h1>React Hook Form</h1>
//   <form onSubmit={handleSubmit(onSubmit)}>
//     <div>
//       <input type="text"
//       placeholder='Enter your name' 
//       {...register("name", {required:"Name is required",})}
//       style={{
//         width: '600px',
//         margin: "10px",
//         padding: "10px",
//         border:errors.name ? "2px solid red": "10px solid green",
//         borderRadius:"5px"
//       }}
//       />

//       {errors.name && (
//         <p style={{color:"red", marginTop:"5px"}}>{errors.name.message}</p>
//       )}
//       </div>
        
//         {/* Email */}
//        <div>
//       <input type="text"
//       placeholder='Enter your email' 
//       {...register("email", {required:"Email is required",
//        pattern:{
//          value:/^\S+@\$/i,
//          message:"Invalid Email"
//        } 
//       })}
//       style={{
//         width: '600px',
//         padding: "10px",
//         margin: "5px",
//         border:errors.email ? "2px solid red": "10px solid green",
//         borderRadius:"5px"
//       }}
//       />
      
//       {errors.email && (
//         <p style={{color:"red", marginTop:"5px"}}>{errors.email.message}</p>
//       )}
//       </div>

//          {/* Password */}
//       <div>
//       <input type="password"
//       placeholder='Enter your password' 
//       {...register("password", {required:"Password is required",
//       minLenght:{
//         value: 6,
//         message:"Minimum 6 characters"
//       },
//       maxLenght:{
//         value: 12,
//         message:"Maximum 12 characters"
//       }
//       })}
//       style={{
//         width:'100',
//         padding:"100px",
//         border:errors.password ? "2px solid red": "10px solid green",
//         borderRadius:"5px"
//       }}
//       />
      
//       {errors.password && (
//         <p style={{color:"red", marginTop:"5px"}}>{errors.password.message}</p>
//       )}
//       </div>
//              <button type='submit'>submit</button>
//   </form> 
//  </div>
//      </>
//    ) 
//   }

// export default App

import React from "react";
import Home from "./components/Home";
import { ToastContainer } from "react-toastify";


const App = () => {
  return (
    <div>
      <Home/>
      <ToastContainer/>

   </div>
  )
}

export default App