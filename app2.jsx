import React, { StrictMode, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const contraa = {
  user: "peter",
  contra: "1234",
};

function Contra() {
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const ingreso = prompt("ingresa tu usuario");

    if (ingreso !== contraa.user) {
      setMensaje("tu no ere peter");
    } else {
      const contrain = prompt("ingresa la contra tonce peter");
      if (contrain !== contraa.contra) {
        setMensaje("contra incorrecta");
      } else {
        window.location.href = "index.html"; 
      }
    }
  }, []);

  return (
    <div>
      {mensaje && <p>{mensaje}</p>}
    </div>
  );
}

function App2() {
  return <Contra />;
}

const root = createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    <App2 />
  </StrictMode>
);