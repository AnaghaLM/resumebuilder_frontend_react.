import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { IoCloseSharp } from "react-icons/io5";
import swal from 'sweetalert';
import { addResumeAPI } from '../services/allAP';


const steps = ['Basic Information', 'Content Details', 'Education Details', 'WorkExperience', 'Skills&Certifications', 'Review&Submit'];

function Stepss({userInput,setUserInput,setFinish,setResumeId}) {
 
  console.log(userInput)
  
  const userSkillRef=React.useRef({})

  const skillSuggestionArray = ['REACT', 'ANGULAR', 'NODEJS', 'MONGODB', 'GIT', 'HTML', 'CSS', 'BOOTSTRAP', 'TAILWIND']
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };
  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };
  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };
  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const addSkills=(inputSkill)=>{
    if(inputSkill){
      if(userInput.skills.includes(inputSkill))
      {
        alert("skill already exist")
      }else{
        setUserInput({...userInput,skills:[...userInput.skills,inputSkill]})
        userSkillRef.current.value=""
      }

    }

  }
  const removeSkill=(skill)=>{
    setUserInput({...userInput,skills:userInput.skills.filter(sk=>sk!=skill)})
  }
  //render the content corresponding their array index

  const renderArrayStepContent = (stepCount) => {
    switch (stepCount) {
      case 0:
        return (<div>
          <h3>Personal Details</h3>
          <div className='d-flex flex-column ' >
            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, name: e.target.value } })} id="standard-name" label="Full Name" variant="standard" value={userInput.personalData.name} />
            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, jobTitle: e.target.value } })} id="standard-job" label="Job Title" variant="standard"   value={userInput.personalData.jobTitle} />
            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, location: e.target.value } })} id="standard-loc" label="Location" variant="standard"   value={userInput.personalData.location}/>
           









          </div>
        </div>


        )



      case 1:
        return (<div>
          <h3>Contact Details</h3>
          <div className='d-flex flex-column ' >
            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, email: e.target.value } })}   value={userInput.personalData.email}          id="standard-email" label="Email" variant="standard" />
            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, phone: e.target.value } })}   value={userInput.personalData.phone} id="standard-number" label="Phone Number" variant="standard" />
            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, github: e.target.value } })}   value={userInput.personalData.github} id="standard-github" label="GitHub Profile Link" variant="standard" />
            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, linkedin: e.target.value } })}   value={userInput.personalData.linkedin} id="standard-linkedin" label="LinkedIn Link" variant="standard" />
            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, portfolio: e.target.value } })}   value={userInput.personalData.portfolio} id="standard-portfolio" label="Portfolio Link" variant="standard" />

          </div>
        </div>


        )



      case 2:
        return (<div>
          <h3>Education Details</h3>
          <div className='d-flex flex-column ' >
            <TextField  onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, course: e.target.value } })}   value={userInput.education.course}  id="standard-course" label="Course" variant="standard" />
            <TextField  onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, college: e.target.value } })}   value={userInput.education.college} id="standard-college" label="College" variant="standard" />
            <TextField  onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, university: e.target.value } })}   value={userInput.education.university} id="standard-university" label="University" variant="standard" />
            <TextField  onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, year: e.target.value } })}   value={userInput.education.year} id="standard-year" label="Year of Passout" variant="standard" />

          </div>
        </div>


        )
      case 3:
        return (<div>
          <h3>Professional Details</h3>
          <div className='d-flex flex-column ' >
            <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, jobRole: e.target.value } })}   value={userInput.experience.jobRole}  id="standard-job" label="Job or Internship" variant="standard" />
            <TextField  onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, company: e.target.value } })}   value={userInput.experience.company} id="standard-company" label="Company" variant="standard" />
            <TextField  onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, jobLocation: e.target.value } })}   value={userInput.experience.jobLocation} id="standard-location" label="Location" variant="standard" />
            <TextField  onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, duration: e.target.value } })}   value={userInput.experience.duration} id="standard-duration" label="Duration" variant="standard" />

          </div>
        </div>



        )
      case 4:
        return (<div>
          <h3>Skills and Certifications</h3>
          <div className='d-flex align-items-center justify-content-between' >
            {/* <TextField  ref={userSkillRef} sx={{ width: '80%' }} id="standard-skill" label="Add skill" variant="standard" /> */}
            <input ref={userSkillRef} type="text" className='form-control' placeholder='Add skill'/>
            <button className='btn btn-primary' onClick={()=>addSkills(userSkillRef.current.value)}>ADD</button>
          </div>
          <h5 className='mt-3'>Suggestions</h5>
          <div className='d-flex flex-wrap my-3 '>

            {skillSuggestionArray.map(userSkill => (
              <Button className='m-1' key={userSkill} variant="outlined" onClick={()=>addSkills(userSkill)}>
                {userSkill}
              </Button>

            ))}


          </div>
          <h5 className='mt-3'>Added Skills:</h5>
          <div className='d-flex flex-wrap my-3'>
          {
                 userInput.skills.length>0?
                   
                 
                 
                 userInput.skills.map(skill=>( <span className='btn btn-primary m-1'>{skill}
              <button className='btn text-light' onClick={()=>removeSkill(skill)}> <IoCloseSharp className='fs-4' /></button>
            </span>))
                       :
                 <span>NIL</span>

          } 
           

          </div>




        </div>


        )
      case 5:
        return (<div>
          <h3>Professional Summary</h3>
          <div className='d-flex flex-column ' >

            <TextField onChange={(e) => setUserInput({ ...userInput, summary:e.target.value } )}  value={userInput.summary} multiline rows={4} id="standard-summary" label="write a short summary about yourself" variant="standard" />


          </div>
        </div>



        )


    }

  }
  const handleResume=async()=>{
    const {name,jobTitle,location}=userInput.personalData

    if(name&& jobTitle && location){

      try {
const result= await addResumeAPI(userInput)
 console.log(result);
 swal("Success", "Resume Generated Successfully", "success");
 setFinish(true)
 setResumeId(result?.data?.id)
 
      } 
      catch (err) {
        console.log(err);
        swal("Success", "Resume Generation  Failed", "error");
 setFinish(false)
        
      }
    }else{
      alert("please enter data")
    }
  }
  return (



    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};
          if (isStepOptional(index)) {
            labelProps.optional = (
              <Typography variant="caption">Optional</Typography>
            );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>


          {/* view of  each step */}
          <Box>
            {renderArrayStepContent(activeStep)}
          </Box>


          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}

            
              {activeStep === steps.length - 1 ? 
              <Button onClick={handleResume}>Finish</Button>
              :
              <Button onClick={handleNext}>Next</Button>
              }
          </Box>
        </React.Fragment>
      )}
    </Box>




  );
}

export default Stepss