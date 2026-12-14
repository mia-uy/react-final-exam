# Student Information Web Application (React JS)

A responsive web application built with **React JS** for managing student records. Developed as part of the **Competency Skills Appraisal 1 (CpE) Final Examination**.

## 📋 Project Description
This application provides a clean interface for managing basic student information without requiring a backend database. Users can add new students, view all active records in a structured table, search for specific entries, remove individual records, or clear the entire list in one click.

### Key Features
- **Add Student Records:** Input and validate Student Name, Student ID, and Course (with duplicate ID prevention).
- **Display Records:** View all stored student entries in a clean, organized table.
- **Search / Filter:** Quickly find students by Student ID or Name.
- **Delete & Clear All:** Remove a single student record or wipe all records at once.
- **React Architecture:** Built using modular React components, JSX, `useState` hooks, `props`, event handling, and custom CSS styling.

---

## 🛠️ Prerequisites
Before running this project, make sure you have the following installed on your computer:
- [Node.js](https://nodejs.org) (LTS version recommended)
- [Git](https://git-scm.com)

---

## 🚀 How to Run the Application

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   ```

2. **Navigate into the project folder:**
   ```bash
   cd react-final-exam
   ```

3. **Install the required dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open in your browser:**
   Click or copy the local URL shown in your terminal (typically `http://localhost:5173/`).

---

## 📁 Project Structure
```text
react-final-exam/
├── public/              # Static assets
├── src/
│   ├── components/
│   │   ├── StudentForm.jsx   # Form component for adding student info
│   │   └── StudentList.jsx   # Table component for displaying & deleting records
│   ├── App.jsx               # Main application state and logic
│   ├── App.css               # Custom application styling
│   └── main.jsx              # Application entry point
├── index.html
├── package.json
└── README.md
```
