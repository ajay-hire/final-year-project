import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialityMenu = () => {
  return (
    <section id='speciality' className='py-20'>
      <div className='rounded-[34px] border border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#e8efff_100%)] px-5 py-8 shadow-[0_24px_70px_rgba(15,23,42,0.06)] sm:px-8 sm:py-10'>
        <div className='mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
          <div className='max-w-2xl'>
            <p className='mb-3 text-base font-semibold uppercase tracking-[0.2em] text-primary'>Care Paths</p>
            <h2 className='section-heading'>Find the right specialist without guessing.</h2>
          </div>
          <p className='max-w-xl text-lg leading-8 text-slate-600'>
            Pick a speciality to narrow the doctor list fast. Each category is wired directly to the appointment flow, so patients can move from search to booking without friction.
          </p>
        </div>

        <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
          {specialityData.map((item, index) => (
            <Link
              to={`/doctors/${item.speciality}`}
              onClick={() => scrollTo(0, 0)}
              className='group glass-panel flex flex-col items-start gap-3 rounded-[24px] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 sm:flex-row sm:items-center sm:gap-5 sm:rounded-[28px] sm:p-5'
              key={index}
            >
              <div className='flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] bg-[linear-gradient(180deg,#f1f4ff_0%,#e1e7ff_100%)] p-3 sm:h-20 sm:w-20 sm:rounded-[24px] sm:p-4'>
                <img className='h-full w-full object-contain transition-transform duration-300 group-hover:scale-110' src={item.image} alt={item.speciality} />
              </div>
              <div className='w-full min-w-0 flex-1'>
                <p className='display-font text-lg font-semibold text-slate-900 sm:text-xl'>{item.speciality}</p>
                <p className='mt-1 text-[15px] leading-7 text-slate-500 sm:text-base'>{item.description}</p>
              </div>
              <div className='rounded-full bg-slate-950 px-3 py-2 text-sm font-semibold uppercase tracking-[0.14em] text-white'>
                View
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SpecialityMenu
