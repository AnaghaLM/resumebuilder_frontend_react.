
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { FaEdit } from "react-icons/fa";
import TextField from '@mui/material/TextField';
import { IoCloseSharp } from "react-icons/io5";
import { getSingleResumeAPI } from '../services/allAP';
import { useEffect } from 'react';
import { editResumeAPI } from '../services/allAP';
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight: '80vh',
  overflow: 'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};
function Edit({resumeId ,setUpdate}) {
  console.log(resumeId)
  const [open, setOpen] = React.useState(false);
  const[userInput,setUserInput]=React.useState({})
  const[userSkill,setUserSkill]=React.useState("")
   useEffect(()=>{
    getEditResume()
  },[])
  const handleOpen = () => setOpen(true);


  const handleClose = () => setOpen(false);

 
  const getEditResume=async()=>{
    try {
      const results=await getSingleResumeAPI(resumeId)
      console.log(results)
      setUserInput(results.data)
    } catch (error) {
      
    }
  }
  const addSkill=()=>{
    if(userSkill){
      if(userInput?.skills?.includes(userSkill))
      {
        alert('Given skill already exist....add another one')
      }
      else{
        setUserInput({...userInput,skills:[...userInput.skills,userSkill]})
      }
      setUserSkill('')
    }
  }
  const removeSkill=(skill)=>{
    setUserInput({...userInput,skills:userInput.skills.filter(sk=>sk!=skill)})
  }
const editResume=async()=>{
  try{
    const results=await editResumeAPI(resumeId,userInput)
    console.log(results)
    setUpdate(results?.data)
    handleClose()
  }
  catch(err){
    console.log(err)
  }
}
  return (
    <div>
      <button onClick={handleOpen} className='btn'><FaEdit className="text-primary fs-3" /></button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Text in a modal
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>


            {/* add all the portions needs to be modified fromo the switch cases */}

            


            <div>
              <h3>Personal Details</h3>
              <div className='d-flex flex-column ' >
                <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, name: e.target.value } })} id="standard-name" label="Full Name" variant="standard" value={userInput?.personalData?.name} />
                <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, jobTitle: e.target.value } })} id="standard-job" label="Job Title" variant="standard"   value={userInput?.personalData?.jobTitle} />
                <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, location: e.target.value } })} id="standard-loc" label="Location" variant="standard"   value={userInput?.personalData?.location}/>
                          

              </div>
            </div>


            <div>
              <h3>Contact Details</h3>
              <div className='d-flex flex-column ' >
                  <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, email: e.target.value } })}   value={userInput?.personalData?.email}          id="standard-email" label="Email" variant="standard" />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, phone: e.target.value } })}   value={userInput?.personalData?.phone} id="standard-number" label="Phone Number" variant="standard" />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, github: e.target.value } })}   value={userInput?.personalData?.github} id="standard-github" label="GitHub Profile Link" variant="standard" />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, linkedin: e.target.value } })}   value={userInput?.personalData?.linkedin} id="standard-linkedin" label="LinkedIn Link" variant="standard" />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, portfolio: e.target.value } })}   value={userInput?.personalData?.portfolio} id="standard-portfolio" label="Portfolio Link" variant="standard" />
                
              </div>
            </div>

            <div>
              <h3>Education Details</h3>
              <div className='d-flex flex-column ' >
                 <TextField  onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, course: e.target.value } })}   value={userInput?.education?.course}  id="standard-course" label="Course" variant="standard" />
                            <TextField  onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, college: e.target.value } })}   value={userInput?.education?.college} id="standard-college" label="College" variant="standard" />
                            <TextField  onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, university: e.target.value } })}   value={userInput?.education?.university} id="standard-university" label="University" variant="standard" />
                            <TextField  onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, year: e.target.value } })}   value={userInput?.education?.year} id="standard-year" label="Year of Passout" variant="standard" />
                
              </div>
            </div>




            <div>
              <h3>Professional Details</h3>
              <div className='d-flex flex-column ' >
                   <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, jobRole: e.target.value } })}   value={userInput?.experience?.jobRole}  id="standard-job" label="Job or Internship" variant="standard" />
                            <TextField  onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, company: e.target.value } })}   value={userInput?.experience?.company} id="standard-company" label="Company" variant="standard" />
                            <TextField  onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, jobLocation: e.target.value } })}   value={userInput?.experience?.jobLocation} id="standard-location" label="Location" variant="standard" />
                            <TextField  onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, duration: e.target.value } })}   value={userInput?.experience?.duration} id="standard-duration" label="Duration" variant="standard" />
                

              </div>
            </div>



            <div>
              <h3>Professional Summary</h3>
              <div className='d-flex flex-column '>

 <TextField onChange={(e) => setUserInput({ ...userInput, summary:e.target.value } )}  value={userInput?.summary} multiline rows={4} id="standard-summary" label="write a short summary about yourself" variant="standard" />


              </div>
            </div>


            <h3>Skills</h3>
             <div className='d-flex align-items-center justify-content-between' >
            {/* <TextField  ref={userSkillRef} sx={{ width: '80%' }} id="standard-skill" label="Add skill" variant="standard" /> */}
            

            <input onChange={(e) => setUserSkill(e.target.value)} type="text" className='form-control' placeholder='Add skill' />
                                
            <button className='btn btn-primary' onClick={addSkill}>ADD</button>
          </div>



              <h5 className='mt-3'>Selected Skills:</h5>
                      <div className='d-flex flex-wrap my-3'>
                      {
                             userInput?.skills?.length > 0 ?
                               
                             
                             
                             userInput.skills.map(skill=>( <span className='btn btn-primary m-1'>
                              {skill}
                          <button className='btn text-light' onClick={()=>removeSkill(skill)}> 
                            <IoCloseSharp className='fs-4' /></button>
                        </span>))
                                   :
                             <span>NIL</span>
            
                      } 
                       
            
                      </div>










        














          </Typography>
          <Button className='m-3' onClick={editResume}>UPDATE</Button>
        </Box>
      </Modal>
    </div>

  )
}

export default Edit