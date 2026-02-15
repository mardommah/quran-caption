# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Quran Caption is a real-time Quran recitation recognition app. Users recite Quran verses aloud, and the app matches the audio to the correct ayat (verse) using speech recognition and fuzzy text matching. Currently covers Al-Baqarah verses 175-185.

## Architecture

Two independent services that can run separately:

### Frontend (React + Vite + Tailwind v4)
- Uses **Web Speech API** (`SpeechRecognition`) for browser-native Arabic speech recognition — no backend needed for basic functionality
- Client-side fuzzy matching in `src/lib/matcher.js` using Levenshtein distance with Arabic text normalization (harakat removal, alef normalization, taa marbuta)
- Sliding window algorithm matches partial recitation against full ayat text

### Backend (FastAPI + WebSocket)
- Alternative recognition path using OpenAI Whisper API for ASR
- WebSocket endpoint `/ws/recite` receives audio bytes, returns matched ayat
- Server-side matching in `matcher.py` uses `difflib.SequenceMatcher` (different algorithm than frontend)
- Requires `OPENAI_API_KEY` environment variable

### Data
- Ayat stored in `ayat.json` (duplicated in both `frontend/src/data/` and `backend/data/`)
- Schema: `{ id: number (verse number), surah: number, text: string (Arabic with harakat) }`
- Both copies must stay in sync

## Commands

### Frontend
```bash
cd frontend
npm run dev      # Start dev server (port 5173)
npm run build    # Production build
npm run lint     # ESLint
```

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload    # Start API server (port 8000)
```

## Key Patterns

- Arabic normalization is duplicated in frontend (`src/lib/matcher.js`) and backend (`backend/matcher.py`) — changes to normalization logic should be applied to both
- The frontend works standalone without the backend by using the Web Speech API directly
- `useRecorder` hook manages the full recording lifecycle: SpeechRecognition setup, auto-restart on end, and match state
