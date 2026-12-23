import { env } from './env';

// Booking configuration
export const bookingConfig = {
  apiBaseUrl: env.apiBaseUrl,
  doctorId: env.doctorId,
  appointmentDurationMinutes: 30,
  maxAdvanceBookingMonths: 2,
};

export const bookingContent = {
  sectionBadge: "Book an appointment",
  sectionTitle: "Start your journey to better health",
  
  steps: {
    personal: {
      title: "Your details",
      stepLabel: "Step 1 of 3",
    },
    dateTime: {
      title: "Choose a date and time",
      stepLabel: "Step 2 of 3",
    },
    confirmation: {
      title: "🎉 Appointment Confirmed!",
    },
  },
  
  form: {
    labels: {
      name: "Full name *",
      age: "Age (optional)",
      gender: "Gender (optional)",
      phone: "Phone number *",
      email: "Email address *",
      concern: "Health concern (optional)",
      selectDate: "Choose a date",
      selectTime: "Choose a time",
    },
    placeholders: {
      name: "Your full name",
      age: "Your age",
      phone: "+91 98765 43xxx",
      email: "your@email.com",
      concern: "Briefly describe your health concern...",
      selectDate: "Choose a date",
    },
    genderOptions: [
      { value: "", label: "Select" },
      { value: "male", label: "Male" },
      { value: "female", label: "Female" },
      { value: "other", label: "Other" },
    ],
    validation: {
      phoneInvalid: "Phone number can only contain digits, + and spaces",
      phoneMinDigits: "Phone number must have at least 10 digits",
      emailInvalid: "Please enter a valid email address",
      ageInvalid: "Age must be between 1 and 120",
    },
  },
  
  buttons: {
    next: "Continue",
    back: "Back",
    bookAppointment: "Book appointment",
    booking: "Booking...",
    addToCalendar: "Calendar",
    shareWhatsApp: "WhatsApp",
    bookAnother: "Book another appointment",
  },
  
  messages: {
    slotsLoading: "Loading available slots...",
    selectDateFirst: "Choose a date first",
    booked: "Booked",
    confirmationNotice: "Save your appointment details by sharing them on WhatsApp or adding them to your calendar.",
  },
  
  toasts: {
    bookingSuccess: {
      title: "Appointment Booked! 🎉",
      description: "Your appointment has been booked successfully.",
    },
    bookingFailed: {
      title: "Booking Failed",
      description: "Something went wrong. Please try again.",
    },
    fillRequired: {
      title: "Please fill all required fields",
    },
    fixValidation: {
      title: "Please fix validation errors",
    },
    selectDateTime: {
      title: "Please select date and time",
    },
  },
  
  confirmation: {
    labels: {
      name: "Name",
      date: "Date",
      time: "Time",
      email: "Email",
      ref: "Ref:",
    },
  },
  
  calendar: {
    eventTitle: "Homeopathy Consultation - Dr. Mohsin Khan",
    eventDetails: "Online Consultation",
  },
  
  whatsApp: {
    messageTemplate: (dateStr: string, time: string, appointmentRef: string, email: string) => 
      `✅ *Appointment Confirmed!*

📋 *Trinity Homeopathy*
👨‍⚕️ Dr. Mohsin Khan

📅 Date: ${dateStr}
🕐 Time: ${time}
${appointmentRef ? `🔖 Ref: ${appointmentRef}` : ""}

🏥 Online Video Consultation
📧 ${email}`,
  },
};
