import React from 'react'
import { assets } from '../assets/assets'

const reasons = [
  {
    title: 'Efficiency',
    description:
      'Book doctor appointments quickly through a flow built to reduce waiting, back-and-forth calls, and unnecessary confusion.',
  },
  {
    title: 'Convenience',
    description:
      'Discover trusted doctors across major specialities in one place, compare profiles, and move to booking without jumping between apps.',
  },
  {
    title: 'Clarity',
    description:
      'Patients get a cleaner experience with visible doctor details, consultation fees, schedules, and a simpler appointment journey.',
  },
]

const About = () => {
  return (
    <section className='py-8'>
      <div className='grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)] xl:items-start'>
        <div className='flex min-h-[320px] items-center overflow-hidden rounded-[30px] border border-slate-200 bg-[linear-gradient(180deg,#eef2ff_0%,#dfe8ff_100%)] shadow-[0_24px_70px_rgba(15,23,42,0.06)] sm:min-h-[420px]'>
          <img className='h-full w-full object-cover object-center' src={assets.about_image} alt='About Medibook' />
        </div>

        <div className='rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,0.06)] sm:p-7 lg:p-8'>
          <div>
            <p className='text-base font-semibold uppercase tracking-[0.18em] text-primary'>Who We Are</p>
            <h2 className='mt-3 section-heading'>Healthcare booking should feel simple, fast, and dependable.</h2>
          </div>

          <div className='mt-6 space-y-5 text-base leading-8 text-slate-600 sm:text-lg'>
            <p>
              Welcome to Medibook, a modern doctor appointment platform built to make it easier for patients to find trusted healthcare professionals, explore specialities, and book appointments without hassle.
            </p>
            <p>
              We focus on reducing the stress that often comes with managing healthcare. Instead of confusing schedules and scattered information, Medibook gives patients a more organized, transparent, and comfortable experience from search to confirmation.
            </p>
          </div>

          <div className='mt-8 grid gap-5 lg:grid-cols-2'>
            <div className='rounded-[24px] bg-slate-50 p-5'>
              <p className='text-sm font-semibold uppercase tracking-[0.16em] text-primary'>Our Mission</p>
              <p className='mt-3 text-base leading-7 text-slate-600'>
                To help patients connect with the right doctors through a smoother digital journey that saves time and improves confidence in booking care.
              </p>
            </div>
            <div className='rounded-[24px] bg-slate-50 p-5'>
              <p className='text-sm font-semibold uppercase tracking-[0.16em] text-primary'>Our Vision</p>
              <p className='mt-3 text-base leading-7 text-slate-600'>
                To create an accessible healthcare ecosystem where doctor discovery and appointment scheduling feel reliable, efficient, and available to everyone.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className='mt-10 rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,0.06)] sm:p-7 lg:p-8'>
        <div className='mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
          <div className='max-w-2xl'>
            <p className='mb-3 text-base font-semibold uppercase tracking-[0.18em] text-primary'>Why Choose Us</p>
            <h2 className='section-heading'>Built to make appointments feel less stressful.</h2>
          </div>
        </div>

        <div className='grid gap-5 lg:grid-cols-3'>
          {reasons.map((item) => (
            <article
              key={item.title}
              className='group rounded-[26px] border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-primary hover:text-white hover:shadow-[0_24px_50px_rgba(95,111,255,0.24)] sm:p-6'
            >
              <p className='text-sm font-semibold uppercase tracking-[0.18em] text-primary transition-all duration-300 group-hover:text-white/80'>
                {item.title}
              </p>
              <p className='mt-4 display-font text-2xl font-semibold text-slate-900 transition-all duration-300 group-hover:text-white'>
                {item.title} matters.
              </p>
              <p className='mt-4 text-base leading-8 text-slate-600 transition-all duration-300 group-hover:text-white/90'>
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
