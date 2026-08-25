<!-- ============================================================= -->
<!--                          W I Z E                               -->
<!-- ============================================================= -->

<div align="center">

# ✦ W I Z E ✦

```text
██╗    ██╗██╗███████╗███████╗
██║    ██║██║╚══███╔╝██╔════╝
██║ █╗ ██║██║  ███╔╝ █████╗
██║███╗██║██║ ███╔╝  ██╔══╝
╚███╔███╔╝██║███████╗███████╗
 ╚══╝╚══╝ ╚═╝╚══════╝╚══════╝
```

### 💳 Learn Smart • 🔐 Stay Safe • ✨ Pay Wize

*A modern and interactive frontend platform that helps users understand digital payments and build safer financial habits.*

<br/>

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](#)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](#)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)]
[![GSAP](https://img.shields.io/badge/GSAP-Animations-88CE02?style=for-the-badge)](#)

</div>

---

## ✨ What is Wize?

Wize is a **user-friendly digital financial learning platform** designed to make digital payments easier to understand and safer to use.

The project focuses on helping users:

- 📚 Understand important digital payment concepts
- 🔐 Learn safe online financial practices
- 🛡️ Identify common payment scams and red flags
- 📊 Track learning and safety progress
- 🎯 Build confidence before making digital transactions

```text
        💡 LEARN
          │
          ▼
     ┌───────────┐
     │   W I Z E │
     └───────────┘
      ▲     ▲     ▲
      │     │     │
    🔐     💳    📈
   SAFE   PAY   GROW
```

---

# 🌟 Features

### 🏠 Beautiful Home Experience
An animated landing page that introduces the Wize platform and its mission.

### 📚 Learn Digital Payments
Explore beginner-friendly topics with simple explanations, important points and practical examples.

### 🔐 Safety First
Learn important digital safety habits such as:

- Protecting OTPs and passwords
- Checking payment details
- Scanning QR codes carefully
- Avoiding suspicious links

### 👤 Authentication System
A frontend mock authentication flow with:

```text
┌──────────────┐
│   SIGN UP ✦  │
└──────┬───────┘
       ▼
┌──────────────┐
│    LOGIN     │
└──────┬───────┘
       ▼
┌──────────────┐
│   DASHBOARD  │
└──────────────┘
```

### 🛡️ Protected Routes
Private sections of the application are protected using `ProtectedRoute`.

### 📊 Personal Dashboard
Users can view and track their learning and safety-related progress.

### 💾 Local Storage
Session and progress information are stored locally in the browser.

### 🎨 Smooth Animations
GSAP and ScrollTrigger are used to create smooth and engaging visual interactions.

### 🌗 Theme Support
Includes a theme toggle for a more comfortable user experience.

### ♿ Accessibility Widget
Additional accessibility support is included to improve usability.

### 🧪 Practice Mode — Coming Soon
Interactive payment scenarios and quick safety exercises are planned for the Practice section.

```text
╭────────────────────────────────────╮
│  🚧  PRACTICE MODE                 │
│                                    │
│        Coming Soon... ✨           │
│                                    │
│  Learn • Practice • Build Trust    │
╰────────────────────────────────────╯
```

---

# 🧭 Website Pages

```text
                         ┌──────────────┐
                         │   🏠 HOME    │
                         └──────┬───────┘
                                │
                ┌───────────────┼───────────────┐
                ▼               ▼               ▼
          ┌──────────┐    ┌──────────┐    ┌──────────┐
          │ 📚 LEARN │    │ 🔐 SAFETY│    │ 🧪PRACTICE│
          └────┬─────┘    └──────────┘    └──────────┘
               │
               ▼
        ┌───────────────┐
        │ 📖 TOPIC PAGE │
        └───────────────┘

      🔑 LOGIN / SIGNUP
               │
               ▼
        ┌───────────────┐
        │ 📊 DASHBOARD  │
        └───────────────┘
```

| Page | Description |
|---|---|
| 🏠 Home | Introduction to Wize and its main purpose |
| 📚 Learn | Browse digital payment learning topics |
| 📖 Topic Details | Explore each topic in detail |
| 🔐 Safety | Learn essential digital financial safety tips |
| 🧪 Practice | Interactive practice area *(coming soon)* |
| 🔑 Login | Access an existing user session |
| ✨ Signup | Create a new mock user account |
| 📊 Dashboard | Track progress and safety awareness |
| 🚫 404 | Custom page for invalid routes |

---

# 🛠️ Tech Stack

```text
╭──────────────────────────────────────────╮
│              WIZE TECH STACK             │
├──────────────────────────────────────────┤
│  ⚛️  React 19                            │
│  ⚡  Vite                                │
│  🧭  React Router DOM                    │
│  ✨  GSAP + ScrollTrigger                │
│  💾  Browser Local Storage               │
│  🎨  Custom CSS                          │
╰──────────────────────────────────────────╯
```

---

# 📁 Project Structure

```text
WIZE
│
├── 📂 src
│   ├── 📂 components
│   │   ├── AccessibilityWidget.jsx
│   │   ├── Button.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── ThemeToggle.jsx
│   │
│   ├── 📂 pages
│   │   ├── Home.jsx
│   │   ├── Learn.jsx
│   │   ├── TopicDetails.jsx
│   │   ├── Safety.jsx
│   │   ├── Practice.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   └── NotFound.jsx
│   │
│   ├── 📂 data
│   │   ├── habits.js
│   │   ├── scenarios.js
│   │   └── topics.js
│   │
│   ├── 📂 hooks
│   │   ├── useCountdown.js
│   │   └── useLocalStorage.js
│   │
│   ├── 📂 styles
│   │   └── global.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
└── README.md
```

---

# 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Move into the project folder

```bash
cd "Wize. Frontend Project"
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

```text
          🚀 SERVER STARTING...

     ┌─────────────────────────┐
     │  Local: http://localhost│
     └─────────────────────────┘

             ✨ Happy Coding!
```

---

# 📜 Available Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs Oxlint |

---

# 👨‍💻 Project Contributors

```text
╔══════════════════════════════════════════╗
║            ✦ WIZE TEAM ✦                ║
╠══════════════════════════════════════════╣
║                                          ║
║  👨‍💻 ROBIN                               ║
║  Core UI • Authentication • Integration  ║
║                                          ║
║  🧠 SURYANSH                             ║
║  Learning & Safety Experience            ║
║                                          ║
║  ⚙️ SOMESH                               ║
║  Practice & Interactive Features         ║
║                                          ║
╚══════════════════════════════════════════╝
```

> The project was collaboratively built by the Wize team, with different members contributing to different parts of the application.

---

# 🎯 Project Goal

Wize is not just about making digital payments easier to understand.

```text
          KNOW
           │
           ▼
        UNDERSTAND
           │
           ▼
         PRACTICE
           │
           ▼
          STAY SAFE
           │
           ▼
      💳 PAY WIZE 💳
```

The goal is to help users become more **aware, confident and responsible** while using digital financial services.

---

<div align="center">

## 💙 Built with curiosity, creativity & clean code

```text
        /\_/\\
       ( o.o )
        > ^ <
   Wize says: Stay safe! 🐾
```

### ✦ Learn smart. Stay secure. Pay Wize. ✦

</div>
