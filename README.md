# 🔐 HAXCHAIN  
### Digital Evidence Integrity & Audit Management Platform

HAXCHAIN is a **secure, forensic-grade digital evidence management system** designed to preserve **integrity, traceability, and legal trust** of digital evidence.  
It provides **tamper-proof evidence storage, role-based collaboration, and complete audit trails**, making it suitable for **cyber forensics, law enforcement, legal teams, and enterprises**.

---

## 🌐 Live Deployment

🚀 **Frontend (Production UI)**  
🔗 https://haxchain.vercel.app

🛠️ **Backend API (Render)**  
🔗 https://haxchain-backend.onrender.com  

> ⚠️ Note: Backend URL is an API service and may return 404 on browser access.  
> Use via frontend or API clients only.

 ---

## 🚀 Why HAXCHAIN?

Traditional file storage systems fail to ensure:
- Evidence integrity
- Chain of custody
- Legal auditability
- Controlled collaboration

**HAXCHAIN solves these problems** by combining cryptographic integrity checks, strict role-based access, and immutable audit logs in a modern web platform.

---

## ✨ Core Features

### 🗂️ Case Management
- Create and manage forensic cases
- Add detailed case descriptions
- View all owned and collaborated cases
- Clean dashboard with real-time case statistics

---

### 📁 Digital Evidence Handling
- Secure evidence upload per case
- Cloud-based storage (Cloudinary)
- Supports multiple file types
- Evidence linked permanently to a case
- File preview in browser

---

### 🔐 Integrity Verification
- Each evidence is integrity-checked
- Evidence status:
  - **SAFE**
  - **TAMPERED**
  - **MISSING**
- Manual verification option for authorized users
- Blockchain-grade integrity concept

---

### 👥 Role-Based Collaboration (RBAC)
Each case supports controlled collaboration with roles:

| Role   | Permissions |
|------|------------|
| **Owner** | Full control, audit download, manage collaborators |
| **Editor** | Upload & verify evidence |
| **Viewer** | Read-only access |

- Add collaborators by email
- Assign roles dynamically
- Remove collaborators anytime (owner only)

---

### 🧾 Audit & Chain of Custody
- Automatic audit logging for:
  - Case creation
  - Evidence upload
  - Evidence verification
  - Evidence access
  - Collaborator changes
- Case-level and evidence-level audit timelines
- Audit logs include:
  - Action performed
  - User identity
  - Timestamp
  - IP address

---

### 📄 Audit Report (PDF)
- Downloadable **court-ready audit report**
- Owner-only access
- Includes complete chain of custody
- One-click secure PDF generation

---

### 🔔 Real-Time Toast Notifications
- Success and error feedback for:
  - Login / Signup
  - Case creation
  - Evidence upload
  - Collaborator addition
  - Audit download
  - Logout confirmation
- Clean UX with `react-hot-toast`

---

### 🎨 Modern Cyber-Themed UI
- Dark cyber security theme
- Neon accents & glassmorphism
- Smooth animations using Framer Motion
- Fully responsive (mobile, tablet, desktop)
- Clean card-based layouts
- High visibility evidence & case cards

---

## 🧑‍💻 User Dashboard
- Overview statistics:
  - Total cases
  - Evidence security status
  - Audit integrity
- Animated hero section
- Instant access to cases
- No unnecessary page reloads

---

## 👤 Profile Management
- View personal and account information
- Organization, phone, address details
- Account creation timestamp
- Clean responsive layout

---

## 🔐 Authentication & Security
- JWT-based authentication
- Protected routes
- Secure logout with confirmation
- Session-safe token handling
- Role-based UI rendering

---

## 🛠️ Tech Stack

### Frontend
- **React.js**
- **Tailwind CSS**
- **Framer Motion**
- **React Router**
- **React Hot Toast**

### Backend
- **Node.js**
- **Express.js**
- **PostgreSQL**
- **JWT Authentication**

### Storage & Integrity
- **Cloudinary** (evidence storage)
- **Cryptographic hashing**
- **Audit logging system**

---

## 🔁 Workflow Overview

1. User logs in / signs up
2. Creates a forensic case
3. Uploads digital evidence
4. System verifies integrity
5. Collaborators are added (if required)
6. Every action is audited
7. Audit report can be generated for court/legal use

---

## 📈 Future Enhancements
- Multi-factor authentication (MFA)
- Advanced search & filters
- AI-based tamper detection
- Government & enterprise deployment modes

---

## 📜 Use Cases
- Cyber Crime Units
- Law Enforcement Agencies
- Digital Forensics Teams
- Corporate Legal Departments
- Compliance & Audit Teams

---

## 🧠 Project Philosophy
> **“Trust is not claimed — it is proven.”**

HAXCHAIN ensures that every digital evidence file remains **authentic, verifiable, and legally defensible** throughout its lifecycle.

---


## 👩‍💻 Developed By
**Utkarsha Fole**  


