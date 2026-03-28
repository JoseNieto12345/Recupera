import { Button } from "../components/Button";

const TaskList = ({ tasks, onToggle }) => {
  return (
    <div>
      <h2>Lista de Tareas</h2>
      {tasks.length === 0 ? (
        <p>No hay tareas pendientes. ¡Relájate! ☕</p>
      ) : (
        <ul>
          {tasks.map(task => (
            <li key={task.id} style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
              {task.text} - <strong>{task.completed ? "Completada" : "Pendiente"}</strong>
              {!task.completed && (
                <Button onClick={() => onToggle(task.id)} variant="success">Completar</Button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;