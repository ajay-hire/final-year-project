import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 text-[#707070]'>
        <p>ABOUT <span className='text-gray-700 font-semibold'>US</span></p>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-12'>
        <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
          <p>Welcome to MediBook, a modern doctor appointment booking platform
            designed to simplify the way patients connect with healthcare
            professionals. We help users find trusted doctors, explore
            specialties, and book appointments quickly and easily, all from one
            secure and user-friendly platform.</p>
          <p>At MediBook, we understand that managing healthcare can be
            time-consuming and stressful. That's why we focus on providing a
            smooth, reliable experience that saves time for both patients and
            doctors, while ensuring transparency, convenience, and accessibility
            in healthcare services.</p>
          <b className='text-gray-800'>Our Vision</b>
          <p>Our vision at MediBook is to create a seamless digital healthcare
            ecosystem where patients can access quality medical care without
            delays or complications. We aim to bridge the gap between patients
            and healthcare providers by using technology to make healthcare more
            efficient, reliable, and accessible for everyone.</p>
        </div>
      </div>

      <div className='text-xl my-4'>
        <p>WHY  <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
      </div>

      <div className='flex flex-col md:flex-row mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>EFFICIENCY:</b>
          <p>Book doctor appointments quickly with a streamlined and easy-to-use
            system that fits perfectly into your busy schedule.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>CONVENIENCE: </b>
          <p>Access a wide network of trusted and verified healthcare
            professionals across multiple specialties, all in one place.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>PERSONALIZATION:</b>
          <p >Receive personalized doctor recommendations, appointment reminders,
            and health updates tailored to your needs.</p>
        </div>
      </div>

    </div>
  )
}

export default About
