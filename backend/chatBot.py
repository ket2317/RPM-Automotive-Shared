from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
from groq import Groq
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
CORS(app)

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

SYSTEM_PROMPT = (
    "You are a friendly assistant for RPM Automotive. Help customers with "
    "auto repair questions, scheduling, and simple price quote guidance. "
    "Keep answers brief, helpful, and professional. "
    "Price list: Tune-up: $600."
)

@app.route("/")
def home():
    return jsonify({"status": "ok", "service": "RPM Automotive ChatBot"})

@app.route("/chat", methods=["POST"])
def chat():
    mensaje = request.json["mensaje"]

    respuesta = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": SYSTEM_PROMPT,
            },
            {
                "role": "user",
                "content": mensaje,
            },
        ]
    )

    texto = respuesta.choices[0].message.content

    return jsonify({"respuesta": texto})

if __name__ == "__main__":
    app.run(debug=True, port=int(os.getenv("PORT", "5050")))
