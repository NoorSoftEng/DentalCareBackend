# DentalCare Backend – RESTful API

## 1. Project Overview

DentalCare Backend is a RESTful API developed for a dental clinic management system. It handles authentication, patient management, and appointment management using Node.js, Express.js, and MongoDB.

## 2. Tech Stack

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web framework.
- **MongoDB** – NoSQL database.
- **Mongoose** – MongoDB object modeling.
- **JWT** – Authentication and authorization.
- **bcryptjs** – Password hashing.
- **CORS** – Cross-Origin Resource Sharing.

## 3. Main Features

- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- Patient management (CRUD operations).
- Appointment management.
- MongoDB database integration.
- Role-based user management.

## 4. Project Structure

```text
DentalCareBackend/
│
├── controllers/
│   ├── authController.js
│   ├── patientController.js
│   └── appointmentController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── User.js
│   ├── Patient.js
│   └── Appointment.js
│
├── routes/
│   ├── authRoutes.js
│   ├── patientRoutes.js
│   └── appointmentRoutes.js
│
├── server.js
├── package.json
└── .env
```

## 5. API Routes

| Route | Description |
|---|---|
| `/api/auth` | Authentication |
| `/api/patients` | Patient management |
| `/api/appointments` | Appointment management |

## 6. Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
DB_CON=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## 7. Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/NoorSoftEng/DentalCareBackend.git
```

2. Navigate to the project directory:

```bash
cd DentalCareBackend
```

3. Install dependencies:

```bash
npm install
```

4. Configure your `.env` file.

5. Start the server:

```bash
node server.js
```

## 8. Live Backend

[DentalCare Backend API](https://dentalcarebackend.onrender.com)

## 9. Related Repository

[DentalCare Frontend](https://github.com/NoorSoftEng/DentalCareFrontend)

---

**Developed by Noor Almasri**

