import React from 'react'
import { useNavigate } from 'react-router-dom'

const Banner = () => {
  const navigate = useNavigate()

  return (
    <section className='py-20'>
      <div className='grid gap-8 xl:grid-cols-[0.88fr_1.12fr] xl:items-start'>
        <div className='rounded-[34px] border border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#e8efff_100%)] px-8 py-10 text-slate-900 shadow-[0_24px_70px_rgba(15,23,42,0.06)]'>
          <p className='text-base font-semibold uppercase tracking-[0.2em] text-primary'>Built for calmer booking</p>
          <h2 className='mt-4 display-font text-3xl font-semibold leading-tight text-slate-900'>
            Medibook keeps the appointment process clear from search to confirmation.
          </h2>
          <p className='mt-5 text-lg leading-8 text-slate-600'>
            Patients should not have to bounce between calls, notes, and uncertain schedules. Medibook brings discovery, booking, and follow-ups into one quiet workflow.
          </p>

          <div className='mt-8 space-y-4 border-t border-slate-200 pt-6'>
            <div className='flex items-start gap-4'>
              <span className='mt-1 h-3 w-3 rounded-full bg-emerald-400' />
              <p className='text-base leading-8 text-slate-700'>Browse doctors by speciality and availability without digging through cluttered listings.</p>
            </div>
            <div className='flex items-start gap-4'>
              <span className='mt-1 h-3 w-3 rounded-full bg-cyan-300' />
              <p className='text-base leading-8 text-slate-700'>Reserve appointments in a few steps and manage your visit history from one account.</p>
            </div>
            <div className='flex items-start gap-4'>
              <span className='mt-1 h-3 w-3 rounded-full bg-indigo-300' />
              <p className='text-base leading-8 text-slate-700'>Handle profile updates and payment verification inside the same patient journey.</p>
            </div>
          </div>
        </div>

        <div className='rounded-[34px] border border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#e8efff_100%)] px-6 py-8 shadow-[0_24px_70px_rgba(15,23,42,0.06)] sm:px-8'>
          <div className='mb-10'>
            <p className='mb-3 text-base font-semibold uppercase tracking-[0.2em] text-primary'>Three simple steps</p>
            <h2 className='section-heading'>A patient flow that feels obvious.</h2>
          </div>

          <div className='space-y-8'>
            <div className='group grid cursor-pointer gap-4 rounded-[28px] border border-slate-200 bg-white px-4 py-4 text-slate-900 transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white hover:shadow-[0_24px_50px_rgba(95,111,255,0.28)] sm:grid-cols-[120px_1fr] sm:items-start'>
              <div className='display-font text-5xl font-semibold text-slate-300 transition-all duration-300 group-hover:!text-white'>01</div>
              <div>
                <p className='display-font text-2xl font-semibold text-slate-900 transition-all duration-300 group-hover:!text-white'>Search with purpose</p>
                <p className='mt-3 max-w-2xl text-base leading-8 text-slate-600 transition-all duration-300 group-hover:!text-white'>Choose a speciality and review the doctors that match what you need, instead of starting from a blank search every time.</p>
              </div>
            </div>

            <div className='border-t border-slate-100 pt-8'>
              <div className='group grid cursor-pointer gap-4 rounded-[28px] border border-slate-200 bg-white px-4 py-4 text-slate-900 transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white hover:shadow-[0_24px_50px_rgba(95,111,255,0.28)] sm:grid-cols-[120px_1fr] sm:items-start'>
                <div className='display-font text-5xl font-semibold text-slate-300 transition-all duration-300 group-hover:!text-white'>02</div>
                <div>
                  <p className='display-font text-2xl font-semibold text-slate-900 transition-all duration-300 group-hover:!text-white'>Pick the right doctor</p>
                  <p className='mt-3 max-w-2xl text-base leading-8 text-slate-600 transition-all duration-300 group-hover:!text-white'>Compare doctor profiles, consultation fees, and open slots so the decision feels informed rather than rushed.</p>
                </div>
              </div>
            </div>

            <div className='border-t border-slate-100 pt-8'>
              <div className='group grid cursor-pointer gap-4 rounded-[28px] border border-slate-200 bg-white px-4 py-4 text-slate-900 transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white hover:shadow-[0_24px_50px_rgba(95,111,255,0.28)] sm:grid-cols-[120px_1fr] sm:items-start'>
                <div className='display-font text-5xl font-semibold text-slate-300 transition-all duration-300 group-hover:!text-white'>03</div>
                <div>
                  <p className='display-font text-2xl font-semibold text-slate-900 transition-all duration-300 group-hover:!text-white'>Confirm and manage</p>
                  <p className='mt-3 max-w-2xl text-base leading-8 text-slate-600 transition-all duration-300 group-hover:!text-white'>Book the appointment, track the payment flow, and return later to manage upcoming visits from your patient account.</p>
                </div>
              </div>
            </div>
          </div>

          <div className='mt-10 flex flex-col gap-3 sm:flex-row'>
            <button
              onClick={() => { navigate('/doctors'); scrollTo(0, 0) }}
              className='rounded-full bg-slate-950 px-6 py-3.5 text-base font-semibold text-white transition-all hover:-translate-y-0.5'
            >
              Browse Doctors
            </button>
            <button
              onClick={() => { navigate('/login'); scrollTo(0, 0) }}
              className='rounded-full border border-slate-200 bg-slate-50 px-6 py-3.5 text-base font-semibold text-slate-700 transition-all hover:border-primary hover:text-primary'
            >
              Create Account
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Banner
