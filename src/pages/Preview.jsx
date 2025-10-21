import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

//image and pdf
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

import { addDownloadHistoryAPI } from '../services/allAP';

import { FaHistory } from "react-icons/fa";
import { FaFileDownload } from "react-icons/fa";
import Edit from './Edit';
import { Link } from 'react-router-dom';
import { MdArrowBack } from "react-icons/md";



function Preview({ userInput, finish ,resumeId,setUserInput}) {
  const [downloadStatus,setDownloadStatus]=useState(false)
  
  console.log(userInput);


  const downloadCV = async () => {
    console.log("inside download cv")
    const input = document.getElementById('result')
    //get element for taking screenshot
 try{
    const canvas = await html2canvas(input, { scale: 2 })

    //  creating image url
    const imgUrl = canvas.toDataURL('image/png')
    console.log(imgUrl)

    //generate pdf and insert the image in the pdf

    const pdf = new jsPDF()

    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = pdf.internal.pageSize.getHeight()

    //place image inside pdf

    pdf.addImage(imgUrl, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save('resume.pdf')


    //to get date and time
    let tolocalTime = new Date()
    //  console.log(tolocalTime.toLocaleString())
    const timeStamp = tolocalTime.toLocaleString('en-GB', { 
    year: 'numeric', 
    month: 'numeric',   // no leading zero
    day: 'numeric',     // no leading zero
    hour: 'numeric', 
    minute: 'numeric', 
    second: 'numeric',
    hour12: true        // enables AM/PM
  })
  .toUpperCase(); 



    //add download cv to history using api call

    try {
       const result=await addDownloadHistoryAPI({...userInput,imgUrl,timeStamp})
       console.log(result)
       setDownloadStatus(true)
    } 
    catch (err) {
      console.log(err);


    }
    
    }
   catch(err){
    console.log("Error generated pdf")
   }

  }

  return (
    <>
      {

        userInput?.personalData?.name != "" &&
        <div>

          {
            finish &&
            <Stack direction="row" sx={{ justifyContent: 'flex-end', paddingRight: "20px" }}>
              {/* Download Button */}
              <button className="btn" aria-label="Download" onClick={downloadCV}>
                <FaFileDownload className="text-primary fs-3" />
              </button>

              {/* Edit Component */}

             { 
            
               downloadStatus &&
                <>
              <div>
                <Edit  resumeId={resumeId} setUpdate={setUserInput} />
              </div>

              {/* History Link */}
              <Link to='/history' className="btn" aria-label="History">
                <FaHistory className="text-primary fs-3" />
              </Link>
              </>
              }


              <Link to='/resume' className="btn" aria-label="Resume">
                < MdArrowBack className="text-primary fs-3" />
              </Link>


            </Stack>
          }



          <Box id="result" component="section" sx={{ p: 2, textAlign: "center", marginTop: "45px" }}>




            <Paper elevation={3} sx={{ p: 2 }}>
              <h2>{userInput.personalData.name}</h2>
              <h5>{userInput.personalData.jobTitle}</h5>
              <p><span>{userInput.personalData.phone}</span>|<span>{userInput.personalData.email}</span>|<span>{userInput.personalData.location}</span></p>
              <p>
                <a href={userInput.personalData.github}>GitHub</a>|
                <a href={userInput.personalData.linkedin}>LinkedIn</a>|
                <a href={userInput.personalData.portfolio}>Portfolio</a>
              </p>

              <Divider sx={{ fontSize: '23px' }}>SUMMARY</Divider>
              <p className='"text=start'>{userInput.summary}</p>


              <Divider sx={{ fontSize: '23px' }}>Education</Divider>
              <h4>{userInput.education.course}</h4>
              <p><span>{userInput.education.college}</span>|<span>{userInput.education.university}</span>|<span>{userInput.education.year}</span></p>

              <Divider sx={{ fontSize: '23px' }}>Professional Experience</Divider>
              <h5>{userInput.experience.jobRole}</h5>
              <p><span>{userInput.experience.company}</span>|
                <span>{userInput.experience.jobLocation}</span>|
                <span>{userInput.experience.duration}</span></p>
              <Divider sx={{ fontSize: '23px' }}>Skills</Divider>
              <Stack direction={'row'} sx={{ flexWrap: "wrap", gap: "10px" }}>
                {userInput.skills?.map(skill => (
                  <Button variant="contained">{skill}</Button>

                ))

                }


              </Stack>


            </Paper >
          </Box>
        </div>
      }

    </>
  )
}

export default Preview