const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  patientPhone: { type: String, required: true },
  symptoms: { type: String, required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User ', required: true },
  appointmentDate: { type: Date, required: true },
  status: { type: String, enum: ['Scheduled', 'Completed', 'Cancelled', 'Pending'], default: 'Pending' },
  language: { type: String, default: 'English' },
}, { timestamps: true });

module.exports = mongoose.model('Appointment', AppointmentSchema);
