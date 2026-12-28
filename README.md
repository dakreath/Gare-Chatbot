# Gare — Python AI Chatbot

Gare is a command-line AI chatbot built with Python and the OpenAI API. Designed as a conversational Python tutor, it allows users to ask questions, receive AI-generated responses, and maintain conversation context during an active session.
I used minimal implementation to save token usage so not to cost me much.
Try Gare, it is fun

## Features

- AI-powered conversations using the OpenAI API.
- Session-based conversation history.
- Clear conversation history without restarting the program.
- Input validation for empty messages.
- API error handling for authentication, rate limits, and connection failures.
- Response validation to handle empty AI responses.
- Multiple commands for ending a session.
- Consistent chatbot identity through system instructions.

## API Experiments

As part of this project, I experimented with OpenAI API parameters:

- **Temperature:** Compared values of `0.0` and `1.0` to observe how response variation changes.
- **Max completion tokens:** Used `max_completion_tokens` to limit the maximum generated response length.
- **System message:** Customized the chatbot's identity and behavior through system instructions.

These experiments helped me understand how API parameters influence AI-generated responses.

## Technologies Used

- Python
- OpenAI Python SDK
- OpenAI API (`gpt-4.1-mini`)
- python-dotenv

## Project Structure

```text
python/
├── main.py
├── README.md
└── .gitignore
```

## Installation

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd python
```

2. Create and activate a virtual environment:

```bash
python -m venv venv
source venv/bin/activate
```

3. Install dependencies:

```bash
pip install openai python-dotenv
```

4. Create a `.env` file in the project root:

```env
OPENAI_API_KEY=your_api_key_here
```

5. Run the chatbot:

```bash
python main.py
```

## Available Commands

| Command | Description |
|---|---|
| `clear` | Clear conversation history |
| `exit` | End the session |
| `quit` | End the session |
| `bye` | End the session |
| `goodbye` | End the session |

## Current Limitations

- Conversation history is lost when the program closes.
- No persistent memory between sessions.
- Terminal-based interaction only.

## Project Status

**In Development**

Gare is a hands-on project focused on learning Python, API integration, error handling, and the fundamentals of building AI-powered applications.

## Acknowledgements

This project was inspired by the [OpenAI API Python project](https://roadmap.sh/projects/openai-api-python) from [roadmap.sh](https://roadmap.sh/).
