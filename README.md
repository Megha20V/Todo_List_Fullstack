# 📝 Todo List App with Local Database

## 📌 Introduction

This is a simple Todo List application using a local database. It includes the following features:

- User **registration** and **login**
- **Admin** login with access to all users
- Admin can **delete users**
- Supports up to **10 users**
- Each user can create up to **10 tasks**

---

## 🚀 How to Use

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
```

## 📁 Project Structure
```
    your-repo/
    ├── client/ # Frontend files (React)
    │ ├── public/
    │ └── src/
    ├── server/ # Backend files (Flask)
    │ ├── app.py
    │ ├── instance # database you can delete it. It will create when u run the code 
    │ └── requirements.txt
    ├── README.md
    ├── Login_page.png
    ├── Dashboard.png
    └── Admin_Dashboard.png
```

## ⚙️ Set Up Instructions
## 🖥️ Set Up the Client (Frontend)
```bash
    cd client
    npm install
```

## 🖥️ Set Up the Server (Backend)
```bash
    cd ../server
    python -m venv venv                # Create virtual environment

    # Activate the virtual environment
    # On Linux/macOS:
    source venv/bin/activate

    # On Windows:
    venv\Scripts\activate

    # Install backend dependencies
    pip install -r requirements.txt

```

## 🚀 Run the Application
1. Start the Server (Flask Backend)
In the `server/` directory:
Make sure you're in the server/ directory and the virtual environment is activated:
```bash
    # (Inside server/ directory)
    flask run
```

2. Start the Client (React Frontend)
Open a new terminal, then:
```bash
    cd client
    npm start
```
This will open the frontend on:
`http://localhost:3000`

## 📷 Screenshots

🔐 Login Page
![Login_Page](./Login_page.png)

🧾 User Dashboard
![Dashboard](./Dashboard.png)

🛠️ Admin Dashboard
![Admin_Dashboard](./Admin_Dashboard.png)

🛠 Technologies Used

- Frontend: React, JavaScript, HTML, CSS

- Backend: Python, Flask

- Database: Local ( SQLite)

- Package Managers: npm (client), pip (server)
