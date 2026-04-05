import React from 'react'
import { assets } from '../assets/assets'

const contactCards = [
  {
    label: 'Office',
    value: 'Medibook Healthcare Pvt. Ltd.',
    detail: '1428 Maplewood Drive, Austin, TX 78704',
  },
  {
    label: 'Call',
    value: '+1 (212) 456-7890',
    detail: 'Mon to Sat, 9:00 AM to 7:00 PM',
  },
  {
    label: 'Email',
    value: 'support@medibook.com',
    detail: 'We usually reply within one business day',
  },
]

const Contact = () => {
  return (
    <section className='py-8'>
      <div className='grid gap-6 xl:grid-cols-[430px_minmax(0,1fr)] xl:items-start'>
        <div className='flex min-h-[320px] items-center overflow-hidden rounded-[30px] border border-slate-200 bg-[linear-gradient(180deg,#eef2ff_0%,#dfe8ff_100%)] shadow-[0_24px_70px_rgba(15,23,42,0.06)] sm:min-h-[420px]'>
          <img className='h-full w-full object-cover object-center' src={assets.contact_image} alt='Contact Medibook' />
        </div>

        <div className='rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,0.06)] sm:p-7 lg:p-8'>
          <div>
            <p className='text-base font-semibold uppercase tracking-[0.18em] text-primary'>Get In Touch</p>
            <h2 className='mt-3 section-heading'>We keep communication clear, direct, and helpful.</h2>
          </div>

          <p className='mt-6 text-base leading-8 text-slate-600 sm:text-lg'>
            Medibook is built to make healthcare booking feel simpler. If you need assistance, want to share feedback, or would like to learn more about the platform, our team is ready to connect.
          </p>

          <div className='mt-8 grid gap-4 sm:grid-cols-3'>
            <div className='rounded-[24px] border border-slate-200 bg-slate-50 p-5'>
              <p className='text-sm uppercase tracking-[0.16em] text-slate-500'>Response</p>
              <p className='mt-2 display-font text-2xl font-semibold text-slate-900'>Fast support</p>
            </div>
            <div className='rounded-[24px] border border-slate-200 bg-slate-50 p-5'>
              <p className='text-sm uppercase tracking-[0.16em] text-slate-500'>Availability</p>
              <p className='mt-2 display-font text-2xl font-semibold text-slate-900'>6 days a week</p>
            </div>
            <div className='rounded-[24px] border border-slate-200 bg-slate-50 p-5'>
              <p className='text-sm uppercase tracking-[0.16em] text-slate-500'>Purpose</p>
              <p className='mt-2 display-font text-2xl font-semibold text-slate-900'>Patient help</p>
            </div>
          </div>

          <div className='mt-8 grid gap-5 lg:grid-cols-3'>
            {contactCards.map((item) => (
              <article key={item.label} className='rounded-[24px] bg-slate-50 p-5'>
                <p className='text-sm font-semibold uppercase tracking-[0.16em] text-primary'>{item.label}</p>
                <p className='mt-3 text-lg font-semibold text-slate-900'>{item.value}</p>
                <p className='mt-2 text-base leading-7 text-slate-600'>{item.detail}</p>
              </article>
            ))}
          </div>

          <div className='mt-8 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end'>
            <div>
              <p className='text-sm font-semibold uppercase tracking-[0.16em] text-slate-400'>Careers at Medibook</p>
              <p className='mt-3 text-base leading-8 text-slate-600 sm:text-lg'>
                We are always interested in thoughtful builders, designers, and operators who care about improving digital healthcare experiences.
              </p>
            </div>

            <a
              href='mailto:support@medibook.com?subject=Careers%20at%20Medibook'
              className='inline-flex items-center justify-center rounded-full border border-slate-950 px-7 py-3.5 text-base font-semibold text-slate-950 transition-all hover:bg-slate-950 hover:text-white'
            >
              Explore Jobs
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
