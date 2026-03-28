import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import TaskList from "./pages/TaskList";
import AddTask from "./pages/AddTask";

function App() {
  
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const newTask = { id: Date.now(), text, completed: false };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <Router>
      <nav>
        <Link to="/">Mis Tareas</Link> | <Link to="/agregar">Nueva Tarea</Link>
      </nav>
      <Routes>
        <Route path="/" element={<TaskList tasks={tasks} onToggle={toggleTask} />} />
        <Route path="/agregar" element={<AddTask onAdd={addTask} />} />
      </Routes>
    </Router>
  );
}

export default App;