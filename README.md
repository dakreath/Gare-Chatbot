# Gare: AI Study Chatbot

Gare is an AI study buddy that helps students understand what they are stuck on. Ask it to explain a concept, quiz you, teach you a programming language, or plan your study week, and it answers in plain words.

**[Try Gare live](https://gare-chatbot.vercel.app)**

## Why I Built It

I built Gare to strengthen my frontend skills with React and to get better at connecting a frontend to a backend. It started as a Python tutor in the terminal. I then designed a React interface, connected the two with a FastAPI backend, and widened it to cover many subjects.

> **Status:** live and still in development. Chats are not saved, so they disappear on reload. Accounts and chat history are not built yet.

| Light mode | Dark mode |
|---|---|
| ![Gare welcome screen in light mode](docs/gare-light.png) | ![Gare welcome screen in dark mode](docs/gare-dark.png) |

![A conversation in Gare in light mode](docs/gare-chat-light.png)

| API key setup | Leaving a chat | Voice input and loading reply |
|---|---|---|
| ![API key setup window](docs/gare-api-key.png) | ![Window shown before leaving a chat](docs/gare-leave-chat.png) | ![Microphone listening while a reply loads](docs/gare-voice.png) |

**Python chatbot in the terminal**

![A conversation with Gare in the terminal](docs/gare-terminal.png)

## Features

**Web app**

- Responsive chat interface with light and dark modes
- Regenerate replies and switch between versions
- Questions stay pinned while you scroll through long answers
- Voice input and read aloud with a stop button, in supported browsers
- Copy buttons for replies and code blocks

**Python chatbot**

- Keeps conversation context during a session
- Handles invalid API keys, rate limits, connection errors, and empty responses
- Limits response length to control token costs

I also experimented with temperature, token limits, and system prompts to see how they affect responses.

## Tech Stack

| Area | Tools |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS v4 |
| Backend | Python, FastAPI, OpenAI API (`gpt-4.1-mini`) |

## Getting Started

```bash
git clone https://github.com/dakreath/Gare-Chatbot.git
cd Gare-Chatbot
```

### Backend setup

From the project root:

```bash
cd gare-backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

Create a `.env` file in `gare-backend`:

```env
OPENAI_API_KEY=your_api_key_here
```

### Web app

Start the backend from `gare-backend`, with the virtual environment active:

```bash
uvicorn server:app --reload --port 8000
```

In a second terminal, from the project root:

```bash
cd gare-frontend
npm install
npm run dev
```

Then open the address Vite prints, usually `http://localhost:5173`.

### Terminal chatbot

From `gare-backend`, with the virtual environment active:

```bash
python main.py
```

Type `clear` to reset the conversation, or `exit` to quit.

## Deploying to Vercel

`vercel.json` runs the web app and the backend in one Vercel project.

1. Import the repo in Vercel and keep the root directory as the project root.
2. Add `OPENAI_API_KEY` under **Environment Variables**, then deploy.
3. Under **Firewall**, add a rate limit rule for the path `/api/chat`, counted by IP, so one visitor can't use up the OpenAI credit.

## Project Structure

```text
├── gare-backend/     # Python chatbot and API server
└── gare-frontend/    # React web app
```

## Roadmap

- [x] Connect the web app to the Python backend
- [x] Deploy to Vercel
- [ ] Save chat history
- [ ] Add user accounts

## Acknowledgements

The Python chatbot is based on the [OpenAI API Python project](https://roadmap.sh/projects/openai-api-python) from [roadmap.sh](https://roadmap.sh/).
