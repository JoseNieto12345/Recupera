import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "../components/Input";
import { Button } from "../components/Button";

const AddTask = ({ onAdd }) => {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Quitar espacios al inicio y final
    const trimmedText = text.trim();

    // Validaciones
    if (!trimmedText) {
      setError("La tarea no puede estar vacía o contener solo espacios.");
      return;
    }

    // Validar que tenga al menos una letra 
    const hasLetter = /[a-zA-Z]/.test(trimmedText);
    if (!hasLetter) {
      setError("La tarea debe contener al menos una letra.");
      return;
    }

    onAdd(trimmedText);
    navigate("/"); 
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Nueva Tarea</h2>
      <Input 
        value={text} 
        onChange={(e) => {
          setText(e.target.value);
          if (error) setError(""); 
        }}
        placeholder="Ej: Comprar pan 123"
        error={error}
      />
      <Button type="submit">Agregar Tarea</Button>
    </form>
  );
};

export default AddTask;