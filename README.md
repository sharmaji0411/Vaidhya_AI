# **VaidhyaAI - Healthcare Appointment Management System**

**VaidhyaAI** is a comprehensive **AI-powered healthcare appointment management system** that handles **phone calls, schedules appointments, and manages doctor schedules** with ease.  

---

## 🏗️ **System Architecture**

```
VaidhyaAI/
├── backend/         # Node.js + Express API
├── frontend/        # React frontend
├── call-handler/    # AI call handling microservice
├── sms-reminder/    # SMS reminder service
└── deployment/      # Deployment configurations
```

---

## 🚀 **Features**

- **AI-Powered Call Handling**: Uses Google **Speech-to-Text**, **Dialogflow**, and **Google TTS**  
- **Multilingual Support**: Supports **English** and **Hindi**  
- **Doctor Portal**: Secure login and appointment management  
- **Automated Reminders**: SMS and call reminders for appointments  
- **Twilio Integration**: Phone system integration for toll-free numbers  

---

## 📋 **Prerequisites**

- **Node.js 16+**  
- **MongoDB**  
- **Twilio Account**  
- **Google Cloud Account**  
- **Dialogflow Agent**  
- **Ngrok** (for local testing)  

---

## 🔧 **Setup Instructions**

### **1. Backend Setup**

```bash
cd backend
npm install
cp .env.example .env
# Configure MongoDB, JWT secret, etc.
npm run dev
```

### **2. Frontend Setup**

```bash
cd frontend
npm install
cp .env.example .env
# Configure API URL
npm start
```

### **3. Call Handler Setup**

```bash
cd call-handler
npm install
cp .env.example .env
# Configure Twilio, Google Cloud, Dialogflow
npm start
```

### **4. SMS Reminder Setup**

```bash
cd sms-reminder
npm install
cp .env.example .env
# Configure Twilio and backend API
npm start
```

---

## 🌐 **Environment Variables**

### **Backend (.env)**

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/vaidhyaai
JWT_SECRET=your_jwt_secret
```

### **Call Handler (.env)**

```env
PORT=3001
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
DIALOGFLOW_PROJECT_ID=your_dialogflow_project
BACKEND_API_URL=http://localhost:5000/api
GOOGLE_APPLICATION_CREDENTIALS=path/to/credentials.json
```

---

## 📞 **Twilio Configuration**

1. Buy a **Twilio phone number**  
2. Set **voice webhook** to: `https://your-server.com/voice`  
3. Configure **SMS webhook** for reminders  

---

## 🗣️ **Dialogflow Setup**

1. Create **intents** for:  
   - Symptom collection  
   - Doctor preference  
   - Date selection  
   - Confirmation  
2. Train with **sample phrases in English and Hindi**  
3. Enable **webhook for fulfillment**  

---

## 🚀 **Deployment**

### **Local Development (Ngrok)**

```bash
ngrok http 3001  # For call handler
ngrok http 5000  # For backend
```

### **Production Deployment**

- Deploy **backend** to **Heroku/AWS**  
- Deploy **call handler** to a separate service  
- Use **MongoDB Atlas** for database  
- Configure **environment variables** in production  

---

## 📱 **API Endpoints**

### **Authentication**
- `POST /api/auth/login` – Doctor login  
- `POST /api/auth/register` – Doctor registration  

### **Appointments**
- `GET /api/appointments` – Get doctor’s appointments  
- `POST /api/appointments` – Create new appointment  
- `PUT /api/appointments/:id` – Update appointment status  

### **AI Call Handling**
- `POST /voice` – Handle incoming calls  
- `POST /process-recording` – Process speech recordings  
- `POST /confirm-appointment` – Confirm appointment booking  

---

## 🔄 **Workflow**

1. **Call Reception**: Patient calls toll-free number  
2. **Speech Recognition**: Google Speech-to-Text transcribes call  
3. **Intent Recognition**: Dialogflow extracts symptoms and preferences  
4. **Appointment Creation**: System creates appointment in database  
5. **Confirmation**: AI confirms details with patient  
6. **Notification**: Staff receives alert, patient gets reminder  

---

## 🛠️ **Troubleshooting**

- **Twilio Webhook Errors** → Ensure HTTPS endpoints  
- **Google Auth Issues** → Check service account credentials  
- **Dialogflow Errors** → Verify project ID and agent training  
- **Database Connection** → Check MongoDB connection string  

---

## 📞 **Support**

For issues related to:  
- **Twilio integration** → Check Twilio console logs  
- **Google Cloud services** → Check Google Cloud console  
- **Database** → Check MongoDB connection and queries  
