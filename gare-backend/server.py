from typing import Literal

from fastapi import FastAPI, HTTPException
from openai import APIConnectionError, AuthenticationError, RateLimitError
from pydantic import BaseModel, Field

from main import SYSTEM_PROMPT, client

app = FastAPI()

# limits so one visitor can't run up the OpenAI bill
MAX_CHARS = 8000  # per message
MAX_HISTORY = 20  # older messages are left out


class Message(BaseModel):
    # only these two, so the browser can't send its own system prompt
    role: Literal["user", "assistant"]
    content: str = Field(max_length=MAX_CHARS)


class ChatRequest(BaseModel):
    messages: list[Message] = Field(min_length=1)


# nothing is stored here, the browser sends the whole chat every time
@app.post("/api/chat")
def chat(request: ChatRequest):
    messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    messages += [m.model_dump() for m in request.messages[-MAX_HISTORY:]]

    try:
        response = client.chat.completions.create(
            model="gpt-4.1-mini",
            messages=messages,
            max_completion_tokens=1000,
            temperature=0.7,
        )
    except AuthenticationError:
        raise HTTPException(502, "The OpenAI API key is invalid. Check the backend .env file.")
    except RateLimitError:
        raise HTTPException(429, "OpenAI rate limit or quota reached. Please try again later.")
    except APIConnectionError:
        raise HTTPException(503, "Gare can’t reach OpenAI. Check the internet connection.")
    except Exception as e:
        print("Unexpected error:", e)
        raise HTTPException(500, "Something went wrong. Give it another try.")

    reply = response.choices[0].message.content
    if not reply or not reply.strip():
        raise HTTPException(502, "Gare sent back an empty reply. Give it another try.")

    return {"reply": reply}
