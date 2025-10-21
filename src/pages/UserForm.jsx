import React, { useState } from 'react'
import Preview from "../pages/Preview"
import Stepss from "../pages/Stepss"




function UserForm() {
  const [userInput, setUserInput] = React.useState({
      personalData: {
        name: "",
        jobTitle: "",
        location: "",
        email: "",
        phone: "",
        github: "",
        linkedin: "",
        portfolio: ""
  
  
      },
      education: {
        course: "",
        university: "",
        college: "",
        year: ""
  
      },
      experience: {
        jobRole: "",
        company: "",
        jobLocation: "",
        duration: ""
      },
      skills: [],
      summary: ""
  
  
  
    })
    //state for finish
    const  [finish,setFinish]=React.useState(false)
    //state for holding resume id
    const[resumeId,setResumeId]=useState("")
  return (
   <>
   {
    finish ?
  <div className="container-fluid my-5">
          <div className="row">
            <div className="col-md-3"></div>
          <div className="col-md-6">
            <Preview userInput={userInput} finish={finish} resumeId={resumeId} setUserInput={setUserInput} />
          </div>
          <div className="col-md-3"></div>
          </div>
        </div>:
   

     <div className='container'>
      <div className='row p-5'>
        <div className='col-lg-6'>
          <Stepss userInput={userInput}  setUserInput={setUserInput} setFinish={setFinish} setResumeId={setResumeId}/>
        </div>
        <div className='col-lg-6'>
          <Preview userInput={userInput}/>
        </div>
      </div>
    </div>
   }
    
  

    
  </>
  )
}

export default UserForm