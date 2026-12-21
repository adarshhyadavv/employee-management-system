const employees = [
  {
    "id": 1,
    "name": "Rahul",
    "email": "e@e.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Design Login Page",
        "taskDescription": "Create a responsive login page using HTML, CSS and React.",
        "taskDate": "2026-12-22",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Create Navbar",
        "taskDescription": "Design and implement a responsive navigation bar.",
        "taskDate": "2026-12-18",
        "category": "Development"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Fix Dashboard UI",
        "taskDescription": "Improve dashboard layout and fix alignment issues.",
        "taskDate": "2026-12-24",
        "category": "Development"
      }
    ]
  },
  {
    "id": 2,
    "name": "Priya",
    "email": "employee2@gmail.com",
    "password": "123",
    "taskCounts": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Build Registration Form",
        "taskDescription": "Create a registration form with proper validation.",
        "taskDate": "2026-12-23",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Update Profile Page",
        "taskDescription": "Add profile picture and user information section.",
        "taskDate": "2026-12-19",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "API Integration",
        "taskDescription": "Integrate the user authentication API.",
        "taskDate": "2026-12-17",
        "category": "Backend"
      }
    ]
  },
  {
    "id": 3,
    "name": "Amit",
    "email": "employee3@gmail.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Create Landing Page",
        "taskDescription": "Build an attractive landing page for the company website.",
        "taskDate": "2026-12-25",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Fix CSS Issues",
        "taskDescription": "Resolve responsive design and styling problems.",
        "taskDate": "2026-12-16",
        "category": "Development"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Create Footer",
        "taskDescription": "Develop a responsive footer with social media links.",
        "taskDate": "2026-12-26",
        "category": "Design"
      }
    ]
  },
  {
    "id": 4,
    "name": "Sneha",
    "email": "employee4@gmail.com",
    "password": "123",
    "taskCounts": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Develop Admin Dashboard",
        "taskDescription": "Create an admin dashboard to manage employees and tasks.",
        "taskDate": "2026-12-27",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Design Sidebar",
        "taskDescription": "Create a collapsible sidebar for the dashboard.",
        "taskDate": "2026-12-15",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Database Connection",
        "taskDescription": "Connect the application with the database.",
        "taskDate": "2026-12-18",
        "category": "Backend"
      }
    ]
  },
  {
    "id": 5,
    "name": "Vikram",
    "email": "employee5@gmail.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Implement Search Feature",
        "taskDescription": "Add search functionality to filter employee records.",
        "taskDate": "2026-12-28",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Write Documentation",
        "taskDescription": "Prepare project documentation and setup instructions.",
        "taskDate": "2026-12-14",
        "category": "Documentation"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Testing Application",
        "taskDescription": "Test application functionality and identify bugs.",
        "taskDate": "2026-12-29",
        "category": "Testing"
      }
    ]
  }
];

const admin = [
  {
    "id": 1,
    "name": "Adarsh",
    "email": "admin@gmail.com",
    "password": "123"
  }
];

export const setLocalStorage = () => {
  localStorage.setItem('employees',JSON.stringify(employees));
  localStorage.setItem('admin',JSON.stringify(admin));
}

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem('employees'));
  const admin = JSON.parse(localStorage.getItem('admin'));

  return {employees,admin};
}