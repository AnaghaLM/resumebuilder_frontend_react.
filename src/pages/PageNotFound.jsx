import React from 'react'
import { HiOutlineEmojiSad } from "react-icons/hi";
import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';
function PageNotFound() {
  return (
   
          <div className='container' >
      <div className='row'style={{height:'100vh' ,display:"flex", alignItems:"center",justifyContent:"center"}}>
        <div className='col-lg-6' style={{display:'flex',justifyContent:'center',flexDirection:"column", alignItems:'center'}}>
         <h2 style={{fontSize:'30px'}}>PAGE NOT FOUND</h2>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStjDk7Q6b2BDpc0v2LFJlEjyYUDncgq_D9nQ&s" alt="" width={'400px'} height={'400px'} />
       <Link to={'/'}>
         <Button variant="contained" style={{backgroundColor:'purple'}}>BACK TO HOME</Button>
      </Link>
        </div>
        
     


         
       
      </div>
    </div>



    



  
  )
}

export default PageNotFound