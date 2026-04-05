import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Doctors', path: '/doctors' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

const Navbar = () => {
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)
  const { token, setToken, userData } = useContext(AppContext)

  const logout = () => {
    localStorage.removeItem('token')
    setToken(false)
    navigate('/login')
  }

  return (
    <>
      <header className='fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4'>
        <div className='mx-auto w-full max-w-[1360px] px-3 sm:px-6 lg:px-8'>
          <div className='glass-panel flex items-center justify-between rounded-[24px] px-3 py-3 sm:rounded-[28px] sm:px-6 lg:px-8'>
            <div className='flex items-center gap-3'>
              <img onClick={() => navigate('/')} className='w-36 cursor-pointer sm:w-48' src={assets.logo} alt="Medibook logo" />
            </div>

            <nav className='hidden items-center gap-2 rounded-full bg-white/70 p-1 md:flex'>
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `rounded-full px-5 py-2.5 text-base font-medium transition-all ${isActive ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className='flex items-center gap-3'>
              {token && userData ? (
                <div className='group relative hidden md:block'>
                  <button className='flex items-center gap-3 rounded-full bg-white px-2 py-2 pr-4 shadow-sm transition-all hover:shadow-md'>
                    <img className='h-10 w-10 rounded-full object-cover' src={userData.image} alt={userData.name} />
                    <div className='text-left'>
                      <p className='text-base font-semibold text-slate-900'>{userData.name}</p>
                      <p className='text-sm text-slate-500'>Patient Account</p>
                    </div>
                    <img className='w-2.5' src={assets.dropdown_icon} alt="" />
                  </button>
                  <div className='absolute right-0 top-full hidden pt-3 group-hover:block'>
                    <div className='min-w-56 rounded-2xl border border-slate-100 bg-white p-3 shadow-2xl shadow-slate-900/8'>
                      <p onClick={() => navigate('/my-profile')} className='cursor-pointer rounded-xl px-3 py-2.5 text-base font-medium text-slate-600 transition-all hover:bg-slate-50 hover:text-slate-950'>My Profile</p>
                      <p onClick={() => navigate('/my-appointments')} className='cursor-pointer rounded-xl px-3 py-2.5 text-base font-medium text-slate-600 transition-all hover:bg-slate-50 hover:text-slate-950'>My Appointments</p>
                      <p onClick={logout} className='cursor-pointer rounded-xl px-3 py-2.5 text-base font-medium text-red-500 transition-all hover:bg-red-50'>Logout</p>
                    </div>
                  </div>
                </div>
              ) : (
                <button onClick={() => navigate('/login')} className='hidden rounded-full bg-slate-950 px-6 py-3.5 text-base font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-slate-800 md:block'>
                  Create Account
                </button>
              )}

              <button
                type='button'
                onClick={() => setShowMenu(true)}
                className='flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-white md:hidden'
              >
                <img className='w-5 invert' src={assets.menu_icon} alt="Open menu" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className='h-[86px] sm:h-[102px]' />

      <div className={`fixed inset-0 z-50 md:hidden ${showMenu ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div
          onClick={() => setShowMenu(false)}
          className={`absolute inset-0 bg-slate-950/35 transition-opacity duration-300 ${showMenu ? 'opacity-100' : 'opacity-0'}`}
        />
        <div className={`absolute right-0 top-0 h-full w-[84%] max-w-sm bg-white p-6 shadow-2xl transition-transform duration-300 ${showMenu ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className='mb-10 flex items-center justify-between'>
            <img src={assets.logo} className='w-36' alt="Medibook logo" />
            <button type='button' onClick={() => setShowMenu(false)} className='rounded-full bg-slate-100 p-3'>
              <img src={assets.cross_icon} className='w-4' alt="Close menu" />
            </button>
          </div>

          <div className='space-y-2'>
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                onClick={() => setShowMenu(false)}
                to={item.path}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3.5 text-lg font-medium ${isActive ? 'bg-primary text-white' : 'text-slate-700 hover:bg-slate-50'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className='mt-8 rounded-3xl bg-slate-950 p-5 text-white'>
            {token && userData ? (
              <>
                <p className='text-xl font-semibold'>{userData.name}</p>
                <p className='mt-1 text-base text-slate-300'>Manage bookings and profile settings.</p>
                <div className='mt-4 space-y-2'>
                  <button onClick={() => { navigate('/my-profile'); setShowMenu(false) }} className='w-full rounded-2xl bg-white/10 px-4 py-3.5 text-left text-base'>My Profile</button>
                  <button onClick={() => { navigate('/my-appointments'); setShowMenu(false) }} className='w-full rounded-2xl bg-white/10 px-4 py-3.5 text-left text-base'>My Appointments</button>
                  <button onClick={logout} className='w-full rounded-2xl bg-red-500 px-4 py-3.5 text-left text-base'>Logout</button>
                </div>
              </>
            ) : (
              <>
                <p className='text-xl font-semibold'>Need a quick appointment?</p>
                <p className='mt-1 text-base text-slate-300'>Create your account to book doctors in a few taps.</p>
                <button onClick={() => { navigate('/login'); setShowMenu(false) }} className='mt-4 w-full rounded-2xl bg-primary px-4 py-3.5 text-base font-medium text-white'>
                  Create Account
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar
