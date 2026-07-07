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

      <section className="min-h-screen px-4 pt-20 pb-5 md:px-10 md:pt-28 md:pb-10 lg:px-16">
        <div className="mx-auto grid w-full max-w-[1200px] gap-4 md:gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="space-y-4 md:space-y-8">
            <div className="space-y-3 md:space-y-5">
              <div className="inline-flex max-w-full items-center gap-3 border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white/50 md:px-4 md:text-[11px] md:tracking-[0.25em]">
                <Sparkles className="h-3.5 w-3.5" />
                RPM Automotive AI
              </div>
              <h1 className="font-outfit text-3xl font-bold leading-tight tracking-normal text-white min-[380px]:text-4xl md:text-6xl md:leading-none">
                Automotive service assistant
              </h1>
              <p className="max-w-xl text-sm leading-6 text-white/45 md:text-base md:leading-7">
                Ask about services, reference pricing, or availability. The assistant responds quickly and helps guide your next visit to the shop.
              </p>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
              {sugerencias.map((sugerencia) => (
                <button
                  key={sugerencia}
                  type="button"
                  onClick={() => setMensaje(sugerencia)}
                  className="border border-white/10 bg-white/[0.03] px-3 py-2.5 text-left text-xs leading-5 text-white/60 transition-colors hover:border-white/25 hover:bg-white/[0.06] hover:text-white md:px-4 md:py-3 md:text-sm"
                >
                  {sugerencia}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-white/10 bg-[#0b1118]/90 shadow-2xl shadow-black/40 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 md:px-6 md:py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center bg-white text-black md:h-10 md:w-10">
                  <Bot className="h-4 w-4 md:h-5 md:w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">RPM ChatBot</p>
                  <p className="text-xs text-white/40">Online for quick estimates</p>
                </div>
              </div>
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.8)]" />
            </div>

            <div className="flex h-[22dvh] min-h-[170px] flex-col gap-4 overflow-y-auto bg-black/20 px-4 py-4 md:h-[56vh] md:min-h-[430px] md:px-6 md:py-6">
              {mensajes.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center border border-white/10 bg-white/[0.04] md:mb-5 md:h-14 md:w-14">
                    <Bot className="h-6 w-6 text-white/70 md:h-7 md:w-7" />
                  </div>
                  <h2 className="font-outfit text-lg font-semibold text-white md:text-2xl">Hi, I am RPM's assistant</h2>
                  <p className="mt-1.5 max-w-sm text-xs leading-5 text-white/40 md:mt-3 md:text-sm md:leading-6">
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

            <div className="border-t border-white/10 bg-[#0b1118] p-3 md:p-5">
              <div className="flex gap-2.5 md:gap-3">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  onKeyDown={presionarEnter}
                  className="min-w-0 flex-1 border border-white/10 bg-black/30 px-3 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/30 md:px-4"
                />

                <button
                  type="button"
                  onClick={enviarMensaje}
                  disabled={enviando || !mensaje.trim()}
                  className="flex h-11 w-11 shrink-0 items-center justify-center bg-white text-black transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40 md:h-12 md:w-12"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-[10px] uppercase leading-4 tracking-[0.16em] text-white/25 md:mt-3 md:text-[11px] md:tracking-[0.18em]">
                For final pricing, RPM Automotive will confirm the vehicle details.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
