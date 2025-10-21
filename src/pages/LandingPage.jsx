import React from 'react'
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <div style={{ overflow: 'hidden' }}>

      <div>

        <div style={{ backgroundImage: "url('https://www.discuss.io/wp-content/uploads/2022/07/shutterstock_1503919103-2048x1152.jpg')", backgroundAttachment: "fixed", width: '1520px', height: '800px', backgroundSize: 'cover', backgroundPosition: 'top' }}>

          <div className='row'>

            <div className='col-md-4 col-12'></div>
            <div className='col-md-4 col-12 border box-shadow py-5 rounded text-center' style={{ backgroundColor: "rgb(255,255,255,0.3)", marginTop: "80px" }}>

              <h3>Designed to get hired.</h3>
              <h4>Your skills, your story, your next <br />job - all in one.</h4>

              <Link to={'/resume'}> <Button style={{ backgroundColor: "purple" }} variant="contained">MAKE YOUR RESUME</Button></Link>

            </div>


          </div>

        </div>

      </div>



      <h2 className='text-center mt-5'>Tools</h2>
      <div className='row justify-content-center mb-5'>

        <div className='col-md-4 col-6 me-'>
          <h1>Resume</h1>
          <p>Create unlimited new resumes and easily edit them afterwards.</p>

          <h1>Cover Letters</h1>
          <p>Easily write professional cover letters.</p>

          <h1>Jobs</h1>
          <p>Automatically receive new and relevent job posting.</p>

          <h1>Applications</h1>
          <p>Effortessly manage and track your job applications in an organized manner</p>

        </div>
        <div className='col-md-4 col-6 ms-5'>

          <img style={{ width: "400px" }} src="https://cdn-images.zety.com/pages/good_resume_templates_011.jpg" alt="" />

        </div>

      </div>

      <div style={{ backgroundImage: "url('https://wallpapercave.com/wp/wp7728155.jpg')", backgroundAttachment: "fixed", width: '1530px', height: '800px', backgroundSize: 'cover', backgroundPosition: 'top' }}></div>


      <h2 className='text-center mt-5'>Testimony</h2>

      <div className='row justify-content-center' style={{ marginBottom: "30px" }}>

        <div className='col-md-4 col-6 me-5'>

          <h4>Trusted by proffesionals worldwide.</h4>
          <p>At LiveCareer,we don't just help you create resumes - we help you land the job. Weather you are a seasoned proffesional or just starting out, our tools are designed to get results. <br /><br /> In fact, users who used LiveCareer reported getting hired an average of 48 day fater. <br /><br />Join thousands of job seekers who've fast-tracked their career with a resume that truly stands out</p>

        </div>
        <div className='col-md-4 col-6 ms-5'>

          <div className='row'>

            <div className='col-md-4 col-4'>
              <img className='mb-3' src="https://tse1.mm.bing.net/th/id/OIP.c-53zO1AWAnoX_2T8IddvwHaFl?pid=ImgDet&w=474&h=357&rs=1&o=7&rm=3" alt="" height={'100px'} />

              <img className='mb-3' src="https://tse4.mm.bing.net/th/id/OIP.ckeqkEDKVBH1Q1EL3nckGQHaFl?pid=ImgDet&w=474&h=357&rs=1&o=7&rm=3" alt="" height={'100px'} />

              <img className='mb-3' src="https://tse1.mm.bing.net/th/id/OIP.5lJ06ShuIDorve30oI9ZVwHaFl?pid=ImgDet&w=474&h=357&rs=1&o=7&rm=3" alt="" height={'100px'} />

            </div>
            <div className='col-md-4 col-4'>

              <img className='mb-3' src="https://www.allprodad.com/wp-content/uploads/2021/03/05-12-21-happy-people.jpg" alt="" height={'100px'} />

              <img className='mb-3' src="https://img.freepik.com/premium-photo/american-man_62972-2591.jpg" alt="" height={'100px'} />

              <img className='mb-3' src="https://thumbs.dreamstime.com/b/young-african-american-man-smiling-happy-standing-park-226493171.jpg" alt="" height={'100px'} />

            </div>


            <div className='col-md-4 col-4'>

              <img className='mb-3' src="https://tse3.mm.bing.net/th/id/OIP.Sn2Yb54_TM_I1T4HihpMlwHaFZ?w=1600&h=1167&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" height={'100px'} />

              <img className='mb-3' src="https://thumbs.dreamstime.com/b/young-hispanic-man-smiling-happy-standing-city-232400002.jpg" alt="" height={'100px'} />

              <img className='mb-3' src="https://img.freepik.com/premium-photo/europan-white-people-young-man-smile-camera-city_884296-12392.jpg" alt="" height={'100px'} />

            </div>



          </div>

        </div>

      </div>

    </div>
  )
}

export default LandingPage