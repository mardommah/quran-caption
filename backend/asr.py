import os
import tempfile
from openai import OpenAI


client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


async def transcribe_audio(audio_bytes: bytes) -> str | None:
    if not audio_bytes or len(audio_bytes) < 1000:
        return None

    with tempfile.NamedTemporaryFile(suffix=".webm", delete=True) as tmp:
        tmp.write(audio_bytes)
        tmp.flush()
        tmp.seek(0)

        try:
            transcript = client.audio.transcriptions.create(
                model="whisper-1",
                file=tmp,
                language="ar",
                response_format="text",
            )
            return transcript.strip() if transcript else None
        except Exception as e:
            print(f"ASR error: {e}")
            return None
