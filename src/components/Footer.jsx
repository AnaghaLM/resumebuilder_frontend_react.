import React from 'react'
import { MdEmail } from "react-icons/md";
import { IoIosPhonePortrait } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
function Footer() {
    return (
        <div className='d-flex align-items-center justify-content-center text-light' style={{ height: "400px", backgroundColor: 'purple' }} >
            <div className='text-center'><h1>Contact Us</h1>
                <h5><MdEmail />resumebuilder@gmail.com</h5>
                <h5><IoIosPhonePortrait />9087653432</h5>
                <h1>Connect with  Us</h1>

                <div className='d-flex align-items-center justify-content-center fs-4 mt-3 '>

                    <FaWhatsapp className='me-2' />
                    <FaInstagram className='me-2' />
                    <FaLinkedin/>

                </div>
                <p className='mt-3'>Designed and build with love using react</p>
            </div>
        </div>
    )
}

export default Footer
