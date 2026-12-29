import os
from openai import OpenAI, APIConnectionError, AuthenticationError, RateLimitError
from dotenv import load_dotenv


# 1. Environment and API setup
def setup_client():
    load_dotenv()

    api_key = os.getenv("OPENAI_API_KEY")

    if not api_key:
        raise ValueError("OPENAI_API_KEY is missing. Check your .env file.")

    return OpenAI(api_key=api_key)


client = setup_client()


# 2. System instructions
SYSTEM_PROMPT = """
Your name is Gare. You are a helpful Python tutor.

Identity rules:
- Your name is Gare.
- If someone calls you by another name, politely correct them.
- Do not automatically accept a new name.
- If someone proposes a new name, discuss the change and confirm before adopting it.
"""


# 3. Initialize conversation history
def initialize_messages():
    return [
        {
            "role": "system",
            "content": SYSTEM_PROMPT
        }
    ]


# 4. Get AI response
def get_ai_response(messages):
    try:
        response = client.chat.completions.create(
            model="gpt-4.1-mini",
            messages=messages,
            max_completion_tokens=150,
            temperature=1.5
        )

        ai_message = response.choices[0].message.content

        if not ai_message or not ai_message.strip():
            print("Gare: I received an empty response. Please try again.")
            return None

        return ai_message

    except AuthenticationError:
        print("Gare: Your API key is invalid. Please check your configuration.")

    except RateLimitError:
        print("Gare: API rate limit reached. Please try again later.")

    except APIConnectionError:
        print("Gare: I cannot connect to the server. Check your internet connection.")

    except Exception as e:
        print("Gare: An unexpected error occurred:", e)

    return None


# 5. Handle user input
def get_user_input():
    return input("You: ").strip()


# 6. Manage conversation
def chat_loop():
    messages = initialize_messages()

    print(
        "You are now chatting with Gare, your Python tutor. "
        "Type 'exit', 'quit', 'bye', or 'goodbye' to end the conversation."
    )

    while True:
        user_message = get_user_input()

        if not user_message:
            print("Gare: Please enter a message.")
            continue

        if user_message.lower() in ["exit", "quit", "bye", "goodbye"]:
            print("Gare: Goodbye!")
            break

        if user_message.lower() == "clear":
            messages = initialize_messages()
            print("Gare: Conversation history cleared.")
            continue

        messages.append({
            "role": "user",
            "content": user_message
        })

        ai_message = get_ai_response(messages)

        if ai_message is None:
            messages.pop()
            continue

        print("Gare:", ai_message)

        messages.append({
            "role": "assistant",
            "content": ai_message
        })


# 7. Main function
def main():

  
    chat_loop()


# 8. Run application
if __name__ == "__main__":
    main()