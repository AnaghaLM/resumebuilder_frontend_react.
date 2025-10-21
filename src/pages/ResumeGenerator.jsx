import Button from '@mui/material/Button'

import React from 'react'
import { FaFile } from "react-icons/fa";
import { FaFileDownload } from "react-icons/fa";
import { Link } from 'react-router-dom';

function ResumeGenerator() {
  return (
    <div className='container-fluid'>
      <h3 className='text-center mt-5'>Create a job-winning Resume in minutes</h3>
      <div className="row p-5 " style={{display:"flex", alignItems:"center", justifyContent:"center"}}>
        <div className="col-lg-5 p-5 border rounded  shadow text-center">
         <h2><FaFile /></h2> 
          <h3>Add Your Information</h3>
          <p>Add pre-written examples to each section</p>
          <h4>Step 1</h4>
        </div>
          <div className="col-lg-2"></div>
          <div className="col-lg-5 p-5 border rounded  shadow text-center">
            <h2> <FaFileDownload /></h2>
           
          <h3>Download your Resume</h3>
          <p>Download and start applying</p>
          <h4>Step 2</h4>
        </div>

      </div>
     
      <div style={{display:"flex",justifyContent:"center",margin:"60px"}}>
         <Link to={'/form'}>
        <Button style={{ backgroundColor:"purple",color:'white'}} className=' text-center'>Lets Start</Button>
        </Link>
</div>

    </div>
  )
}

export default ResumeGenerator