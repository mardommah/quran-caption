import json
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

from matcher import load_ayat, find_match
from asr import transcribe_audio

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

ayat_list = load_ayat()


@app.get("/api/ayat")
def get_ayat():
    return [{"id": a["id"], "surah": a["surah"], "text": a["text"]} for a in ayat_list]


@app.websocket("/ws/recite")
async def websocket_recite(ws: WebSocket):
    await ws.accept()
    try:
        while True:
            audio_bytes = await ws.receive_bytes()
            transcript = await transcribe_audio(audio_bytes)

            if not transcript:
                await ws.send_json({"ayat_id": None, "confidence": 0, "transcript": ""})
                continue

            match = find_match(transcript, ayat_list)
            await ws.send_json({
                "ayat_id": match["ayat_id"] if match else None,
                "confidence": match["confidence"] if match else 0,
                "transcript": transcript,
            })
    except WebSocketDisconnect:
        pass
