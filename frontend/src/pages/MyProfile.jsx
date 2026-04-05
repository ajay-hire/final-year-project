import React, { useContext, useRef, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const MyProfile = () => {
  const [isEdit, setIsEdit] = useState(false)
  const [image, setImage] = useState(false)
  const imageInputRef = useRef(null)

  const { token, backendUrl, userData, setUserData, loadUserProfileData } = useContext(AppContext)

  const inputClass =
    'w-full rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-700 outline-none transition-all focus:border-primary/40 focus:bg-white'

  const updateUserProfileData = async () => {
    try {
      const formData = new FormData()

      formData.append('name', userData.name)
      formData.append('phone', userData.phone)
      formData.append('address', JSON.stringify(userData.address))
      formData.append('gender', userData.gender)
      formData.append('dob', userData.dob)

      image && formData.append('image', image)

      const { data } = await axios.post(backendUrl + '/api/user/update-profile', formData, { headers: { token } })

      if (data.success) {
        toast.success(data.message)
        await loadUserProfileData()
        setIsEdit(false)
        setImage(false)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const handleImageChange = (event) => {
    const nextImage = event.target.files?.[0]
    if (!nextImage) return
    setImage(nextImage)
    setIsEdit(true)
  }

  return userData ? (
    <section className='py-6 sm:py-8'>
      <div className='space-y-6 sm:space-y-8'>
        <div className='rounded-[28px] border border-slate-200 bg-[linear-gradient(180deg,#f9fbff_0%,#eef3ff_100%)] p-4 shadow-[0_24px_70px_rgba(15,23,42,0.06)] sm:rounded-[34px] sm:p-6 lg:p-8'>
          <div className='grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-center'>
            <div className='flex justify-center lg:justify-start'>
              <button
                type='button'
                onClick={() => imageInputRef.current?.click()}
                className='group relative cursor-pointer text-left'
              >
                <div className='overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_18px_50px_rgba(95,111,255,0.12)]'>
                  <img
                    className='h-56 w-56 object-cover object-center opacity-95 transition duration-300 group-hover:opacity-80 sm:h-64 sm:w-64'
                    src={image ? URL.createObjectURL(image) : userData.image}
                    alt={userData.name}
                  />
                </div>
                <div className='absolute inset-x-0 bottom-4 flex justify-center'>
                  <div className='inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-lg'>
                    <img className='h-4 w-4' src={assets.upload_icon} alt='' />
                    Update photo
                  </div>
                </div>
                <input
                  ref={imageInputRef}
                  onChange={handleImageChange}
                  type='file'
                  accept='image/*'
                  hidden
                />
              </button>
            </div>

            <div className='min-w-0'>
              <p className='text-sm font-semibold uppercase tracking-[0.18em] text-primary'>Patient Profile</p>

              {isEdit ? (
                <input
                  className='mt-4 w-full rounded-[20px] border border-slate-200 bg-white px-4 py-3 text-3xl font-semibold leading-tight text-slate-900 outline-none transition-all focus:border-primary/40 sm:text-4xl'
                  type='text'
                  onChange={(e) => setUserData((prev) => ({ ...prev, name: e.target.value }))}
                  value={userData.name}
                />
              ) : (
                <h1 className='mt-4 display-font text-[2.2rem] font-semibold leading-[1.02] text-slate-900 sm:text-5xl'>
                  {userData.name}
                </h1>
              )}

              <p className='mt-4 max-w-3xl text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8'>
                Keep your contact details current so Medibook can make booking updates, payment confirmations, and appointment reminders easy to track.
              </p>

              <div className='mt-5 flex flex-wrap gap-3'>
                <div className='rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600'>
                  {userData.email}
                </div>
                <div className='rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-600'>
                  Secure profile
                </div>
              </div>

              <div className='mt-6 flex flex-wrap gap-3'>
                {isEdit ? (
                  <>
                    <button
                      onClick={updateUserProfileData}
                      className='inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary'
                    >
                      Save information
                    </button>
                    <button
                      onClick={() => {
                        setIsEdit(false)
                        setImage(false)
                        loadUserProfileData()
                      }}
                      className='inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-700 transition-all hover:border-slate-400 hover:bg-slate-50'
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setIsEdit(true)}
                    className='inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary'
                  >
                    Edit profile
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className='grid gap-6 xl:grid-cols-2'>
          <div className='rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,0.06)] sm:rounded-[34px] sm:p-6 lg:p-8'>
            <div className='flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between'>
              <div>
                <p className='text-sm font-semibold uppercase tracking-[0.18em] text-primary'>Contact Information</p>
                <h2 className='mt-2 text-2xl font-semibold text-slate-900 sm:text-[2rem]'>How Medibook reaches you.</h2>
              </div>
            </div>

            <div className='mt-6 grid gap-5'>
              <div>
                <p className='text-sm font-semibold uppercase tracking-[0.16em] text-slate-400'>Email Address</p>
                <p className='mt-2 break-all text-base font-medium text-primary sm:text-lg'>{userData.email}</p>
              </div>

              <div>
                <p className='text-sm font-semibold uppercase tracking-[0.16em] text-slate-400'>Phone Number</p>
                {isEdit ? (
                  <input
                    className={`${inputClass} mt-2`}
                    type='text'
                    onChange={(e) => setUserData((prev) => ({ ...prev, phone: e.target.value }))}
                    value={userData.phone || ''}
                  />
                ) : (
                  <p className='mt-2 text-base text-slate-700 sm:text-lg'>{userData.phone || 'Add a contact number'}</p>
                )}
              </div>

              <div>
                <p className='text-sm font-semibold uppercase tracking-[0.16em] text-slate-400'>Address</p>
                {isEdit ? (
                  <div className='mt-2 space-y-3'>
                    <input
                      className={inputClass}
                      type='text'
                      placeholder='Address line 1'
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          address: { ...prev.address, line1: e.target.value },
                        }))
                      }
                      value={userData.address?.line1 || ''}
                    />
                    <input
                      className={inputClass}
                      type='text'
                      placeholder='Address line 2'
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          address: { ...prev.address, line2: e.target.value },
                        }))
                      }
                      value={userData.address?.line2 || ''}
                    />
                  </div>
                ) : (
                  <div className='mt-2 space-y-1 text-base text-slate-700 sm:text-lg'>
                    <p>{userData.address?.line1 || 'Add your primary address'}</p>
                    {userData.address?.line2 && <p className='text-slate-500'>{userData.address.line2}</p>}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className='rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,0.06)] sm:rounded-[34px] sm:p-6 lg:p-8'>
            <p className='text-sm font-semibold uppercase tracking-[0.18em] text-primary'>Basic Information</p>
            <h2 className='mt-2 text-2xl font-semibold text-slate-900 sm:text-[2rem]'>Details used across your bookings.</h2>

            <div className='mt-6 grid gap-5 sm:grid-cols-2'>
              <div className='rounded-[22px] border border-slate-100 bg-slate-50 p-4'>
                <p className='text-sm font-semibold uppercase tracking-[0.16em] text-slate-400'>Gender</p>
                {isEdit ? (
                  <select
                    className={`${inputClass} mt-3`}
                    onChange={(e) => setUserData((prev) => ({ ...prev, gender: e.target.value }))}
                    value={userData.gender || 'Not Selected'}
                  >
                    <option value='Not Selected'>Not Selected</option>
                    <option value='Male'>Male</option>
                    <option value='Female'>Female</option>
                  </select>
                ) : (
                  <p className='mt-3 text-lg font-medium text-slate-800'>{userData.gender || 'Not Selected'}</p>
                )}
              </div>

              <div className='rounded-[22px] border border-slate-100 bg-slate-50 p-4'>
                <p className='text-sm font-semibold uppercase tracking-[0.16em] text-slate-400'>Date of Birth</p>
                {isEdit ? (
                  <input
                    className={`${inputClass} mt-3`}
                    type='date'
                    onChange={(e) => setUserData((prev) => ({ ...prev, dob: e.target.value }))}
                    value={userData.dob || ''}
                  />
                ) : (
                  <p className='mt-3 text-lg font-medium text-slate-800'>{userData.dob || 'Not added yet'}</p>
                )}
              </div>
            </div>

            <div className='mt-6 rounded-[24px] border border-dashed border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#eef3ff_100%)] p-5'>
              <p className='text-sm font-semibold uppercase tracking-[0.16em] text-slate-400'>Profile Tip</p>
              <p className='mt-3 text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8'>
                Keeping your phone number, address, and birthday up to date helps Medibook make follow-up communication and appointment planning smoother.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  ) : null
}

export default MyProfile
