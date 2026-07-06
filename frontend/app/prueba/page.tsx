"use client";

import { useState } from "react";

type Mensaje = {
  tipo: "usuario" | "bot";
  texto: string;
};

export default function ChatBot() {
  const [mensaje, setMensaje] = useState<string>("");
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);

  const enviarMensaje = async () => {
    if (!mensaje.trim()) return;

    const texto = mensaje;

    setMensajes((prev) => [
      ...prev,
      { tipo: "usuario", texto },
    ]);

    setMensaje("");

    try {
      const res = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ mensaje: texto }),
      });

      const data = await res.json();

      setMensajes((prev) => [
        ...prev,
        { tipo: "bot", texto: data.respuesta },
      ]);
    } catch (error) {
      setMensajes((prev) => [
        ...prev,
        {
          tipo: "bot",
          texto: "No se pudo conectar con el servidor.",
        },
      ]);
    }
  };

  const presionarEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      enviarMensaje();
    }
  };

  return (
    <div className="app-container">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-left">
          <h1>RPM Automotive IA</h1>
        </div>

        <div className="navbar-right">
          <a href="#">Inicio</a>
          <a href="#">Chat</a>
          <a href="#">Soporte</a>
        </div>
      </nav>

      {/* CHAT */}
      <div className="chat-container">
        <div className="chat-body">
          {mensajes.map((m, i) => (
            <div
              key={i}
              className={m.tipo === "usuario" ? "usuario" : "bot"}
            >
              {m.texto}
            </div>
          ))}
        </div>

        <div className="chat-footer">
          <input
            type="text"
            placeholder="Escribe un mensaje..."
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            onKeyDown={presionarEnter}
          />

          <button onClick={enviarMensaje}>
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
}