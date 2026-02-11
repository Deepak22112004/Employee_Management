const employee =
    [
        {
            "id": 1,
            "firstName": "Amit",
            "email": "employee1@company.com",
            "password": "123",
            "taskNumber": {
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
                    "title": "Prepare Report",
                    "description": "Prepare monthly sales report",
                    "date": "2025-01-05",
                    "category": "Reporting"
                },
                {
                    "active": false,
                    "newTask": false,
                    "completed": true,
                    "failed": false,
                    "title": "Client Meeting",
                    "description": "Attend meeting with client",
                    "date": "2025-01-02",
                    "category": "Meeting"
                },
                {
                    "active": false,
                    "newTask": false,
                    "completed": false,
                    "failed": true,
                    "title": "Data Backup",
                    "description": "Backup system data",
                    "date": "2025-01-01",
                    "category": "IT"
                }
            ]
        },
        {
            "id": 2,
            "firstName": "Rahul",
            "email": "employee2@company.com",
            "password": "123",
            "taskNumber": {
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
                    "title": "Design UI",
                    "description": "Create dashboard UI design",
                    "date": "2025-01-06",
                    "category": "Design"
                },
                {
                    "active": false,
                    "newTask": false,
                    "completed": true,
                    "failed": false,
                    "title": "Bug Fix",
                    "description": "Fix login page bug",
                    "date": "2025-01-03",
                    "category": "Development"
                },
                {
                    "active": false,
                    "newTask": false,
                    "completed": false,
                    "failed": true,
                    "title": "API Integration",
                    "description": "Integrate payment API",
                    "date": "2025-01-02",
                    "category": "Backend"
                }
            ]
        },
        {
            "id": 3,
            "firstName": "Sneha",
            "email": "employee3@company.com",
            "password": "123",
            "taskNumber": {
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
                    "title": "Content Writing",
                    "description": "Write blog content",
                    "date": "2025-01-04",
                    "category": "Content"
                },
                {
                    "active": false,
                    "newTask": false,
                    "completed": true,
                    "failed": false,
                    "title": "SEO Update",
                    "description": "Update SEO keywords",
                    "date": "2025-01-01",
                    "category": "Marketing"
                },
                {
                    "active": false,
                    "newTask": false,
                    "completed": false,
                    "failed": true,
                    "title": "Email Campaign",
                    "description": "Launch email campaign",
                    "date": "2024-12-30",
                    "category": "Marketing"
                }
            ]
        },
        {
            "id": 4,
            "firstName": "Vikas",
            "email": "employee4@company.com",
            "password": "123",
            "taskNumber": {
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
                    "title": "Server Monitoring",
                    "description": "Monitor server performance",
                    "date": "2025-01-06",
                    "category": "IT"
                },
                {
                    "active": false,
                    "newTask": false,
                    "completed": true,
                    "failed": false,
                    "title": "System Update",
                    "description": "Update system packages",
                    "date": "2025-01-03",
                    "category": "IT"
                },
                {
                    "active": false,
                    "newTask": false,
                    "completed": false,
                    "failed": true,
                    "title": "Security Audit",
                    "description": "Perform security audit",
                    "date": "2025-01-02",
                    "category": "Security"
                }
            ]
        },
        {
            "id": 5,
            "firstName": "Pooja",
            "email": "employee5@company.com",
            "password": "123",
            "taskNumber": {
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
                    "title": "Testing",
                    "description": "Test new features",
                    "date": "2025-01-07",
                    "category": "QA"
                },
                {
                    "active": false,
                    "newTask": false,
                    "completed": true,
                    "failed": false,
                    "title": "Test Case Writing",
                    "description": "Write test cases",
                    "date": "2025-01-04",
                    "category": "QA"
                },
                {
                    "active": false,
                    "newTask": false,
                    "completed": false,
                    "failed": true,
                    "title": "Automation Script",
                    "description": "Create automation scripts",
                    "date": "2025-01-01",
                    "category": "QA"
                }
            ]
        }
    ]

const admin = {
    "id": 101,
    "firstName": "Suresh",
    "email": "admin@company.com",
    "password": "123"
}


export const Setstorage = () => {
    localStorage.setItem("Employee", JSON.stringify(employee))
    localStorage.setItem("Admin", JSON.stringify(admin))
}
export const Getstorage = () => {
    const employee = JSON.parse(localStorage.getItem("Employee"))
    const admin = JSON.parse(localStorage.getItem("Admin"))

    return { employee, admin }
}
