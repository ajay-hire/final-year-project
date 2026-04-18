import mongoose from "mongoose"

const appointmentSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    docId: { type: String, required: true },
    slotDate: { type: String, required: true },
    slotTime: { type: String, required: true },
    consultationType: { type: String, enum: ['offline', 'video'], default: 'offline' },
    meetingRoomId: { type: String, default: '' },
    meetingLink: { type: String, default: '' },
    videoCallStatus: { type: String, enum: ['scheduled', 'in_progress', 'ended'], default: 'scheduled' },
    patientJoinedAt: { type: Number, default: 0 },
    doctorJoinedAt: { type: Number, default: 0 },
    patientInCall: { type: Boolean, default: false },
    doctorInCall: { type: Boolean, default: false },
    callStartedAt: { type: Number, default: 0 },
    callEndedAt: { type: Number, default: 0 },
    userData: { type: Object, required: true },
    docData: { type: Object, required: true },
    amount: { type: Number, required: true },
    date: { type: Number, required: true },
    cancelled: { type: Boolean, default: false },
    payment: { type: Boolean, default: false },
    isCompleted: { type: Boolean, default: false }
})

const appointmentModel = mongoose.models.appointment || mongoose.model("appointment", appointmentSchema)
export default appointmentModel
