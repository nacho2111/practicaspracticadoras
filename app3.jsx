import React, { StrictMode, useState} from 'react';
import { createRoot } from 'react-dom/client';

function Lista() {
  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState("");

function agregar(){
 if(input === "") return ;
 setTareas([...tareas, input]);
 setInput("");
}

function sacar(index){
    setTareas(tareas.filter((_,i) => i !== index));

}

  return (
    <div>
      <h1>Lista de tareas</h1>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="escribi una tarea"
      />
      <button onClick={agregar}>Agregar</button>
      <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>
            {tarea}
            <button onClick={() => sacar(index)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}



function App3() {
  return <Lista />;
}

const root = createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    <App3 />
  </StrictMode>
);
