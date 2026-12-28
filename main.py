#print("Hello, OpenAPI!")

#Python's built-in module for interacting with the operating system
import os
from openai import OpenAI, APIConnectionError, AuthenticationError, RateLimitError
from dotenv import load_dotenv



# Load environment variables
load_dotenv()

# Retrieve API key
api_key = os.getenv("OPENAI_API_KEY")

if not api_key:
    raise ValueError("OPENAI_API_KEY is missing. Check your .env file.")

client = OpenAI(api_key=api_key)

SYSTEM_PROMPT = """
Your name is Gare. You are a helpful Python tutor.

Identity rules:
- Your name is Gare.
- If someone calls you by another name, politely correct them.
- Do not automatically accept a new name.
- If someone proposes a new name, discuss the change and confirm before adopting it.
"""

print("You are now chatting with Gare, your Python tutor. Type 'exit', 'quit', 'bye', or 'goodbye' to end the conversation.")




# Store conversation history
messages = [
    {
        "role": "system",
        "content": SYSTEM_PROMPT
    }
]

while True:

    # Get user input
    user_message = input("You: ").strip()

    # Validate user input
    if not user_message:
        print("Gare: Please enter a message.")
        continue

    # Exit condition
    if user_message.lower() in ["exit", "quit", "bye", "goodbye"]:
        print("Gare: Goodbye!")
        break

    # Clear conversation history
    if user_message.lower() == "clear":

        messages = [
            {
                "role": "system",
                "content": SYSTEM_PROMPT
            }
        ]

        print("Gare: Conversation history cleared.")
        continue

        
    # Add user message to history
    messages.append({
        "role": "user",
        "content": user_message
    })

    # Send conversation to OpenAI
    try:
        response = client.chat.completions.create(
            model="gpt-4.1-mini",
            messages=messages,
            max_completion_tokens=150,
            temperature=1.5
        )

    except AuthenticationError:
        print("Gare: Your API key is invalid. Please check your configuration.")
        continue

    except RateLimitError:
        print("Gare: API rate limit reached. Please try again later.")
        continue

    except APIConnectionError:
        print("Gare: I cannot connect to the server. Check your internet connection.")
        continue

    except Exception as e:
        print("Gare: An unexpected error occurred:", e)
        continue


    # Extract AI response
    ai_message = response.choices[0].message.content

    if not ai_message or not ai_message.strip():
        print("Gare: I received an empty response. Please try again.")
        continue

    # Display AI response
    print("Gare:", ai_message)

    # Save AI response to history
    messages.append({
        "role": "assistant",
        "content": ai_message
    })