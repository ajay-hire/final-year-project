import React, { useContext, useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import RelatedDoctors from '../components/RelatedDoctors'
import axios from 'axios'
import { toast } from 'react-toastify'
import { formatSlotTime } from '../utils/dateTime'

const Appointment = () => {
  const { docId } = useParams()
  const navigate = useNavigate()
  const { doctors, currencySymbol, backendUrl, token, getDoctosData } = useContext(AppContext)

  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

  const [docInfo, setDocInfo] = useState(false)
  const [docSlots, setDocSlots] = useState([])
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState('')
  const [consultationType, setConsultationType] = useState('offline')

  const selectedDaySlots = useMemo(() => docSlots[slotIndex] || [], [docSlots, slotIndex])

  const fetchDocInfo = async () => {
    const nextDocInfo = doctors.find((doc) => doc._id === docId)
    setDocInfo(nextDocInfo)
  }

  const getNextSlotStart = (date) => {
    const next = new Date(date)
    next.setSeconds(0, 0)

    const minutes = next.getMinutes()
    if (minutes === 0 || minutes === 30) return next

    if (minutes < 30) {
      next.setMinutes(30, 0, 0)
    } else {
      next.setHours(next.getHours() + 1, 0, 0, 0)
    }

    return next
  }

  const getAvailableSolts = async () => {
    setDocSlots([])

    const now = new Date()

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(now)
      currentDate.setDate(now.getDate() + i)

      let endTime = new Date()
      endTime.setDate(now.getDate() + i)
      endTime.setHours(21, 0, 0, 0)

      if (now.toDateString() === currentDate.toDateString()) {
        currentDate = getNextSlotStart(currentDate)
        if (currentDate.getHours() < 10) {
          currentDate.setHours(10, 0, 0, 0)
        }
      } else {
        currentDate.setHours(10, 0, 0, 0)
      }

      let timeSlots = []

      while (currentDate < endTime) {
        const formattedTime = currentDate.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })

        let day = currentDate.getDate()
        let month = currentDate.getMonth() + 1
        let year = currentDate.getFullYear()

        const slotDate = day + '_' + month + '_' + year
        const nextSlotTime = formattedTime

        const isSlotAvailable = docInfo.slots_booked[slotDate] && docInfo.slots_booked[slotDate].includes(nextSlotTime) ? false : true

        if (isSlotAvailable) {
          timeSlots.push({
            datetime: new Date(currentDate),
            value: formattedTime,
            label: formatSlotTime(formattedTime),
          })
        }

        currentDate.setMinutes(currentDate.getMinutes() + 30)
      }

      setDocSlots((prev) => [...prev, timeSlots])
    }
  }

  const bookAppointment = async () => {
    if (!token) {
      toast.warning('Login to book appointment')
      navigate('/login')
      return
    }

    if (!selectedDaySlots.length || !slotTime) {
      toast.warning('Please select a booking time')
      return
    }

    const date = selectedDaySlots[0].datetime
    let day = date.getDate()
    let month = date.getMonth() + 1
    let year = date.getFullYear()

    const slotDate = day + '_' + month + '_' + year

    try {
      const { data } = await axios.post(
        backendUrl + '/api/user/book-appointment',
        { docId, slotDate, slotTime, consultationType },
        { headers: { token } }
      )

      if (data.success) {
        toast.success(data.message)
        getDoctosData()
        navigate('/my-appointments')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (doctors.length > 0) {
      fetchDocInfo()
    }
  }, [doctors, docId])

  useEffect(() => {
    if (docInfo) {
      getAvailableSolts()
    }
  }, [docInfo])

  useEffect(() => {
    if (docSlots.length > 0) {
      const firstAvailableDayIndex = docSlots.findIndex((day) => day.length > 0)
      const nextDayIndex = firstAvailableDayIndex >= 0 ? firstAvailableDayIndex : 0
      setSlotIndex(nextDayIndex)
      setSlotTime(docSlots[nextDayIndex]?.[0]?.value || '')
    }
  }, [docSlots])

  return docInfo ? (
    <section className='py-6 sm:py-8'>
      <div className='space-y-6 sm:space-y-8'>
        <div className='rounded-[28px] border border-slate-200 bg-white p-4 shadow-[0_24px_70px_rgba(15,23,42,0.06)] sm:rounded-[34px] sm:p-6 lg:p-8'>
          <div className='grid gap-5 sm:gap-6 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)] lg:items-start'>
            <div className='overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#eef2ff_0%,#dbe5ff_100%)] sm:rounded-[30px]'>
              <img className='h-full w-full object-cover object-top' src={docInfo.image} alt={docInfo.name} />
            </div>

            <div className='min-w-0'>
              <div className='flex flex-wrap items-center gap-3'>
                <span className='rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary sm:text-sm'>
                  {docInfo.speciality}
                </span>
                <span className={`rounded-full px-4 py-2 text-xs font-semibold sm:text-sm ${docInfo.available ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                  {docInfo.available ? 'Available for booking' : 'Currently offline'}
                </span>
              </div>

              <div className='mt-5 flex flex-wrap items-center gap-3'>
                <h1 className='display-font text-[1.95rem] font-semibold leading-[1.05] text-slate-900 sm:text-[2.7rem] xl:text-5xl'>
                  {docInfo.name}
                </h1>
                <img className='w-5 sm:w-6' src={assets.verified_icon} alt='Verified doctor' />
              </div>

              <div className='mt-4 flex flex-wrap items-center gap-3 text-[15px] text-slate-600 sm:text-base'>
                <p>{docInfo.degree}</p>
                <span className='hidden h-1.5 w-1.5 rounded-full bg-slate-300 sm:block' />
                <p>{docInfo.experience}</p>
              </div>

              <div className='mt-6 border-t border-slate-100 pt-6'>
                <p className='text-sm font-semibold uppercase tracking-[0.16em] text-primary'>About Doctor</p>
                <p className='mt-4 text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8 lg:text-lg'>
                  {docInfo.about}
                </p>
              </div>

              <div className='mt-6 grid gap-5 sm:grid-cols-2'>
                <div>
                  <p className='text-sm font-semibold uppercase tracking-[0.16em] text-slate-400'>Consultation Fee</p>
                  <p className='mt-2 text-2xl font-semibold text-slate-900'>{currencySymbol}{docInfo.fees}</p>
                </div>
                <div>
                  <p className='text-sm font-semibold uppercase tracking-[0.16em] text-slate-400'>Clinic Address</p>
                  <p className='mt-2 text-base leading-7 text-slate-700'>{docInfo.address?.line1}</p>
                  <p className='text-base leading-7 text-slate-500'>{docInfo.address?.line2}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='rounded-[28px] border border-slate-200 bg-white p-4 shadow-[0_24px_70px_rgba(15,23,42,0.06)] sm:rounded-[34px] sm:p-6 lg:p-8'>
          <div className='flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between'>
            <div>
              <p className='text-base font-semibold uppercase tracking-[0.18em] text-primary'>Book Appointment</p>
              <h2 className='mt-3 display-font text-[1.9rem] font-semibold text-slate-900 sm:text-3xl'>Choose your day and time.</h2>
            </div>
            <div className='self-start rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600'>
              30 min slots
            </div>
          </div>

          <div className='mt-7 sm:mt-8'>
            <div className='flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4'>
              <p className='text-base font-semibold uppercase tracking-[0.16em] text-slate-500'>Consultation Type</p>
              <p className='text-sm text-slate-500'>Choose how you want to meet the doctor</p>
            </div>

            <div className='mt-4 grid gap-3 sm:grid-cols-2'>
              <button
                type='button'
                onClick={() => setConsultationType('offline')}
                className={`rounded-[24px] border px-4 py-4 text-left transition-all ${consultationType === 'offline' ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10' : 'border-slate-200 bg-slate-50 hover:border-primary/30 hover:bg-primary/5'}`}
              >
                <p className={`text-base font-semibold ${consultationType === 'offline' ? 'text-primary' : 'text-slate-900'}`}>Clinic Visit</p>
                <p className='mt-1 text-sm leading-6 text-slate-500'>Visit the clinic in person at your scheduled appointment time.</p>
              </button>

              <button
                type='button'
                onClick={() => setConsultationType('video')}
                className={`rounded-[24px] border px-4 py-4 text-left transition-all ${consultationType === 'video' ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10' : 'border-slate-200 bg-slate-50 hover:border-primary/30 hover:bg-primary/5'}`}
              >
                <p className={`text-base font-semibold ${consultationType === 'video' ? 'text-primary' : 'text-slate-900'}`}>Video Consultation</p>
                <p className='mt-1 text-sm leading-6 text-slate-500'>Get a secure Jitsi meeting link and consult the doctor online.</p>
              </button>
            </div>
          </div>

          <div className='mt-7 sm:mt-8'>
            <p className='text-base font-semibold uppercase tracking-[0.16em] text-slate-500'>Select Day</p>
            <div className='mt-4 flex gap-3 overflow-x-auto pb-2'>
              {docSlots.map((item, index) => {
                const isActive = slotIndex === index
                const hasSlots = item.length > 0

                return (
                  <button
                    key={index}
                    type='button'
                    onClick={() => {
                      setSlotIndex(index)
                      setSlotTime(item[0]?.value || '')
                    }}
                    className={`min-w-[88px] rounded-[22px] border px-3 py-3 text-center transition-all sm:min-w-[96px] sm:rounded-[24px] sm:px-4 sm:py-4 ${isActive ? 'border-primary bg-primary text-white shadow-lg shadow-primary/20' : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-primary/40 hover:bg-primary/5'} ${!hasSlots ? 'opacity-60' : ''}`}
                  >
                    <p className='text-xs font-semibold uppercase tracking-[0.14em] sm:text-sm'>
                      {item[0] ? daysOfWeek[item[0].datetime.getDay()] : daysOfWeek[(new Date(new Date().setDate(new Date().getDate() + index))).getDay()]}
                    </p>
                    <p className='mt-2 display-font text-xl font-semibold sm:text-2xl'>
                      {item[0] ? item[0].datetime.getDate() : '-'}
                    </p>
                    <p className={`mt-2 text-xs font-medium ${isActive ? 'text-white/85' : 'text-slate-500'}`}>
                      {hasSlots ? `${item.length} slots` : 'No slots'}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          <div className='mt-7 sm:mt-8'>
            <div className='flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4'>
              <p className='text-base font-semibold uppercase tracking-[0.16em] text-slate-500'>Select Time</p>
              <p className='text-sm text-slate-500'>
                {selectedDaySlots.length ? `${selectedDaySlots.length} times available` : 'No open times'}
              </p>
            </div>

            <div className='mt-4 flex flex-wrap gap-3'>
              {selectedDaySlots.length ? (
                selectedDaySlots.map((item, index) => (
                  <button
                    key={index}
                    type='button'
                    onClick={() => setSlotTime(item.value)}
                    className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-all sm:px-5 sm:py-3 sm:text-base ${item.value === slotTime ? 'border-primary bg-primary text-white shadow-lg shadow-primary/20' : 'border-slate-200 bg-white text-slate-600 hover:border-primary/40 hover:bg-primary/5 hover:text-primary'}`}
                  >
                    {item.label}
                  </button>
                ))
              ) : (
                <div className='w-full rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-sm text-slate-500 sm:px-5 sm:py-6 sm:text-base'>
                  No slots are available for the selected day. Try another date.
                </div>
              )}
            </div>
          </div>

          <div className='mt-7 rounded-[24px] bg-slate-50 p-4 sm:mt-8 sm:rounded-[28px] sm:p-5'>
            <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
              <div>
                <p className='text-sm uppercase tracking-[0.16em] text-slate-500'>Appointment Summary</p>
                <p className='mt-2 text-[15px] leading-7 text-slate-700 sm:text-base'>
                  {slotTime ? `Selected time: ${formatSlotTime(slotTime)}` : 'Select a time to continue.'}
                </p>
                <p className='mt-1 text-[15px] leading-7 text-slate-500 sm:text-base'>
                  {consultationType === 'video' ? 'Video consultation link will be shared after booking.' : 'This booking is currently set as a clinic visit.'}
                </p>
                <p className='mt-1 text-[15px] leading-7 text-slate-500 sm:text-base'>
                  {token ? 'You can confirm the booking now.' : 'Login is required before a booking can be confirmed.'}
                </p>
              </div>
              <div className='text-left sm:text-right'>
                <p className='text-sm uppercase tracking-[0.16em] text-slate-500'>Fee</p>
                <p className='mt-2 display-font text-[1.9rem] font-semibold text-slate-900 sm:text-3xl'>{currencySymbol}{docInfo.fees}</p>
              </div>
            </div>

            <div className='mt-6 flex justify-center sm:justify-center'>
              <button
                onClick={bookAppointment}
                className='inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-6 py-3.5 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary sm:w-auto sm:min-w-[320px] sm:py-4 lg:min-w-[360px]'
              >
                {token ? 'Book Appointment' : 'Login to Book'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <RelatedDoctors speciality={docInfo.speciality} docId={docId} />
    </section>
  ) : null
}

export default Appointment
