import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
import userModel from "../models/userModel.js";
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import { v2 as cloudinary } from 'cloudinary'
import stripe from "stripe";
import razorpay from 'razorpay';
import { sendAppointmentConfirmationEmail } from "../utils/email.js";
import { getVideoCallAccessState } from "../utils/videoCall.js";

const isPlaceholderValue = (value = '') => !value || String(value).includes('------')

const getStripeInstance = () => {
    if (isPlaceholderValue(process.env.STRIPE_SECRET_KEY)) {
        return null
    }

    return new stripe(process.env.STRIPE_SECRET_KEY)
}

const getRazorpayInstance = () => {
    if (isPlaceholderValue(process.env.RAZORPAY_KEY_ID) || isPlaceholderValue(process.env.RAZORPAY_KEY_SECRET)) {
        return null
    }

    return new razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET,
    })
}

const createVideoConsultationDetails = (userId, docId, slotDate, slotTime) => {
    const sanitize = (value = '') => String(value).replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
    const roomId = `medibook-${sanitize(docId).slice(-6)}-${sanitize(userId).slice(-6)}-${slotDate.replaceAll('_', '')}-${slotTime.replace(':', '').toLowerCase()}`

    return {
        meetingRoomId: roomId,
        meetingLink: `https://meet.jit.si/${roomId}`
    }
}

const syncVideoCallStatusAfterLeave = async (appointmentId) => {
    const appointment = await appointmentModel.findById(appointmentId)

    if (!appointment || appointment.consultationType !== 'video') {
        return appointment
    }

    if (!appointment.patientInCall && !appointment.doctorInCall) {
        appointment.videoCallStatus = 'ended'
        appointment.callEndedAt = Date.now()
        await appointment.save()
    }

    return appointment
}

// API to register user
const registerUser = async (req, res) => {

    try {
        const { name, email, password } = req.body;

        // checking for all data to register user
        if (!name || !email || !password) {
            return res.json({ success: false, message: 'Missing Details' })
        }

        // validating email format
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" })
        }

        // validating strong password
        if (password.length < 8) {
            return res.json({ success: false, message: "Please enter a strong password" })
        }

        // hashing user password
        const salt = await bcrypt.genSalt(10); // the more no. round the more time it will take
        const hashedPassword = await bcrypt.hash(password, salt)

        const userData = {
            name,
            email,
            password: hashedPassword,
        }

        const newUser = new userModel(userData)
        const user = await newUser.save()
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)

        res.json({ success: true, token })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to login user
