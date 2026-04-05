import React, { useContext, useEffect, useMemo, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate, useParams } from 'react-router-dom'
import { specialityData } from '../assets/assets'

const Doctors = () => {
  const { speciality } = useParams()
  const navigate = useNavigate()
  const { doctors, currencySymbol } = useContext(AppContext)

  const [filterDoc, setFilterDoc] = useState([])
  const [showFilter, setShowFilter] = useState(false)

  const selectedSpeciality = useMemo(
    () => specialityData.find((item) => item.speciality === speciality),
    [speciality]
  )

  useEffect(() => {
    if (speciality) {
      setFilterDoc(doctors.filter((doc) => doc.speciality === speciality))
    } else {
      setFilterDoc(doctors)
    }
  }, [doctors, speciality])

  const handleSpecialityClick = (nextSpeciality) => {
    if (speciality === nextSpeciality) {
      navigate('/doctors')
    } else {
      navigate(`/doctors/${nextSpeciality}`)
    }
    setShowFilter(false)
    scrollTo(0, 0)
  }

  return (
    <section className='py-8'>
      <div className='rounded-[28px] border border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#e8efff_100%)] px-5 py-8 text-slate-900 shadow-[0_28px_80px_rgba(15,23,42,0.08)] sm:rounded-[34px] sm:px-8 sm:py-10 lg:px-10'>
        <div className='grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end'>
          <div className='max-w-3xl'>
            <p className='mb-4 text-base font-semibold uppercase tracking-[0.2em] text-primary'>
              Doctor Directory
            </p>
            <h1 className='display-font text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl'>
              {speciality ? `${speciality} specialists ready for easier booking.` : 'Browse doctors with clarity, not clutter.'}
            </h1>
            <p className='mt-5 max-w-2xl text-lg leading-8 text-slate-600'>
              {selectedSpeciality
                ? selectedSpeciality.description
                : 'Filter by speciality, compare profiles, and move from discovery to booking without losing time.'}
            </p>
          </div>

          <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
            <div className='rounded-[24px] border border-slate-200 bg-white/80 p-5 shadow-sm'>
              <p className='text-sm uppercase tracking-[0.16em] text-slate-500'>Showing</p>
              <p className='mt-2 display-font text-3xl font-semibold text-slate-900'>{filterDoc.length}</p>
              <p className='mt-1 text-base text-slate-600'>Doctors in this view</p>
            </div>
            <div className='rounded-[24px] border border-slate-200 bg-white/80 p-5 shadow-sm'>
              <p className='text-sm uppercase tracking-[0.16em] text-slate-500'>Specialities</p>
              <p className='mt-2 display-font text-3xl font-semibold text-slate-900'>{specialityData.length}</p>
              <p className='mt-1 text-base text-slate-600'>Clinical categories</p>
            </div>
            <div className='rounded-[24px] border border-slate-200 bg-white/80 p-5 shadow-sm sm:col-span-2 xl:col-span-1'>
              <p className='text-sm uppercase tracking-[0.16em] text-slate-500'>Current View</p>
              <p className='mt-2 display-font text-2xl font-semibold text-slate-900'>
                {speciality || 'All Doctors'}
              </p>
              <p className='mt-1 text-base text-slate-600'>Tap a card to book instantly</p>
            </div>
          </div>
        </div>
      </div>

      <div className='mt-10 grid gap-6 xl:grid-cols-[300px_1fr]'>
        <aside className='self-start rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:p-6'>
          <div className='flex items-center justify-between gap-4'>
            <div>
              <p className='text-base font-semibold uppercase tracking-[0.18em] text-primary'>Filters</p>
              <h2 className='mt-2 display-font text-2xl font-semibold text-slate-900'>Choose a speciality</h2>
            </div>
            <button
              type='button'
              onClick={() => setShowFilter(!showFilter)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all xl:hidden ${showFilter ? 'border-primary bg-primary text-white' : 'border-slate-200 bg-white text-slate-700'}`}
            >
              {showFilter ? 'Hide' : 'Show'}
            </button>
          </div>

          <p className='mt-3 text-base leading-7 text-slate-600'>
            Switch between departments to focus the list on the kind of care you need.
          </p>

          <div className={`mt-6 space-y-3 ${showFilter ? 'block' : 'hidden xl:block'}`}>
            <button
              type='button'
              onClick={() => {
                navigate('/doctors')
                setShowFilter(false)
                scrollTo(0, 0)
              }}
              className={`w-full rounded-[22px] border px-4 py-3.5 text-left text-base font-medium transition-all ${!speciality ? 'border-primary bg-primary text-white shadow-lg shadow-primary/20' : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-primary/40 hover:bg-primary/5'}`}
            >
              All Doctors
            </button>

            {specialityData.map((item) => (
              <button
                key={item.speciality}
                type='button'
                onClick={() => handleSpecialityClick(item.speciality)}
                className={`w-full rounded-[22px] border px-4 py-3.5 text-left transition-all ${speciality === item.speciality ? 'border-primary bg-primary text-white shadow-lg shadow-primary/20' : 'border-slate-200 bg-white text-slate-800 hover:border-primary/40 hover:bg-primary/5'}`}
              >
                <p className='text-base font-semibold'>{item.speciality}</p>
                <p className={`mt-1 text-sm leading-6 ${speciality === item.speciality ? 'text-white/85' : 'text-slate-500'}`}>
                  {item.description}
                </p>
              </button>
            ))}
          </div>
        </aside>

        <div>
          <div className='mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
            <div>
              <p className='text-base font-semibold uppercase tracking-[0.18em] text-primary'>Available Doctors</p>
              <h2 className='mt-2 display-font text-3xl font-semibold text-slate-900'>
                {speciality ? `${speciality} appointments` : 'All available specialists'}
              </h2>
            </div>
            <p className='max-w-2xl text-base leading-7 text-slate-600'>
              Tap any doctor card to review their appointment details and move directly into booking.
            </p>
          </div>

          {filterDoc.length === 0 ? (
            <div className='rounded-[30px] border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-[0_18px_50px_rgba(15,23,42,0.04)]'>
              <p className='display-font text-2xl font-semibold text-slate-900'>No doctors found in this category.</p>
              <p className='mt-3 text-base leading-7 text-slate-600'>
                Try another speciality or return to the full doctor directory.
              </p>
              <button
                type='button'
                onClick={() => {
                  navigate('/doctors')
                  scrollTo(0, 0)
                }}
                className='mt-6 rounded-full bg-slate-950 px-6 py-3.5 text-base font-semibold text-white transition-all hover:bg-primary'
              >
                View All Doctors
              </button>
            </div>
          ) : (
            <div className='grid gap-5 md:grid-cols-2 2xl:grid-cols-3'>
              {filterDoc.map((item) => (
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
                    <img
                      className='h-72 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105'
                      src={item.image}
                      alt={item.name}
                    />
                  </div>

                  <div className='flex flex-1 flex-col p-5'>
                    <div className='flex items-start justify-between gap-4'>
                      <div>
                        <p className='display-font text-2xl font-semibold text-slate-900'>{item.name}</p>
                        <p className='mt-1 text-base text-slate-500'>{item.degree}</p>
                      </div>
                      <div className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold ${item.available ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                        {item.available ? 'Available' : 'Offline'}
                      </div>
                    </div>

                    <p className='mt-4 line-clamp-3 text-base leading-7 text-slate-600'>
                      {item.about}
                    </p>

                    <div className='mt-5 grid gap-3 rounded-[24px] bg-slate-50 p-4 sm:grid-cols-2'>
                      <div>
                        <p className='text-sm uppercase tracking-[0.14em] text-slate-400'>Experience</p>
                        <p className='mt-1 text-base font-semibold text-slate-800'>{item.experience}</p>
                      </div>
                      <div>
                        <p className='text-sm uppercase tracking-[0.14em] text-slate-400'>Consultation</p>
                        <p className='mt-1 text-base font-semibold text-slate-800'>{currencySymbol}{item.fees}</p>
                      </div>
                    </div>

                    <div className='mt-auto flex items-center justify-between border-t border-slate-100 pt-5'>
                      <div className='pr-4'>
                        <p className='text-sm uppercase tracking-[0.14em] text-slate-400'>Clinic</p>
                        <p className='mt-1 line-clamp-2 text-base leading-6 text-slate-600'>
                          {item.address?.line1}, {item.address?.line2}
                        </p>
                      </div>
                      <button className='rounded-full bg-slate-950 px-5 py-2.5 text-base font-semibold text-white transition-all group-hover:bg-primary'>
                        Book Slot
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Doctors
