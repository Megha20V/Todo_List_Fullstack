import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import './dashboard.css';

const API_URL = "http://localhost:5000";

function Dashboard() {
  const navigate = useNavigate();
  
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(true);
  const [task,setTask]=useState('');
  const [tasks, setTasks] = useState([]);
  const [error,setError]=useState('');
  const [editTaskId, setEditTaskId] = useState(null);
  const [editTaskDesc, setEditTaskDesc] = useState('');


  const fetchTasks=()=>{
    const token = localStorage.getItem("access_token");
    fetch(`${API_URL}/tasks`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then(res => {
        if (!res.ok) throw new Error("Failed to fetch tasks");
        return res.json();
      })
      .then(data => {
        setTasks(data.tasks);
      })
      .catch(err => {
        console.error("Error fetching tasks:", err);
      });
  };

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      navigate("/login");
      return;
    }

    fetch(`${API_URL}/me`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch user info");
        }
        return res.json();
      })
      .then((data) => {
        setUsername(data.name);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching user info:", err);
        localStorage.removeItem("access_token"); // Clean up token on error
        navigate("/login");
      });
      fetchTasks()
  }, [navigate]);

  


  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  if (loading) {
    return <p>Loading...</p>;
  }



  const handleAdd=()=>{
    const token=localStorage.getItem("access_token");

    if (!task.trim()) {
      return;
    }

    fetch(`${API_URL}/add`,{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        Authorization:`Bearer ${token}`,
      },
      body:JSON.stringify({description:task}),
    }).then((res)=>{
        if (!res.ok){
          throw new Error("Failed to add");
        }
        return res.json()
    }).then((data) => {
      setTask("");
      fetchTasks(); 
    })
    .catch((err) => {
      setError("Error adding task:", err);
      setTimeout(()=>{
        setError('');
      },2000);
    });
  };

  const handleDelete=(taskId)=>{
    const token = localStorage.getItem("access_token");

    fetch(`${API_URL}/delete/${taskId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((res) => {
      if (!res.ok) throw new Error("Failed to delete task");
      return res.json();
    })
    .then(() => {
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
    })
    .catch((err) => {
      console.error("Error deleting task:", err);
      alert("Could not delete task");
    });
  };

  const handleEditStart = (task) => {
    setEditTaskId(task.id);
    setEditTaskDesc(task.description);
  };

  const handleEditCancel = () => {
    setEditTaskId(null);
    setEditTaskDesc('');
  };

  const handleEditSave = () => {
    const token = localStorage.getItem("access_token");
    if (!editTaskDesc.trim()) return;

    fetch(`${API_URL}/update/${editTaskId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ description: editTaskDesc }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to update task");
        return res.json();
      })
      .then(() => {
        setEditTaskId(null);
        setEditTaskDesc('');
        fetchTasks();
      })
      .catch((err) => {
        console.error("Error updating task:", err);
        alert("Could not update task");
      });
    };


  return (
    <div className="dashboard">
      <div className="dash_main">
        <h1>Welcome, {username}!</h1>
        <p>You are now logged in.</p>
        <div className="input_div">
          <input type="text" placeholder="Enter your task" value={task} onChange={(e)=>setTask(e.target.value)}/>
          <button onClick={handleAdd}>Add</button>
        </div>
        <div className="error_message">
          {error && <p className="message">{error}</p>}
        </div>
        <div className="tasks">
          {tasks.length==0?(""):
          (<><h1>Tasks:</h1>
          <ul>
            {tasks.map((task) => (
              <div className="list_div" key={task.id}>
                {editTaskId === task.id ? (
                  <>
                    <input
                      type="text"
                      value={editTaskDesc}
                      onChange={(e) => setEditTaskDesc(e.target.value)}
                    />
                    <div className="list_button">
                      <button onClick={handleEditSave}>Save</button>
                      <button onClick={handleEditCancel}>Cancel</button>
                    </div>
                  </>
                ) : (
                  <>
                    <li>{task.description}</li>
                    <div className="list_button">
                      <button onClick={() => handleEditStart(task)}>Edit</button>
                      <button onClick={() => handleDelete(task.id)}>Delete</button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </ul>
        </>)}
        </div>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Dashboard;