import React from 'react'
import { toast } from 'react-toastify'
const Home = () => {
    const handleSuccess = ()=>{
        toast.success("successfully ")
    }
    const handleError = ()=>{
        toast.error("something went wrong")
    }
    const handleInfo = ()=>{
        toast.info("This is info")
    }
    const handleWarning = ()=> {
        toast.warning("warning")
    }
  return (
    <div style={{textAlign:'center', marginTop:'50px'}}>
        <h2 style={{color:'purple'}}><marquee>React Toastify By IMRAN , FARHAN</marquee></h2>
        <button onClick={handleSuccess}style={{backgroundColor:'green',
            color: 'aqua',
            padding: '20px 20px',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer'}}>success</button>
        <button onClick={handleError}style={{backgroundColor:'red',
            color: 'aqua',
            padding: '20px 20px',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer'}}>Error</button>
        <button onClick={handleInfo}style={{backgroundColor:'blue',
            color: 'white',
            padding: '20px 20px',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer'}}>Info</button>
        <button onClick={handleWarning}style={{backgroundColor:'yellow',
            color: 'blue',
            padding: '20px 20px',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer'}}>Warning</button>
    </div>
  )
}

export default Home