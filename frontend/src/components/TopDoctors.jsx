import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const TopDoctors = () => {
  const navigate = useNavigate()
  const { doctors, currencySymbol } = useContext(AppContext)

  return (
    <section className='py-8'>
      <div className='rounded-[34px] border border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#e8efff_100%)] px-5 py-8 shadow-[0_24px_70px_rgba(15,23,42,0.06)] sm:px-8 sm:py-10'>
        <div className='mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
          <div className='max-w-2xl'>
            <p className='mb-3 text-base font-semibold uppercase tracking-[0.2em] text-primary'>Featured Doctors</p>
            <h2 className='section-heading'>Meet the specialists patients can book right now.</h2>
          </div>
          <button
            onClick={() => { navigate('/doctors'); scrollTo(0, 0) }}
            className='self-start rounded-full border border-slate-200 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary'
          >
            View All Doctors
          </button>
        </div>

        <div className='grid gap-5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4'>
          {doctors.slice(0, 8).map((item, index) => (
            <article
              onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }}
              className='group flex h-full flex-col overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-[0_22px_60px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(95,111,255,0.18)]'
              key={index}
            >
              <div className='relative overflow-hidden bg-[linear-gradient(180deg,#eef2ff_0%,#dde6ff_100%)]'>
                <div className='absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1.5 text-sm font-semibold uppercase tracking-[0.12em] text-slate-700'>
                  {item.speciality}
                </div>
                <img className='h-72 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105' src={item.image} alt={item.name} />
              </div>

              <div className='flex flex-1 flex-col p-5'>
                <div className='flex items-center justify-between gap-3'>
                  <div>
                    <p className='display-font min-h-[64px] text-xl font-semibold text-slate-900'>{item.name}</p>
                    <p className='mt-1 text-base text-slate-500'>{item.degree}</p>
                  </div>
                  <div className={`rounded-full px-3 py-1.5 text-sm font-semibold ${item.available ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                    {item.available ? 'Available' : 'Offline'}
                  </div>
                </div>

                <p className='mt-4 line-clamp-3 min-h-[84px] text-base leading-7 text-slate-600'>
                  {item.about}
                </p>

                <div className='mt-auto flex items-center justify-between border-t border-slate-100 pt-4'>
                  <div>
                    <p className='text-sm uppercase tracking-[0.14em] text-slate-400'>Consultation</p>
                    <p className='mt-1 text-lg font-semibold text-slate-900'>{currencySymbol}{item.fees}</p>
                  </div>
                  <button className='rounded-full bg-slate-950 px-5 py-2.5 text-base font-semibold text-white transition-all group-hover:bg-primary'>
                    Book Slot
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TopDoctors
