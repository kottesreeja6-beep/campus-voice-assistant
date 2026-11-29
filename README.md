# Campus Voice Assistant

A beginner-friendly voice-first college student assistant prototype for the Build for Bharat hackathon.

## Features
- Voice input using browser Speech Recognition (Chrome recommended)
- English (India) and Hindi language selection
- Text responses for sample assignments, exams and study plans
- Optional spoken response using browser speech synthesis
- Typed questions and example question buttons
- Runs with Docker Compose and does not require API keys

## Run with Docker Compose
1. Install Docker Desktop and make sure it is running.
2. Open a terminal in this project folder.
3. Run: `docker compose up --build`
4. Open `http://localhost:8080` in Google Chrome.
5. Allow microphone permission when prompted.

Stop the app with `Ctrl+C`. To stop and remove the container, run `docker compose down`.

## Important demo notes
- This prototype uses sample data, not a real college timetable or WhatsApp integration.
- Browser voice recognition availability depends on browser, internet connection, operating system and language support.
- If voice input is unavailable, type a question to demonstrate the same core flow.
- Do not add real API keys or passwords to the repository.

## Example questions
- What assignments are due this week?
- When is my next exam?
- What is my study plan today?

## Before hackathon submission
- Test `docker compose up --build` on your own laptop.
- Keep the GitHub repository public.
- Record a public or unlisted YouTube demo of no more than 3 minutes.
- Add your pitch deck PDF to the hackathon submission form.
