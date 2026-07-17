# RPM Automotive

Sitio web de RPM Automotive construido con Next.js y un chatbot opcional en Flask conectado a Groq.

## Requisitos

- Node.js 20 o superior
- npm
- Python 3.11 o superior (solo para el chatbot)
- Una API key de Groq (solo para el chatbot)

## Ejecutar el sitio web

```bash
git clone https://github.com/ket2317/RPM-Automotive-Shared.git
cd RPM-Automotive-Shared/frontend
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Ejecutar el chatbot

En otra terminal:

```bash
cd RPM-Automotive-Shared/backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

Edita `backend/.env` y agrega tu API key de Groq. Después inicia el servicio:

```bash
flask --app chatBot run --port 5050
```

El frontend usa `http://127.0.0.1:5050/chat` de forma predeterminada en desarrollo.

## Validaciones

```bash
cd frontend
npm run lint
npm run build
```

## Despliegue

El archivo `render.yaml` contiene la configuración de los servicios del frontend y del chatbot para Render. Al desplegar, configura `GROQ_API_KEY` como una variable secreta; nunca guardes claves reales en Git.
