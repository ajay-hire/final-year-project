import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='mt-24 pb-10'>
      <div className='glass-panel overflow-hidden rounded-[34px] px-6 py-10 sm:px-8 lg:px-10'>
        <div className='grid gap-10 lg:grid-cols-[1.4fr_0.8fr_0.9fr]'>
          <div>
            <img className='mb-6 w-44' src={assets.logo} alt="Medibook logo" />
            <p className='max-w-xl text-base leading-8 text-slate-600'>
              Medibook is a doctor appointment platform built to make discovery, scheduling, and follow-up care feel simple. Patients get a calmer booking journey and clinics get a cleaner way to stay organized.
            </p>
            <div className='mt-6 flex flex-wrap gap-3 text-base font-medium text-slate-600'>
              <div className='rounded-full bg-white px-4 py-2 shadow-sm'>Trusted specialists</div>
              <div className='rounded-full bg-white px-4 py-2 shadow-sm'>Secure booking flow</div>
              <div className='rounded-full bg-white px-4 py-2 shadow-sm'>Patient-friendly dashboard</div>
            </div>
          </div>

          <div>
            <p className='display-font text-xl font-semibold text-slate-900'>Explore</p>
            <div className='mt-5 space-y-3 text-base text-slate-600'>
              <Link className='block transition-all hover:text-primary' to='/'>Home</Link>
              <Link className='block transition-all hover:text-primary' to='/doctors'>Doctors</Link>
              <Link className='block transition-all hover:text-primary' to='/about'>About Medibook</Link>
              <Link className='block transition-all hover:text-primary' to='/contact'>Contact</Link>
            </div>
          </div>

          <div>
            <p className='display-font text-xl font-semibold text-slate-900'>Contact</p>
            <div className='mt-5 space-y-3 text-base text-slate-600'>
              <p>+1 (212) 456-7890</p>
              <p>support@medibook.com</p>
              <p>1428 Maplewood Drive, Austin, TX 78704</p>
            </div>

            <div className='mt-6 rounded-[26px] bg-slate-950 p-5 text-white'>
              <p className='text-base uppercase tracking-[0.16em] text-slate-300'>Patient help</p>
              <p className='mt-2 display-font text-2xl font-semibold'>We keep bookings moving.</p>
            </div>
          </div>
        </div>

        <div className='mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-base text-slate-500 sm:flex-row sm:items-center sm:justify-between'>
          <p>Copyright 2026 Medibook. All rights reserved.</p>
          <p>Built for dependable doctor discovery and appointments.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
