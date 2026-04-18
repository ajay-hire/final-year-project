import React, { useContext, useEffect, useMemo, useRef, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { getVideoCallAccessState, getVideoCallStatus } from '../utils/videoCall'
import { formatSlotDate, formatSlotTime } from '../utils/dateTime'

const statusLabelMap = {
  scheduled: 'Scheduled',
  in_progress: 'Live now',
  ended: 'Call ended',
  awaiting_payment: 'Awaiting payment',
  cancelled: 'Cancelled',
  completed: 'Completed',
}

const VideoCall = () => {
  const navigate = useNavigate()
  const { appointmentId } = useParams()
  const { backendUrl, token } = useContext(AppContext)

  const [appointment, setAppointment] = useState(null)
  const [loading, setLoading] = useState(true)
  const [joinRegistered, setJoinRegistered] = useState(false)
  const containerRef = useRef(null)
  const jitsiApiRef = useRef(null)
  const joinedRef = useRef(false)
  const leavingRef = useRef(false)

  const ensureJitsiScript = () =>
    new Promise((resolve, reject) => {
      if (window.JitsiMeetExternalAPI) {
        resolve(window.JitsiMeetExternalAPI)
        return
      }

      const existingScript = document.querySelector('script[data-jitsi-external-api="true"]')

      if (existingScript) {
        existingScript.addEventListener('load', () => resolve(window.JitsiMeetExternalAPI), { once: true })
        existingScript.addEventListener('error', reject, { once: true })
        return
      }

      const script = document.createElement('script')
      script.src = 'https://meet.jit.si/external_api.js'
      script.async = true
      script.dataset.jitsiExternalApi = 'true'
      script.onload = () => resolve(window.JitsiMeetExternalAPI)
      script.onerror = reject
      document.body.appendChild(script)
    })

  const accessState = useMemo(() => getVideoCallAccessState(appointment), [appointment])
  const videoStatus = useMemo(() => getVideoCallStatus(appointment), [appointment])

  const fetchAppointment = async () => {
    if (!token) {
      navigate('/login')
      return
    }

    try {
      setLoading(true)
      const { data } = await axios.get(`${backendUrl}/api/user/video-appointment/${appointmentId}`, {
        headers: { token },
      })

      if (data.success) {
        setAppointment(data.appointment)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const leaveCall = async () => {
    if (!joinRegistered || !token) return

    try {
      await axios.post(
        `${backendUrl}/api/user/video-call/${appointmentId}/leave`,
        {},
        { headers: { token } }
      )
    } catch (error) {
      console.log(error)
    } finally {
      joinedRef.current = false
      setJoinRegistered(false)
    }
  }

  const handleConferenceExit = async () => {
    if (leavingRef.current) return
    leavingRef.current = true

    try {
      await leaveCall()
    } finally {
      navigate('/my-appointments')
    }
  }

  useEffect(() => {
    fetchAppointment()
  }, [appointmentId, token])

  useEffect(() => {
    if (!appointment || !accessState.canJoin || joinedRef.current || !token) return

    const registerJoin = async () => {
      try {
        const { data } = await axios.post(
          `${backendUrl}/api/user/video-call/${appointmentId}/join`,
          {},
          { headers: { token } }
        )

        if (data.success) {
          setAppointment(data.appointment)
          joinedRef.current = true
          setJoinRegistered(true)
        } else {
          toast.info(data.message)
        }
      } catch (error) {
        console.log(error)
        toast.error(error.message)
      }
    }

    registerJoin()
  }, [appointment, accessState.canJoin, appointmentId, backendUrl, token])

  useEffect(() => {
    if (!joinRegistered || !token) return undefined

    const handleBeforeUnload = () => {
      fetch(`${backendUrl}/api/user/video-call/${appointmentId}/leave`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          token,
        },
        body: '{}',
        keepalive: true,
      })
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [joinRegistered, appointmentId, backendUrl, token])

  useEffect(() => {
    if (!appointment || !accessState.canJoin || !joinRegistered || !containerRef.current || jitsiApiRef.current) return undefined

    let disposed = false

    const initJitsi = async () => {
      try {
        const JitsiMeetExternalAPI = await ensureJitsiScript()

        if (disposed || !containerRef.current) return

        const api = new JitsiMeetExternalAPI('meet.jit.si', {
          roomName: appointment.meetingRoomId,
          parentNode: containerRef.current,
          width: '100%',
          height: '100%',
          userInfo: {
            displayName: appointment.userData?.name || 'Patient',
            email: appointment.userData?.email || '',
          },
          configOverwrite: {
            prejoinPageEnabled: false,
            startWithAudioMuted: false,
            disableDeepLinking: true,
          },
        })

        api.addListener('videoConferenceLeft', handleConferenceExit)
        api.addListener('readyToClose', handleConferenceExit)

        jitsiApiRef.current = api
      } catch (error) {
        console.log(error)
        toast.error('Unable to load the video consultation room.')
      }
    }

    initJitsi()

    return () => {
      disposed = true
      if (jitsiApiRef.current) {
        jitsiApiRef.current.removeListener('videoConferenceLeft', handleConferenceExit)
        jitsiApiRef.current.removeListener('readyToClose', handleConferenceExit)
        jitsiApiRef.current.dispose()
        jitsiApiRef.current = null
      }
    }
  }, [appointment, accessState.canJoin, joinRegistered])

  const handleBack = async () => {
    await handleConferenceExit()
  }

  if (loading) {
    return (
      <section className='py-8'>
        <div className='rounded-[30px] border border-slate-200 bg-white p-8 text-center shadow-[0_24px_70px_rgba(15,23,42,0.06)]'>
          <p className='text-sm font-semibold uppercase tracking-[0.18em] text-primary'>Video Consultation</p>
          <h1 className='mt-3 text-3xl font-semibold text-slate-900'>Loading your appointment room...</h1>
        </div>
      </section>
    )
  }

  if (!appointment) {
    return (
      <section className='py-8'>
        <div className='rounded-[30px] border border-slate-200 bg-white p-8 text-center shadow-[0_24px_70px_rgba(15,23,42,0.06)]'>
          <p className='text-sm font-semibold uppercase tracking-[0.18em] text-primary'>Video Consultation</p>
          <h1 className='mt-3 text-3xl font-semibold text-slate-900'>This appointment could not be loaded.</h1>
          <button
            onClick={() => navigate('/my-appointments')}
            className='mt-6 inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-base font-semibold text-white transition-all hover:bg-primary'
          >
            Back to My Appointments
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className='py-6 sm:py-8'>
      <div className='space-y-6'>
        <div className='rounded-[28px] border border-slate-200 bg-[linear-gradient(180deg,#f9fbff_0%,#eef3ff_100%)] p-5 shadow-[0_24px_70px_rgba(15,23,42,0.06)] sm:rounded-[34px] sm:p-6 lg:p-8'>
          <div className='flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
            <div className='max-w-3xl'>
              <div className='flex flex-wrap items-center gap-3'>
                <p className='text-sm font-semibold uppercase tracking-[0.18em] text-primary'>Video Consultation</p>
                <span className='rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600'>
                  {statusLabelMap[videoStatus] || 'Scheduled'}
                </span>
              </div>
              <h1 className='mt-3 display-font text-[2rem] font-semibold leading-[1.04] text-slate-900 sm:text-[2.6rem]'>
                {appointment.docData.name}
              </h1>
              <p className='mt-4 text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8'>
                {appointment.docData.speciality} | {formatSlotDate(appointment.slotDate)} | {formatSlotTime(appointment.slotTime)}
              </p>
            </div>
            <button
              onClick={handleBack}
              className='inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-700 transition-all hover:border-slate-400 hover:bg-slate-50'
            >
              Leave Call
            </button>
          </div>
        </div>

        {!accessState.canJoin ? (
          <div className='rounded-[28px] border border-dashed border-slate-300 bg-white p-8 text-center shadow-[0_24px_70px_rgba(15,23,42,0.05)]'>
            <p className='text-sm font-semibold uppercase tracking-[0.16em] text-primary'>Join Unavailable</p>
            <h2 className='mt-3 text-2xl font-semibold text-slate-900'>{accessState.reason}</h2>
          </div>
        ) : (
          <div className='overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.06)]'>
            <div
              ref={containerRef}
              className='h-[75vh] min-h-[520px] w-full'
            />
          </div>
        )}
      </div>
    </section>
  )
}

export default VideoCall
