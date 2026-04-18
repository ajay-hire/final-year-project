import nodemailer from 'nodemailer'

const getMailerConfig = () => {
  const host = process.env.SMTP_HOST
  const port = Number(process.env.SMTP_PORT || 587)
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  if (!host || !user || !pass) {
    return null
  }

  return {
    host,
    port,
    secure: process.env.SMTP_SECURE === 'true' || port === 465,
    auth: { user, pass },
  }
}

const formatAppointmentDate = (slotDate) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const [day, month, year] = slotDate.split('_')
  return `${day} ${months[Math.max(Number(month) - 1, 0)]} ${year}`
}

export const sendAppointmentConfirmationEmail = async ({
  patientName,
  patientEmail,
  doctorName,
  speciality,
  slotDate,
  slotTime,
  fees,
  currency = 'INR',
  addressLine1,
  addressLine2,
  consultationType = 'offline',
  meetingLink = '',
}) => {
  const mailerConfig = getMailerConfig()

  if (!mailerConfig || !patientEmail) {
    return { skipped: true }
  }

  const transporter = nodemailer.createTransport(mailerConfig)
  const formattedDate = formatAppointmentDate(slotDate)
  const fromName = process.env.SMTP_FROM_NAME || 'Medibook Support'
  const fromEmail = process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER
  const clinicAddress = [addressLine1, addressLine2].filter(Boolean).join(', ')
  const consultationLabel = consultationType === 'video' ? 'Video Consultation' : 'Clinic Visit'

  const mailOptions = {
    from: `"${fromName}" <${fromEmail}>`,
    to: patientEmail,
    subject: 'Your Medibook appointment is confirmed',
    html: `
      <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6; max-width: 640px; margin: 0 auto;">
        <h2 style="margin-bottom: 8px;">Appointment Confirmed</h2>
        <p>Hello ${patientName || 'Patient'},</p>
        <p>Your appointment has been booked successfully with Medibook. Here are your appointment details:</p>
        <div style="background: #f8fbff; border: 1px solid #dbe6ff; border-radius: 16px; padding: 18px 20px; margin: 20px 0;">
          <p style="margin: 0 0 8px;"><strong>Doctor:</strong> ${doctorName}</p>
          <p style="margin: 0 0 8px;"><strong>Speciality:</strong> ${speciality}</p>
          <p style="margin: 0 0 8px;"><strong>Date:</strong> ${formattedDate}</p>
          <p style="margin: 0 0 8px;"><strong>Time:</strong> ${slotTime}</p>
          <p style="margin: 0 0 8px;"><strong>Consultation Type:</strong> ${consultationLabel}</p>
          <p style="margin: 0 0 8px;"><strong>Consultation Fee:</strong> ${currency} ${fees}</p>
          <p style="margin: 0;"><strong>Clinic Address:</strong> ${clinicAddress || 'Not available'}</p>
        </div>
        ${consultationType === 'video' && meetingLink ? `<p><strong>Join Video Call:</strong> <a href="${meetingLink}">${meetingLink}</a></p>` : ''}
        <p>Please keep this email for your reference. If your plan changes, you can manage the appointment from your Medibook dashboard.</p>
        <p>Regards,<br />Medibook Support</p>
      </div>
    `,
    text: [
      `Hello ${patientName || 'Patient'},`,
      '',
      'Your Medibook appointment has been booked successfully.',
      `Doctor: ${doctorName}`,
      `Speciality: ${speciality}`,
      `Date: ${formattedDate}`,
      `Time: ${slotTime}`,
      `Consultation Type: ${consultationLabel}`,
      `Consultation Fee: ${currency} ${fees}`,
      `Clinic Address: ${clinicAddress || 'Not available'}`,
      ...(consultationType === 'video' && meetingLink ? [`Join Video Call: ${meetingLink}`] : []),
      '',
      'Please keep this email for your reference.',
      '',
      'Regards,',
      'Medibook Support',
    ].join('\n'),
  }

  await transporter.sendMail(mailOptions)
  return { skipped: false }
}
