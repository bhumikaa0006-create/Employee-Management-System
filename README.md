# Employee Management System

<div align="center">

**A role-based employee task management dashboard built with React and Vite.**

[Live Demo](https://employee-management-system-7r8p.onrender.com) · [Report an Issue](https://github.com/bhumikaa0006-create/Employee-Management-System/issues)

</div>

## Overview

Employee Management System is a lightweight task management application with separate experiences for administrators and employees. Administrators can create tasks, assign them to employees, and review task counts across the team. Employees can accept assigned tasks and update active tasks as completed or failed.

The project uses browser `localStorage` for demo data and session persistence, so it does not require a database or backend setup.

## Features

### Administrator

- Create and assign tasks to employees
- Set task title, description, due date, and category
- View all employees and their task totals
- Track new, active, completed, and failed tasks
- Log out securely from the dashboard

### Employee

- View a personalized employee dashboard
- See new, active, completed, and failed task counts
- Accept newly assigned tasks
- Mark active tasks as completed or failed
- Log out and return to the login screen

### General

- Role-based login routing
- Persistent login state using `localStorage`
- Persistent task and employee updates
- Responsive task cards with horizontal scrolling
- Clean Tailwind CSS interface

## Tech Stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- React Context API
- JavaScript (ES Modules)
- Browser `localStorage`
- ESLint

## Demo Accounts

### Admin

| Email | Password |
| --- | --- |
| `admin@me.com` | `123` |

### Employees

| Name | Email | Password |
| --- | --- | --- |
| Arjun | `e@e.com` | `123` |
| Sneha | `employee2@example.com` | `123` |
| Ravi | `employee3@example.com` | `123` |
| Priya | `employee4@example.com` | `123` |
| Karan | `employee5@example.com` | `123` |

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/bhumikaa0006-create/Employee-Management-System.git
   ```

2. Enter the project directory:

   ```bash
   cd Employee-Management-System
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal, usually `http://localhost:5173`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

## How It Works

1. `AuthProvider` initializes the demo employees and admin data in `localStorage`.
2. `App.jsx` reads the saved login session and routes the user to the appropriate dashboard.
3. The admin creates a task and assigns it using an employee's first name.
4. The task is saved in the employee's task list and the employee sees it in the dashboard.
5. An employee can accept a new task, mark it completed, or mark it failed.
6. Task counts and status changes are recalculated and stored in `localStorage`.

## Reset Demo Data

To restore the original employee list and task counts, open the browser developer tools and run:

```javascript
localStorage.clear()
location.reload()
```

## Project Structure

```text
employee management system(ems)/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Auth/
│   │   │   └── Login.jsx
│   │   ├── Dashboard/
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── EmployeeDashboard.jsx
│   │   ├── TaskList/
│   │   │   ├── AcceptTask.jsx
│   │   │   ├── CompletedTask.jsx
│   │   │   ├── FailedTask.jsx
│   │   │   ├── NewTask.jsx
│   │   │   └── Tasklist.jsx
│   │   └── other/
│   │       ├── Alltask.jsx
│   │       ├── CreateTask.jsx
│   │       ├── Header.jsx
│   │       ├── Headeradmin.jsx
│   │       └── TaskListNumber.jsx
│   ├── context/
│   │   └── AuthProvider.jsx
│   ├── utils/
│   │   └── localStorage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Data Storage

This project is currently a frontend demo. It stores the following keys in browser `localStorage`:

- `employees`: employee records, tasks, and task counts
- `admin`: demo admin account data
- `loggedInUser`: active role and employee data

Clearing browser storage removes the login session and resets demo changes.

## Deployment

The project can be deployed as a static Vite application on Render, Vercel, Netlify, or GitHub Pages.

For a standard static deployment:

```bash
npm run build
```

Deploy the generated `dist/` directory.

## Contributing

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Commit your changes and push the branch.
4. Open a pull request.

## License

No license has been added to this project yet.
