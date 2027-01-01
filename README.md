![github-submission-banner](https://github.com/user-attachments/assets/a1493b84-e4e2-456e-a791-ce35ee2bcf2f)

# 🚀 CollabForCause

> A digital collaboration platform connecting nonprofits with skilled volunteers for impactful social change.

---

## 📌 Problem Statement

**Problem Statement 10 – Rethink How Nonprofits Operate Digitally**

Nonprofits often struggle to manage and engage remote volunteers effectively. They lack tools to post actionable microtasks, assign roles, communicate asynchronously, and track contributions transparently. Volunteers also find it hard to discover verified tasks that match their skills and availability.

---

## 🎯 Objective

Build a platform that connects NGOs and digital volunteers. The platform allows NGOs to post projects and microtasks, while volunteers can claim, contribute, and track their impact—all in one place.

### Target Users:
- Nonprofits and NGOs (project creators)
- Volunteers and professionals (task doers)

---

## 🧠 Team & Approach

### Team Name:  01010101


### Team Members:  
- Shivam Kumar (Role: Frontend Developer)  
- Vinayak Rastogi (Role: Backend Developer)  
- Akash Kumar (Role: Blockchain Developer)
- Shikhar Mishra (Role: UI/UX Designer)

### Your Approach:  
- Addressing the gap in volunteer management for nonprofits
- Creating a scalable solution for remote collaboration
- Focusing on user-friendly and transparent contribution tracking

---

## 🛠️ Tech Stack

### Core Technologies Used:
- Frontend: TypeScript, Vite, React, Tailwind CSS
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose ODM
- Authentication: JSON Web Tokens (JWT)
- Real-time Features: Socket.IO
- APIs: RESTful API architecture
- Hosting: (To be determined)

### Backend Architecture:
- Express.js for API endpoints
- MongoDB for document storage
- Socket.IO for real-time communication
- Mongoose for database modeling and operations
- Modular route structure (auth, projects, tasks, contributions)
- Environment-based configuration

### Sponsor Technologies Used (if any):
- [ ] **Groq:** _To be implemented_  
- [ ] **Monad:** _To be implemented_  
- [ ] **Fluvio:** _To be implemented_  
- [ ] **Base:** _To be implemented_  
- [ ] **Screenpipe:** _To be implemented_  
- [ ] **Stellar:** _To be implemented_

---

## ✨ Key Features

- ✅ User Roles & Authentication
  - Signup/login with JWT authentication
  - Role-based access (volunteer/NGO)
  - Profile management with skills tracking

- ✅ Project Board
  - Project creation and management
  - Advanced filtering and search
  - Volunteer onboarding system

- ✅ Task System
  - Microtask creation and assignment
  - Task status tracking
  - Skill-based task matching

- ✅ Contribution Management
  - Work submission system
  - Review and approval workflow
  - Impact tracking

- ✅ Dashboards
  - Volunteer contribution tracking
  - NGO project analytics
  - Performance metrics

- ✅ Real-time Features (MVP+)
  - Task-level discussions
  - Project collaboration tools
  - Instant notifications

---

## 📽️ Demo & Deliverables

- **Demo Video Link:** [YouTube](https://www.youtube.com/watch?v=vf5tSCyeH_U&ab_channel=Collab4Cause)  
- **Pitch Deck / PPT Link:** [Google Drive](https://drive.google.com/drive/folders/1ZuPcu2gEBHunGlib1EUVPH3VYNeIpF5K?usp=sharing)  

---

## ✅ Tasks & Bonus Checklist

- [✔️] **All members of the team completed the mandatory task - Followed at least 2 of our social channels and filled the form**
- [✔️] **All members of the team completed Bonus Task 1 - Sharing of Badges and filled the form (2 points)**
- [✔️] **All members of the team completed Bonus Task 2 - Signing up for Sprint.dev and filled the form (3 points)**

---

## 🧪 How to Run the Project

### Requirements:
- Node.js (v16 or higher)
- npm or yarn package manager
- MongoDB (local or Atlas instance)

### Local Setup:

```bash
# Clone the repo
git clone https://github.com/Shivam1k/CollabForCause.git

# Install dependencies
cd CollabForCause
npm install

# Create your local environment file
cp .env.example .env

# Generate a unique JWT secret (copy the output into JWT_SECRET in .env)
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"

# Start the frontend and backend
npm run dev:all
```

The frontend runs on port 5173 by default, and the backend runs on port 5000. MongoDB is configured through `MONGO_URI`. The backend requires a unique `JWT_SECRET` containing at least 32 characters; it exits during startup when the secret is missing or too short. Never commit your real `.env` file or share its secret.

### Server tests:

```bash
npm run test:server
```

---

## 🧬 Future Scope

- 📈 Integration with popular volunteer platforms
- 🛡️ Enhanced verification system for NGOs
- 🌐 Multi-language support for global reach
- 📱 Mobile app development
- 🔄 Advanced analytics and reporting
- 💬 Enhanced real-time collaboration features

---

## 📎 Resources / Credits

- MongoDB - NoSQL Database
- Express.js - Web Framework
- Socket.IO - Real-time Communication
- Mongoose - MongoDB ODM
- Vite - Frontend Tooling
- Tailwind CSS - Utility-first CSS framework
- TypeScript - Typed JavaScript

---

## 🏁 Final Words

We're excited to build CollabForCause and make a meaningful impact in the nonprofit sector by connecting skilled volunteers with organizations that need their help. Our platform aims to revolutionize how nonprofits and volunteers collaborate in the digital age.

---
