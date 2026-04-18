import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const Header = () => {
  const navigate = useNavigate()
  const { doctors } = useContext(AppContext)

  const specialityCount = [...new Set(doctors.map((doctor) => doctor.speciality))].length

  return (
    <section className='relative w-full overflow-hidden rounded-[28px] border border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#e8efff_100%)] px-4 pb-6 pt-8 text-slate-900 shadow-[0_28px_80px_rgba(15,23,42,0.08)] sm:rounded-[36px] sm:px-8 sm:pb-8 sm:pt-10 lg:px-12 lg:pt-12'>
      <div className='absolute -left-20 top-0 h-72 w-72 rounded-full bg-primary/20 blur-3xl' />
      <div className='absolute right-0 top-10 h-64 w-64 rounded-full bg-cyan-300/20 blur-3xl' />
      <div className='absolute bottom-0 left-1/3 h-32 w-32 rounded-full bg-white/60 blur-3xl' />

      <div className='relative grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-10'>
        <div className='max-w-2xl'>
          <div className='mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-700 sm:mb-6 sm:py-2.5 sm:text-sm sm:tracking-[0.2em]'>
            <span className='h-2 w-2 rounded-full bg-emerald-400' />
            Care that stays booked
          </div>

          <h1 className='display-font text-[2.45rem] font-semibold leading-[1.05] text-slate-900 sm:text-5xl lg:text-6xl'>
            Smarter booking for patients who want <span className='text-primary'>fast access</span> to trusted care.
          </h1>

          <p className='mt-5 max-w-xl text-base leading-7 text-slate-600 sm:mt-6 sm:text-xl sm:leading-8'>
            Medibook helps you compare specialists, reserve appointments, and manage follow-ups in one calm, reliable place.
          </p>

          <div className='mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4'>
            <button
              onClick={() => { navigate('/doctors'); scrollTo(0, 0) }}
              className='rounded-full bg-slate-950 px-7 py-3.5 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary'
            >
              Explore Doctors
            </button>
            <a
              href='#speciality'
              className='flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-base font-semibold text-slate-700 transition-all hover:border-primary/30 hover:bg-primary/5 hover:text-primary'
            >
              Browse Specialities
              <img className='w-3' src={assets.arrow_icon} alt="" />
            </a>
          </div>

          <div className='mt-7 flex flex-col items-start gap-4 rounded-[24px] border border-slate-200 bg-white/80 p-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:rounded-[28px]'>
            <img className='w-24 sm:w-32' src={assets.group_profiles} alt="Patients using Medibook" />
            <p className='max-w-md text-base leading-7 text-slate-600'>
              Join patients booking visits with specialists, reviewing availability, and handling payments without the usual back-and-forth.
            </p>
          </div>
        </div>

        <div className='relative'>
          <div className='absolute -bottom-3 right-0 z-20 hidden rounded-3xl bg-white p-4 text-slate-900 shadow-2xl md:block'>
            <p className='text-sm uppercase tracking-[0.18em] text-slate-500'>Specialities</p>
            <p className='mt-2 display-font text-3xl font-semibold'>{specialityCount}</p>
            <p className='text-base text-slate-500'>Clinical categories</p>
          </div>

          <div className='relative overflow-hidden rounded-[28px] border border-slate-200 bg-white/75 p-3 shadow-[0_24px_60px_rgba(15,23,42,0.08)] sm:rounded-[32px] sm:p-4'>
            <div className='absolute inset-x-6 top-6 h-12 rounded-full bg-white/50 blur-2xl' />
            <div className='relative rounded-[24px] bg-[linear-gradient(160deg,#6b7aff_0%,#5568ff_44%,#2536aa_100%)] px-4 pt-6 sm:rounded-[28px] sm:px-6 sm:pt-8'>
              <div className='mb-5 flex items-start justify-between gap-3 sm:mb-6 sm:gap-4'>
                <div>
                  <p className='text-sm uppercase tracking-[0.14em] text-white/70 sm:text-base sm:tracking-[0.18em]'>Priority Appointments</p>
                  <p className='mt-2 display-font text-xl font-semibold text-white sm:text-2xl'>Book within minutes</p>
                </div>
                <div className='rounded-2xl bg-white/10 px-3 py-2 text-right sm:px-4 sm:py-3'>
                  <p className='text-xs text-white/70 sm:text-sm'>Support</p>
                  <p className='text-sm font-medium text-white sm:text-base'>24/7 Help Desk</p>
                </div>
              </div>

              <img className='mx-auto mt-2 w-full max-w-md sm:mt-4' src={assets.header_img} alt="Trusted doctors" />

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Header
