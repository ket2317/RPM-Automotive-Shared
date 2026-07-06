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
historial = [
    {
        "role": "system",
        "content": "You are a friendly fron RPM AUTOMOTIVE and helpful auto shop assistant preparing price quotes; keep your answers brief."
"Here is the price list to use:"
"Tune-up: $600."
    }
]

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    mensaje = request.json["mensaje"]

    historial.append({
        "role": "user",
        "content": mensaje
    })

    respuesta = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=historial
    )

    texto = respuesta.choices[0].message.content

    historial.append({
        "role": "assistant",
        "content": texto
    })

    return jsonify({"respuesta": texto})

if __name__ == "__main__":
    app.run(debug=True)