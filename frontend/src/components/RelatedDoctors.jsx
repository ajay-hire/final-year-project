import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const RelatedDoctors = ({ speciality, docId }) => {
  const navigate = useNavigate()
  const { doctors, currencySymbol } = useContext(AppContext)

  const [relDoc, setRelDoc] = useState([])

  useEffect(() => {
    if (doctors.length > 0 && speciality) {
      const doctorsData = doctors.filter((doc) => doc.speciality === speciality && doc._id !== docId)
      setRelDoc(doctorsData)
    }
  }, [doctors, speciality, docId])

  if (!relDoc.length) {
    return null
  }

  return (
    <section className='py-12 sm:py-16'>
      <div className='mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10'>
        <div className='max-w-2xl'>
          <p className='mb-3 text-base font-semibold uppercase tracking-[0.2em] text-primary'>Related Doctors</p>
          <h2 className='section-heading'>More specialists in the same care path.</h2>
        </div>
        <p className='max-w-xl text-[15px] leading-7 text-slate-600 lg:max-w-[34rem] lg:pb-1 lg:text-right lg:text-base'>
          If this profile is not the right fit, you can continue comparing doctors
          <br className='hidden lg:block' />
          from the same speciality without restarting your search.
        </p>
      </div>

      <div className='grid gap-5 md:grid-cols-2 xl:grid-cols-3'>
        {relDoc.map((item) => (
          <article
            key={item._id}
            onClick={() => {
              navigate(`/appointment/${item._id}`)
              scrollTo(0, 0)
            }}
            className='group flex h-full cursor-pointer flex-col overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-[0_22px_60px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(95,111,255,0.18)]'
          >
            <div className='relative overflow-hidden bg-[linear-gradient(180deg,#eef2ff_0%,#dde6ff_100%)]'>
              <div className='absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1.5 text-sm font-semibold uppercase tracking-[0.12em] text-slate-700'>
                {item.speciality}
              </div>
              <img className='h-64 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 sm:h-72' src={item.image} alt={item.name} />
            </div>

            <div className='flex flex-1 flex-col p-4 sm:p-5'>
              <div className='flex items-center justify-between gap-4'>
                <div>
                  <p className='display-font text-xl font-semibold text-slate-900 sm:text-2xl'>{item.name}</p>
                  <p className='mt-1 text-[15px] text-slate-500 sm:text-base'>{item.degree}</p>
                </div>
                <div className={`rounded-full px-3 py-1.5 text-sm font-semibold ${item.available ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                  {item.available ? 'Available' : 'Offline'}
                </div>
              </div>

              <p className='mt-4 line-clamp-3 text-[15px] leading-7 text-slate-600 sm:text-base'>
                {item.about}
              </p>

              <div className='mt-auto flex items-center justify-between border-t border-slate-100 pt-5'>
                <div>
                  <p className='text-sm uppercase tracking-[0.14em] text-slate-400'>Consultation</p>
                  <p className='mt-1 text-lg font-semibold text-slate-900'>{currencySymbol}{item.fees}</p>
                </div>
                <button className='rounded-full bg-slate-950 px-5 py-2.5 text-base font-semibold text-white transition-all group-hover:bg-primary'>
                  View Doctor
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default RelatedDoctors
