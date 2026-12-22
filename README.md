# Employee Management System

A task management web app built with React. An admin creates tasks and assigns them to employees, and each employee tracks their tasks from a personal dashboard.

## Features

**Login**
- Email and password login
- Log out from either dashboard

**Admin dashboard**
- Create a task with a title, date, assignee, category and description
- View each employee's new, active, completed and failed task counts

**Employee dashboard**
- Summary cards for new, completed, active and failed tasks
- Task cards showing category, date, title and description
- Mark a task as completed or failed

## Screenshots

### Login
![Login page](screenshots/login.png)

### Admin Dashboard
![Admin dashboard](screenshots/admin-dashboard.png)

### Employee Dashboard
![Employee dashboard](screenshots/employee-dashboard.png)

## Tech Stack

- React
- Tailwind CSS
- Context API for shared state
- localStorage for data persistence

## Getting Started

### Prerequisites
- Node.js and npm

### Installation

```bash
git clone https://github.com/<your-username>/employee-management-system.git
cd employee-management-system
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Usage

1. Log in as an admin to create and assign tasks.
2. Log in as an employee to view your tasks and update their status.

## Future Improvements

- Backend and database support
- Secure authentication
- Edit and delete tasks
- Search and filter tasks
- Responsive layout for smaller screens

## Author

Adarsh