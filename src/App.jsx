import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
        fontFamily: "Arial"
      }}
    >
      <h1>Federação Sergipana de Boxe</h1>
      <p>Site publicado com React e Vercel.</p>

      <button
        onClick={() => alert("Olá Mundo!")}
      >
        Clique Aqui
      </button>
    </div>
  );
}

export default App;