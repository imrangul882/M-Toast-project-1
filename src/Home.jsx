import React from 'react'
import { toast } from 'react-toastify'

function Home() {
 
    const handleSuccess =()=> {
        toast.success("success message");
    };
    const handleError =()=> {
        toast.error("something went wrong");
    };
    const handleInfo = ()=> {
        toast.info("This is info");
    };
    const handleWarning =()=> {
        toast.warning("warning");
    };
  return (
    <div style={{textAlign:'center', marginTop:'50px'}}>
        <h2>React Toastify</h2>
        <button onClick={handleSuccess}>success</button>
        <button onClick={handleError}>Error</button>
        <button onClick={handleInfo}>Info</button>
        <button onClick={handleWarning}>Warning</button>
    </div>
  )
}

export default Home