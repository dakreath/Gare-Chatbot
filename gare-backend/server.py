from typing import Literal

from fastapi import FastAPI, HTTPException
from openai import RateLimitError
from pydantic import BaseModel, Field

from main import SYSTEM_PROMPT, client

app = FastAPI()


# 1. What the browser sends
class Message(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(max_length=8000)


class ChatRequest(BaseModel):
    messages: list[Message] = Field(min_length=1)


# 2. Send the chat to OpenAI and return Gare's reply
@app.post("/api/chat")
def chat(request: ChatRequest):
    history = [m.model_dump() for m in request.messages[-20:]]  # last 20 only, saves money

    try:
        response = client.chat.completions.create(
            model="gpt-4.1-mini",
            messages=[{"role": "system", "content": SYSTEM_PROMPT}] + history,
            max_completion_tokens=1000,
            temperature=0.7,
        )
    except RateLimitError:
        raise HTTPException(429, "Gare is busy right now. Please try again later.")
    except Exception as e:
        print("OpenAI error:", e)  # the real reason shows in the terminal
        raise HTTPException(502, "Something went wrong. Give it another try.")

    return {"reply": response.choices[0].message.content}