const loginUser = async (req, res) => {

    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email })

        if (!user) {
            return res.json({ success: false, message: "User does not exist" })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (isMatch) {
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
            res.json({ success: true, token })
        }
        else {
            res.json({ success: false, message: "Invalid credentials" })
        }
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get user profile data
const getProfile = async (req, res) => {

    try {
        const { userId } = req.body
        const userData = await userModel.findById(userId).select('-password')

        res.json({ success: true, userData })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to update user profile
const updateProfile = async (req, res) => {

    try {

        const { userId, name, phone, address, dob, gender } = req.body
        const imageFile = req.file

        if (!name || !phone || !dob || !gender) {
            return res.json({ success: false, message: "Data Missing" })
        }

        await userModel.findByIdAndUpdate(userId, { name, phone, address: JSON.parse(address), dob, gender })

        if (imageFile) {

            // upload image to cloudinary
            const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: "image" })
            const imageURL = imageUpload.secure_url

            await userModel.findByIdAndUpdate(userId, { image: imageURL })
        }

        res.json({ success: true, message: 'Profile Updated' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to book appointment 
const bookAppointment = async (req, res) => {

    try {

        const { userId, docId, slotDate, slotTime, consultationType = 'offline' } = req.body
        const docData = await doctorModel.findById(docId).select("-password")

        if (!docData.available) {
            return res.json({ success: false, message: 'Doctor Not Available' })
        }

        let slots_booked = docData.slots_booked

        // checking for slot availablity 
        if (slots_booked[slotDate]) {
            if (slots_booked[slotDate].includes(slotTime)) {
                return res.json({ success: false, message: 'Slot Not Available' })
            }
            else {
                slots_booked[slotDate].push(slotTime)
            }
        } else {
            slots_booked[slotDate] = []
            slots_booked[slotDate].push(slotTime)
        }

        const userData = await userModel.findById(userId).select("-password")

        delete docData.slots_booked

        const normalizedConsultationType = consultationType === 'video' ? 'video' : 'offline'
        const videoConsultation = normalizedConsultationType === 'video'
            ? createVideoConsultationDetails(userId, docId, slotDate, slotTime)
            : { meetingRoomId: '', meetingLink: '' }

        const appointmentData = {
            userId,
            docId,
            consultationType: normalizedConsultationType,
            meetingRoomId: videoConsultation.meetingRoomId,
            meetingLink: videoConsultation.meetingLink,
            userData,
            docData,
            amount: docData.fees,
            slotTime,
            slotDate,
            date: Date.now()
        }

        const newAppointment = new appointmentModel(appointmentData)
        await newAppointment.save()

        // save new slots data in docData
        await doctorModel.findByIdAndUpdate(docId, { slots_booked })

        try {
            await sendAppointmentConfirmationEmail({
                patientName: userData.name,
                patientEmail: userData.email,
                doctorName: docData.name,
                speciality: docData.speciality,
                slotDate,
                slotTime,
                fees: docData.fees,
                currency: process.env.CURRENCY,
                addressLine1: docData.address?.line1,
                addressLine2: docData.address?.line2,
                consultationType: normalizedConsultationType,
                meetingLink: videoConsultation.meetingLink,
            })
        } catch (emailError) {
            console.log('Appointment confirmation email failed:', emailError.message)
        }

        res.json({ success: true, message: 'Appointment Booked' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

// API to cancel appointment
const cancelAppointment = async (req, res) => {
    try {

        const { userId, appointmentId } = req.body
        const appointmentData = await appointmentModel.findById(appointmentId)

        // verify appointment user 
        if (appointmentData.userId !== userId) {
            return res.json({ success: false, message: 'Unauthorized action' })
        }

        await appointmentModel.findByIdAndUpdate(appointmentId, {
            cancelled: true,
            patientInCall: false,
            doctorInCall: false,
            ...(appointmentData.consultationType === 'video'
                ? { videoCallStatus: 'ended', callEndedAt: Date.now() }
                : {}),
        })

        // releasing doctor slot 
        const { docId, slotDate, slotTime } = appointmentData

        const doctorData = await doctorModel.findById(docId)

        let slots_booked = doctorData.slots_booked

        slots_booked[slotDate] = slots_booked[slotDate].filter(e => e !== slotTime)

        await doctorModel.findByIdAndUpdate(docId, { slots_booked })

        res.json({ success: true, message: 'Appointment Cancelled' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get user appointments for frontend my-appointments page
const listAppointment = async (req, res) => {
    try {

        const { userId } = req.body
        const appointments = await appointmentModel.find({ userId })

        res.json({ success: true, appointments })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get a single video-enabled appointment for the patient
const getVideoAppointment = async (req, res) => {
    try {

        const { userId } = req.body
        const { appointmentId } = req.params

        const appointment = await appointmentModel.findById(appointmentId)

        if (!appointment || appointment.userId !== userId) {
            return res.json({ success: false, message: 'Appointment not found' })
        }

        res.json({ success: true, appointment })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to mark patient joined the video consultation
const joinVideoCall = async (req, res) => {
    try {

        const { userId } = req.body
        const { appointmentId } = req.params
        const appointment = await appointmentModel.findById(appointmentId)

        if (!appointment || appointment.userId !== userId) {
            return res.json({ success: false, message: 'Appointment not found' })
        }

        const accessState = getVideoCallAccessState(appointment)

        if (!accessState.canJoin) {
            return res.json({ success: false, message: accessState.reason })
        }

        const now = Date.now()
        appointment.patientJoinedAt = appointment.patientJoinedAt || now
        appointment.patientInCall = true
        appointment.videoCallStatus = 'in_progress'
        appointment.callStartedAt = appointment.callStartedAt || now
        appointment.callEndedAt = 0
        await appointment.save()

        res.json({ success: true, appointment })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to mark patient left the video consultation
const leaveVideoCall = async (req, res) => {
    try {

        const { userId } = req.body
        const { appointmentId } = req.params
        const appointment = await appointmentModel.findById(appointmentId)

        if (!appointment || appointment.userId !== userId) {
            return res.json({ success: false, message: 'Appointment not found' })
        }

        appointment.patientInCall = false
        await appointment.save()

        const updatedAppointment = await syncVideoCallStatusAfterLeave(appointmentId)

        res.json({ success: true, appointment: updatedAppointment })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to make payment of appointment using razorpay
const paymentRazorpay = async (req, res) => {
    try {

        const { appointmentId, userId } = req.body

        if (isPlaceholderValue(process.env.RAZORPAY_KEY_ID) || isPlaceholderValue(process.env.RAZORPAY_KEY_SECRET)) {
            return res.json({ success: false, message: 'Razorpay test keys are not configured yet' })
        }

        const razorpayInstance = getRazorpayInstance()

        const appointmentData = await appointmentModel.findById(appointmentId)

        if (!appointmentData || appointmentData.cancelled) {
            return res.json({ success: false, message: 'Appointment Cancelled or not found' })
        }

        if (appointmentData.userId !== userId) {
            return res.json({ success: false, message: 'Unauthorized action' })
        }

        if (appointmentData.payment) {
            return res.json({ success: false, message: 'Appointment is already paid' })
        }

        // creating options for razorpay payment
        const options = {
            amount: appointmentData.amount * 100,
            currency: process.env.CURRENCY,
            receipt: appointmentId,
        }

        // creation of an order
        const order = await razorpayInstance.orders.create(options)

        res.json({ success: true, order })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to verify payment of razorpay
const verifyRazorpay = async (req, res) => {
    try {
        const { razorpay_order_id, userId } = req.body

        if (isPlaceholderValue(process.env.RAZORPAY_KEY_ID) || isPlaceholderValue(process.env.RAZORPAY_KEY_SECRET)) {
            return res.json({ success: false, message: 'Razorpay test keys are not configured yet' })
        }

        const razorpayInstance = getRazorpayInstance()

        const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id)
        const appointment = await appointmentModel.findById(orderInfo.receipt)

        if (!appointment || appointment.userId !== userId) {
            return res.json({ success: false, message: 'Unauthorized action' })
        }

        if (orderInfo.status === 'paid') {
            await appointmentModel.findByIdAndUpdate(orderInfo.receipt, { payment: true })
            res.json({ success: true, message: "Payment Successful" })
        }
        else {
            res.json({ success: false, message: 'Payment Failed' })
        }
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to make payment of appointment using Stripe
const paymentStripe = async (req, res) => {
    try {

        const { appointmentId, userId } = req.body
        const { origin } = req.headers

        if (isPlaceholderValue(process.env.STRIPE_SECRET_KEY)) {
            return res.json({ success: false, message: 'Stripe test key is not configured yet' })
        }

        const stripeInstance = getStripeInstance()

        const appointmentData = await appointmentModel.findById(appointmentId)

        if (!appointmentData || appointmentData.cancelled) {
            return res.json({ success: false, message: 'Appointment Cancelled or not found' })
        }

        if (appointmentData.userId !== userId) {
            return res.json({ success: false, message: 'Unauthorized action' })
        }

        if (appointmentData.payment) {
            return res.json({ success: false, message: 'Appointment is already paid' })
        }

        const currency = process.env.CURRENCY.toLocaleLowerCase()

        const line_items = [{
            price_data: {
                currency,
                product_data: {
                    name: "Appointment Fees"
                },
                unit_amount: appointmentData.amount * 100
            },
            quantity: 1
        }]

        const session = await stripeInstance.checkout.sessions.create({
            success_url: `${origin}/verify?success=true&appointmentId=${appointmentData._id}`,
            cancel_url: `${origin}/verify?success=false&appointmentId=${appointmentData._id}`,
            line_items: line_items,
            mode: 'payment',
        })

        res.json({ success: true, session_url: session.url });

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

const verifyStripe = async (req, res) => {
    try {

        const { appointmentId, success, userId } = req.body
        const appointment = await appointmentModel.findById(appointmentId)

        if (isPlaceholderValue(process.env.STRIPE_SECRET_KEY)) {
            return res.json({ success: false, message: 'Stripe test key is not configured yet' })
        }

        if (!appointment || appointment.userId !== userId) {
            return res.json({ success: false, message: 'Unauthorized action' })
        }

        if (success === "true") {
            await appointmentModel.findByIdAndUpdate(appointmentId, { payment: true })
            return res.json({ success: true, message: 'Payment Successful' })
        }

        res.json({ success: false, message: 'Payment Failed' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

export {
    loginUser,
    registerUser,
    getProfile,
    updateProfile,
    bookAppointment,
    listAppointment,
    cancelAppointment,
    getVideoAppointment,
    joinVideoCall,
    leaveVideoCall,
    paymentRazorpay,
    verifyRazorpay,
    paymentStripe,
    verifyStripe
}
