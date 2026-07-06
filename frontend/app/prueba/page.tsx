"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Bot, Send, Sparkles, UserRound } from "lucide-react";

type Mensaje = {
  tipo: "usuario" | "bot";
  texto: string;
};

export default function ChatBot() {
  const [mensaje, setMensaje] = useState<string>("");
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [enviando, setEnviando] = useState(false);

  const enviarMensaje = async () => {
    if (!mensaje.trim() || enviando) return;

    const texto = mensaje;
    setEnviando(true);

    setMensajes((prev) => [
      ...prev,
      { tipo: "usuario", texto },
    ]);

    setMensaje("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ mensaje: texto }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Chat request failed");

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
    } finally {
      setEnviando(false);
    }
  };

  const presionarEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      enviarMensaje();
    }
  };

  const sugerencias = [
    "How much is a tune-up?",
    "I want to schedule an appointment",
    "My check engine light is on",
  ];

  return (
    <main className="min-h-screen bg-[#05070a] text-white">
      <Navbar />

      <section className="min-h-screen px-5 pt-28 pb-10 md:px-10 lg:px-16">
        <div className="mx-auto grid w-full max-w-[1200px] gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="space-y-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-3 border border-white/10 bg-white/[0.03] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.25em] text-white/50">
                <Sparkles className="h-3.5 w-3.5" />
                RPM Automotive AI
              </div>
              <h1 className="font-outfit text-4xl font-bold leading-none tracking-normal text-white md:text-6xl">
                Automotive service assistant
              </h1>
              <p className="max-w-xl text-base leading-7 text-white/45">
                Ask about services, reference pricing, or availability. The assistant responds quickly and helps guide your next visit to the shop.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {sugerencias.map((sugerencia) => (
                <button
                  key={sugerencia}
                  type="button"
                  onClick={() => setMensaje(sugerencia)}
                  className="border border-white/10 bg-white/[0.03] px-4 py-3 text-left text-sm text-white/60 transition-colors hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
                >
                  {sugerencia}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-white/10 bg-[#0b1118]/90 shadow-2xl shadow-black/40 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 md:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center bg-white text-black">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">RPM ChatBot</p>
                  <p className="text-xs text-white/40">Online for quick estimates</p>
                </div>
              </div>
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.8)]" />
            </div>

            <div className="flex h-[56vh] min-h-[430px] flex-col gap-4 overflow-y-auto bg-black/20 px-5 py-6 md:px-6">
              {mensajes.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center border border-white/10 bg-white/[0.04]">
                    <Bot className="h-7 w-7 text-white/70" />
                  </div>
                  <h2 className="font-outfit text-2xl font-semibold text-white">Hi, I am RPM's assistant</h2>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-white/40">
                    Type your question or choose a suggestion to get started.
                  </p>
                </div>
              ) : (
                mensajes.map((m, i) => {
                  const esUsuario = m.tipo === "usuario";

                  return (
                    <div
                      key={i}
                      className={`flex items-end gap-3 ${esUsuario ? "justify-end" : "justify-start"}`}
                    >
                      {!esUsuario && (
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/10 bg-white/[0.04] text-white/70">
                          <Bot className="h-4 w-4" />
                        </div>
                      )}
                      <div
                        className={`max-w-[78%] px-4 py-3 text-sm leading-6 ${
                          esUsuario
                            ? "bg-white text-black"
                            : "border border-white/10 bg-white/[0.05] text-white/75"
                        }`}
                      >
                        {m.texto}
                      </div>
                      {esUsuario && (
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-white text-black">
                          <UserRound className="h-4 w-4" />
                        </div>
                      )}
                    </div>
                  );
                })
              )}

              {enviando && (
                <div className="flex items-center gap-3 text-sm text-white/40">
                  <div className="flex h-8 w-8 items-center justify-center border border-white/10 bg-white/[0.04]">
                    <Bot className="h-4 w-4" />
                  </div>
                  Typing...
                </div>
              )}
            </div>

            <div className="border-t border-white/10 bg-[#0b1118] p-4 md:p-5">
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  onKeyDown={presionarEnter}
                  className="min-w-0 flex-1 border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/30"
                />

                <button
                  type="button"
                  onClick={enviarMensaje}
                  disabled={enviando || !mensaje.trim()}
                  className="flex h-12 w-12 shrink-0 items-center justify-center bg-white text-black transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-white/25">
                For final pricing, RPM Automotive will confirm the vehicle details.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
