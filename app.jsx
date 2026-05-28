import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
 
const user = {
  name: 'kendrick lamar',
  imageUrl: 'cat.png',
  imageSize: 300,
  localidad:'Avellaneda',
};
 
function Profile() {
  return (
    <>
      <h1>{user.name}</h1>
      <h2>{user.localidad}</h2>
      <img
        className="avatar"
        src={user.imageUrl}
        alt={'Foto de ' + user.name}
        
        style={{
          width: user.imageSize,
          height: user.imageSize
        }}
      />
    </>
  );
}
 
function MyButton() {
  return (
    <a href="cuack.html">
    <button className="btn">
      Soy un botón
    </button>
 
    </a>
  );
} 
 

function App() {
  return (
    <div>
      <h1>Bienvenido a mi aplicación</h1>
      <MyButton />
      <Profile />
    </div>
  );
}
 
const root = createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
