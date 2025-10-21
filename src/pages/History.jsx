import React, { useEffect, useState } from 'react'
  import Box from '@mui/material/Box';
import { Link } from 'react-router-dom';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import { MdDelete } from "react-icons/md";
import { getHistoryAPI } from '../services/allAP';
import { deleteHistoryAPI } from '../services/allAP';

function History() {
  const[resume,setResume]=useState([])
  useEffect(()=>{
    getHistory()
  },[])

  const getHistory=async()=>{ 
    //try catch to get history
    try {
      
      const result=await getHistoryAPI()
      console.log(result)
      setResume(result.data)
    } catch (err) {
      console.log(err);
      
    }
   
  }
   const handleDeleteHistory=async(id)=>{
      try {
        await deleteHistoryAPI(id)
        getHistory()
      } catch (err) {
        console.log(err)
      }
    }
  return (
        <div className='container-fluid'>
          <h2 className='my-5 text-center'>Resume Downloaded History</h2>
        
          <Link style={{marginTop:'-80px'}}  className='float-end me-5 text text-decoration-none' to={'/'}>
          Back</Link>




          <div className='row'>
            {resume?.length>0 ?
            resume?.map(res=>(
            <div className='col-md-4 '>
               <Box component="section" sx={{ p: 2, textAlign:'center' ,marginTop:"25px" ,height:"500px", marginBottom:"25px;"}} className="border rounded shadow ">
              <div className='d-flex align-items-center justify-content-between'>
                <h6 className='text-start'>Review At:<br/>{res?.timeStamp}</h6>
                <button className='btn text-danger fs-3' onClick={()=>handleDeleteHistory(res?.id)}> <MdDelete /></button>

          
              </div>
              <div className=" border rounded p-3">
                <img src={res.imgUrl} alt="resume-img" className='img-fluid' />
              </div>

             


            {/* <Paper elevation={3} sx={{ p: 2 }}>
                <h2>Name</h2>
                <h5>Job Title</h5>
                <p><span>Phone</span>|<span>Email</span>|<span>Location</span></p>
                <p>
                    <a href="">GitHub</a>|
                    <a href="">LinkedIn</a>|
                    <a href="">Portfolio</a>
                </p>

                <Divider sx={{ fontSize: '23px' }}>SUMMARY</Divider>
                <p className='"text=start'>User Summary</p>


                <Divider sx={{ fontSize: '23px' }}>Education</Divider>
                <h4>Qualification</h4>
                <p><span>College</span>|<span>University</span>|<span>Year of Passing</span></p>

                <Divider sx={{ fontSize: '23px' }}>Professional Experience</Divider>
                <h5>User Job</h5>
                <p><span>Company</span>|<span>Location</span>|<span>Duration</span></p>
                <Divider sx={{ fontSize: '23px' }}>Skills</Divider>
                <Stack direction={'row'} sx={{flexWrap:"wrap",gap:"10px"}}>

                    <Button variant="contained">user skill</Button>
                    
                </Stack>


            </Paper > */}
        </Box>
            </div>
            ))
             :
            <h3 className='text-danger fw-bold my-3'>"History is not available</h3>
}
          </div>
    </div>
  )
}

export default History